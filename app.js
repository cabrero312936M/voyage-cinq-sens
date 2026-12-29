"use strict";
const $ = s => document.querySelector(s), C = window.PAYS, E = window.ESCALES;
const CONT = { eu: "Europe", af: "Afrique", as: "Asie", an: "Amérique du Nord et centrale", as2: "Amérique du Sud", oc: "Océanie" };
const VUES = { eu: [1050, 180, 330], af: [1090, 460, 520], as: [1500, 290, 760], an: [560, 260, 800], as2: [660, 620, 480], oc: [1790, 610, 520] };
const PAR = Object.fromEntries(C.map((p, i) => [p.id, Object.assign(p, { i })]));
Object.assign(PAR.PE, { x: 581, y: 560 }); Object.assign(PAR.VN, { x: 1580, y: 398 });   // centre visuel, le point d'origine était décalé
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plat = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
const ALPHA = (a, b) => a.n.localeCompare(b.n, "fr");
const drapeau = (p, w = 34) => `<span class="dr" style="--w:${w}px;background-position:${p.i % 15 / 14 * 100}% ${Math.floor(p.i / 15) / 12 * 100}%"></span>`;
const dessin = e => `<svg class="dess" viewBox="0 0 240 110" aria-hidden="true">${e.d}<path d="M20 104H220" stroke="#fff" stroke-width="2"/></svg>`;

/* ---------- mémoire de l'appareil ---------- */
const CLE = "v5s.journal";
let plein = false, J = (() => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } })();
J.pays ??= {};
for (const s of Object.values(J.pays)) for (const [a, b] of [["t:Emprunter ou acheter le livre", "t:Choisir un livre, l'emprunter ou l'acheter"], ["t:Trouver le film : location, médiathèque ou plateforme", "t:Choisir le film et le trouver : location, médiathèque ou plateforme"]]) if (s.ok?.[a]) { s.ok[b] = true; delete s.ok[a]; }   // tâches renommées en v2
J.nom ??= ""; J.depart ??= "Maison";
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(J)); plein = false; } catch { if (!plein) { plein = true; alert("L'appareil refuse d'enregistrer. Vos notes seront perdues à la fermeture : vérifiez que la navigation privée est désactivée."); } } };
const etat = id => J.pays[id] || {};                       // lecture
const note = id => J.pays[id] ??= {};                      // écriture
const aDuContenu = s => !!(s.date || s.idee || s.souvenir || s.note || s.plus?.length || Object.values(s.mien || {}).some(Boolean) || Object.values(s.ok || {}).some(Boolean));
const statut = id => etat(id).fait ? "fait" : E[id] ? "pret" : aDuContenu(etat(id)) ? "debut" : "vide";
const couleur = id => E[id]?.c || "#3D4F5C";

const ETAPES = [
  ["lire", "Avant de partir", "lire", '<path d="M4 6c5-2 11-1 15 2 4-3 10-4 15-2v24c-5-2-11-1-15 2-4-3-10-4-15-2zM19 8v24"/>'],
  ["gouter", "À table", "goûter", '<path d="M5 18h28c0 9-6 14-14 14S5 27 5 18zM13 12c-2-3 2-4 0-7M20 12c-2-3 2-4 0-7M27 12c-2-3 2-4 0-7"/>'],
  ["boire", "Dans la tasse", "boire", '<path d="M7 12h20v10c0 6-4 9-10 9S7 28 7 22zM27 15c8-1 8 10 0 9M5 34h25M14 7V4M20 7V4"/>'],
  ["ecouter", "En musique", "écouter", '<path d="M14 28V8l17-3v20"/><circle cx="10" cy="28" r="4"/><circle cx="27" cy="25" r="4"/>'],
  ["regarder", "Au cinéma", "regarder", '<path d="M4 14h30v18H4zM4 14l2-7 28-1v8M12 7l-3 7M21 7l-3 7M30 6l-3 8"/>'],
  ["arte", "Sur ARTE", "découvrir", '<path d="M4 7h30v20H4zM13 33h12M19 27v6M16 12l8 5-8 5z"/>'],
  ["voir", "Au casque", "voir", '<path d="M5 13h28v14h-9l-5-5-5 5H5zM9 13c2-6 18-6 20 0"/>'],
  ["sentir", "Au bon moment", "sentir", '<path d="M12 17h14v13c0 2-1 3-3 3h-8c-2 0-3-1-3-3zM15 17v-5h8v5M23 9h4M30 5v.1M31 9v.1M30 13v.1"/>']
];
const COMMUN = [
  [14, "Choisir un livre, l'emprunter ou l'acheter"], [7, "Choisir le film et le trouver : location, médiathèque ou plateforme"], [7, "Commander le parfum, les mouillettes et les sachets refermables"],
  [3, "Repérer la vidéo à 360° dans le casque et la garder en favori"], [2, "Faire les courses"], [0, "Charger le casque et l'enceinte"],
  [0, "Préparer la mouillette et la garder dans son sachet"], [0, "Installer la lumière et la table"], [0, "Mettre le téléphone en mode avion et présenter le billet"]
];

/* ---------- carte (moteur de Terre en vue !) ---------- */
const cv = $("#carte"), g = cv.getContext("2d"), terres = new Path2D(window.TERRES), tout = new Path2D(window.TERRES);
C.forEach(p => { p.path = new Path2D(p.s); tout.addPath(p.path); });
let L = 0, H = 0, vue = { x: 1000, y: 465, k: 0 }, sel = null, zone = "", anim = null, sale = true;
const ENCLAVES = ["VA", "SM", "MC", "LI", "AD"], calme = matchMedia("(prefers-reduced-motion:reduce)");
const kMin = () => Math.min(L / 1960, H / 900), petit = p => p.r * vue.k < (p.v ? 3.5 : 5);
const pointVisible = p => petit(p) && (!p.v || vue.k > (ENCLAVES.includes(p.id) ? 3 : 1.3) || statut(p.id) !== "vide");
const borne = v => { v.k = Math.max(kMin(), Math.min(26, v.k)); const w = L / 2 / v.k, h = H / 2 / v.k; v.x = w > 980 ? 1000 : Math.max(20 + w, Math.min(1980 - w, v.x)); v.y = h > 440 ? 465 : Math.max(25 + h, Math.min(905 - h, v.y)); return v; };
const aller = (x, y, largeur, ms = 900) => {
  const b = borne({ x, y, k: Math.min(L, H * 1.4) / largeur });
  if (calme.matches || !vue.k) { vue = b; anim = null; sale = true; return; }
  anim = { a: { ...vue }, b, t: performance.now(), ms };
};
const monde = () => aller(1000, 465, 1e5, 700);
const versPays = p => aller(p.x, p.y, Math.max(170, p.r * 9));
const ecran = p => [(p.x - vue.x) * vue.k + L / 2, (p.y - vue.y) * vue.k + H / 2];
const teinte = p => { const s = statut(p.id); return s === "vide" ? "#40566A" : s === "debut" ? "#9C7A52" : E[p.id]?.s || "#F0963A"; };

const dessine = () => {
  const r = Math.min(devicePixelRatio || 1, 2), k = vue.k, px = 10 / k;
  g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = "#13212E"; g.fillRect(0, 0, L, H);
  g.setTransform(r * k / 10, 0, 0, r * k / 10, r * (L / 2 - vue.x * k), r * (H / 2 - vue.y * k));
  g.strokeStyle = "#1C2F3F"; g.lineWidth = px; g.beginPath();
  for (let x = 0; x <= 20000; x += 1000) { g.moveTo(x, -9000); g.lineTo(x, 19000); } for (let y = -9000; y <= 19000; y += 1000) { g.moveTo(0, y); g.lineTo(20000, y); } g.stroke();
  g.lineJoin = "round"; g.fillStyle = "#2B3D4C"; g.fill(terres, "evenodd");
  const allumes = [];
  C.forEach(p => { const v = statut(p.id) === "vide"; if (!v) allumes.push(p); g.globalAlpha = zone && p.c !== zone ? .45 : 1; g.fillStyle = v ? "#40566A" : teinte(p); g.fill(p.path, "evenodd"); });
  g.globalAlpha = 1; g.strokeStyle = "#13212E"; g.lineWidth = Math.min(1.1, .5 + k * .12) * px; g.stroke(tout);
  if (sel) { g.strokeStyle = "#fff"; g.lineWidth = 2.6 * px; g.stroke(PAR[sel].path); }
  g.setTransform(r, 0, 0, r, 0, 0);
  // halo : l'escale prête éclaire autour d'elle, comme une fenêtre la nuit
  g.globalCompositeOperation = "lighter";
  allumes.forEach(p => { if (zone && p.c !== zone || p.id === sel || statut(p.id) === "debut") return; const [x, y] = ecran(p), R = Math.max(26, Math.min(170, p.r * k * 1.9)), d = g.createRadialGradient(x, y, 0, x, y, R); d.addColorStop(0, teinte(p) + "55"); d.addColorStop(1, teinte(p) + "00"); g.fillStyle = d; g.fillRect(x - R, y - R, 2 * R, 2 * R); });
  g.globalCompositeOperation = "source-over";
  C.forEach(p => {
    const choisi = p.id === sel; if (!pointVisible(p) && !(choisi && petit(p))) return;
    const [x, y] = ecran(p); if (x < -20 || y < -20 || x > L + 20 || y > H + 20) return;
    g.beginPath(); g.arc(x, y, choisi ? 9 : statut(p.id) === "vide" ? 3.5 : 6, 0, 7); g.fillStyle = teinte(p); g.fill(); g.strokeStyle = choisi ? "#fff" : "#13212E"; g.lineWidth = choisi ? 2.5 : 1.2; g.stroke();
  });
  g.textAlign = "center"; g.lineJoin = "round"; g.font = "600 14px Figtree, sans-serif";
  allumes.forEach(p => {
    const [x, y] = ecran(p); if (x < -60 || y < -60 || x > L + 60 || y > H + 60) return;
    const R = Math.max(7, Math.min(p.r * k * .6, 60));
    if (etat(p.id).fait) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = couleur(p.id); g.lineWidth = 2.6; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x - 1, y + 4); g.lineTo(x + 5, y - 4); g.stroke(); }
    if (p.id === sel) return;
    const dessus = p.id === "CU" && k < 2, ty = dessus ? y - R - 6 : y + Math.max(R, etat(p.id).fait ? 13 : 0) + 15;
    const l = g.measureText(p.n).width / 2, tx = Math.max(l + 6, Math.min(L - l - 6, x));
    g.strokeStyle = "#13212E"; g.lineWidth = 4; g.strokeText(p.n, tx, ty); g.fillStyle = "#fff"; g.fillText(p.n, tx, ty);
  });
};
const boucle = t => {
  if (anim) { const u = Math.min(1, Math.max(0, (t - anim.t) / anim.ms)), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, { a, b } = anim; vue = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, k: a.k * (b.k / a.k) ** e }; if (u === 1) anim = null; sale = true; }
  if (sale && L) { sale = false; dessine(); }
  requestAnimationFrame(boucle);
};
const mesure = () => {
  const b = $("#mer").getBoundingClientRect(), r = Math.min(devicePixelRatio || 1, 2); if (!b.width || !b.height || (b.width === L && b.height === H)) return;
  const large = vue.k <= kMin() * 1.02; L = b.width; H = b.height; cv.width = L * r; cv.height = H * r; if (large) vue.k = 0; borne(vue); sale = true;
};
new ResizeObserver(() => { const avant = L + "x" + H; mesure(); if (L + "x" + H !== avant) { anim = null; if (sel) versPays(PAR[sel]); dessine(); } }).observe($("#mer"));

const paysSous = (x, y) => {
  let best = null, dm = 16;
  C.forEach(p => { if (!pointVisible(p) && !(E[p.id] && p.r * vue.k < 25)) return; const [a, b] = ecran(p), d = Math.hypot(a - x, b - y); if (d < dm) { dm = d; best = p; } });
  if (best) return best;
  const X = ((x - L / 2) / vue.k + vue.x) * 10, Y = ((y - H / 2) / vue.k + vue.y) * 10; g.setTransform(1, 0, 0, 1, 0, 0);
  if ((best = C.find(p => g.isPointInPath(p.path, X, Y, "evenodd")))) return best;
  dm = 26; C.forEach(p => { if (p.r * vue.k > 25) return; const [a, b] = ecran(p), d = Math.hypot(a - x, b - y); if (d < dm) { dm = d; best = p; } });
  return best;
};
const zoomer = (f, x = L / 2, y = H / 2) => { anim = null; const k0 = vue.k, X = vue.x + (x - L / 2) / k0, Y = vue.y + (y - H / 2) / k0; vue.k = Math.max(kMin(), Math.min(26, k0 * f)); vue.x = X - (x - L / 2) / vue.k; vue.y = Y - (y - H / 2) / vue.k; borne(vue); sale = true; };
const doigts = new Map(); let bouge = 0;
const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
cv.addEventListener("pointerdown", e => { document.activeElement?.blur(); try { cv.setPointerCapture(e.pointerId); } catch {} if (!doigts.size) bouge = 0; doigts.set(e.pointerId, pos(e)); if (doigts.size > 1) bouge = 99; });
cv.addEventListener("pointermove", e => {
  const a = doigts.get(e.pointerId); if (!a) return; const b = pos(e);
  if (doigts.size === 1) { bouge += Math.hypot(b[0] - a[0], b[1] - a[1]); if (bouge > 9) { anim = null; vue.x -= (b[0] - a[0]) / vue.k; vue.y -= (b[1] - a[1]) / vue.k; borne(vue); sale = true; } }
  else { const o = [...doigts].find(([i]) => i !== e.pointerId)[1], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; vue.x -= (b[0] - a[0]) / 2 / vue.k; vue.y -= (b[1] - a[1]) / 2 / vue.k; zoomer(d(b, o) / d(a, o), (b[0] + o[0]) / 2, (b[1] + o[1]) / 2); }
  doigts.set(e.pointerId, b);
});
const leve = e => { if (!doigts.delete(e.pointerId) || doigts.size || e.type !== "pointerup" || bouge > 9) return; const p = paysSous(...pos(e)); if (p) ouvrir(p.id); };
cv.addEventListener("pointerup", leve); cv.addEventListener("pointercancel", leve);
cv.addEventListener("wheel", e => { e.preventDefault(); zoomer(Math.exp(-e.deltaY * .0016), ...pos(e)); }, { passive: false });
$("#zoom").onclick = e => { const z = e.target.closest("button")?.dataset.z; if (z == null) return; +z ? zoomer(+z) : monde(); };

/* ---------- dates ---------- */
const jour = (d, n = 0) => { const [a, m, j] = d.split("-").map(Number); return new Date(a, m - 1, j - n); };
const auj = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const reste = d => Math.round((jour(d) - auj()) / 864e5);
const enLettres = (d, o = { weekday: "long", day: "numeric", month: "long" }) => d.toLocaleDateString("fr-FR", o).replace(/\b1 (?=[a-z])/, "1er ");
const compte = d => { const n = reste(d); return n > 1 ? `Départ dans ${n} jours` : n === 1 ? "Départ demain" : n === 0 ? "Départ ce soir" : "La date est passée"; };

/* ---------- le quai ---------- */
let cherche = "";
const quai = () => {
  const n = Object.keys(E).length, faits = C.filter(p => etat(p.id).fait).length;
  $("#quai").innerHTML = `<div class="tete"><h1>Le voyage à cinq sens</h1><input id="cherche" type="search" placeholder="Chercher un pays" aria-label="Chercher un pays" autocomplete="off" value="${esc(cherche)}">
  <button class="rond" data-a="carnet">Carnet${faits ? ` (${faits})` : ""}</button><button class="rond plein" data-a="hasard">Surprenez-moi</button></div>
  <div class="filtres" role="group" aria-label="Continents"><button data-zone="" aria-pressed="${!zone}">Le monde (${n} escales prêtes)</button>${Object.entries(CONT).map(([k, t]) => `<button data-zone="${k}" aria-pressed="${zone === k}">${t}</button>`).join("")}</div><div class="cartes" id="cartes"></div>`;
  liste();
};
const vignette = p => { const e = E[p.id], s = etat(p.id); return `<button class="esc" style="--c:${e.c}" data-pays="${p.id}">${dessin(e)}${s.fait ? '<span class="fait" aria-label="Déjà voyagé">✓</span>' : ""}<b${p.n.length > 12 ? ' class="long"' : ""}>${p.n}</b><small>${!s.fait && s.date && reste(s.date) >= 0 ? compte(s.date) : maj(e.ville)}</small></button>`; };
const maj = t => t[0].toUpperCase() + t.slice(1);
const petite = p => `<button class="pays" data-pays="${p.id}">${drapeau(p)}<span>${p.n}</span></button>`;
const liste = () => {
  const q = plat(cherche), ok = p => q ? (" " + plat(p.n) + " " + plat(p.cap)).includes(" " + q) : !zone || p.c === zone;
  const l = C.filter(ok).sort(ALPHA), pr = l.filter(p => E[p.id]), au = l.filter(p => !E[p.id]), vus = q || zone ? au : au.filter(p => statut(p.id) !== "vide");
  $("#cartes").innerHTML = pr.map(vignette).join("") + vus.map(petite).join("") || `<p class="vide">Aucun pays ne correspond à « ${esc(cherche)} ».</p>`;
  $("#cartes").scrollLeft = 0;
};

/* ---------- la fiche d'un pays ---------- */
let onglet = "soiree";
const fermer = () => { sel = null; document.body.classList.remove("ouverte"); $("#fiche").hidden = true; quai(); mesure(); zone ? aller(...VUES[zone]) : monde(); sale = true; };
const poser = (html, c) => { const f = $("#fiche"), neuf = f.hidden; f.style.setProperty("--c", c); f.innerHTML = html; f.hidden = false; document.body.classList.add("ouverte"); if (neuf) mesure(); };
const ouvrir = (id, o = "soiree") => { sel = id; onglet = o; fiche(); $("#fiche").scrollTop = 0; versPays(PAR[id]); sale = true; };
const fiche = () => {
  const p = PAR[sel], e = E[sel];
  poser(`<header class="haut ${e ? "" : "nu"}"><div class="barre"><button data-a="fermer">Retour à la carte</button>${drapeau(p, 48)}</div>${e ? dessin(e) : ""}<h2>${e ? e.titre : p.n}</h2><p>${e ? e.intro : "Cette escale est à préparer. Vos idées la feront apparaître sur la carte."}</p></header>
  <div class="onglets" role="tablist">${[["soiree", "La soirée"], ["prep", "Préparer"], ["retour", "Au retour"]].map(([k, t]) => `<button role="tab" data-onglet="${k}" aria-selected="${k === onglet}">${t}</button>`).join("")}</div>
  <div class="corps" role="tabpanel">${{ soiree, prep, retour }[onglet](p, e, etat(sel))}</div>`, couleur(sel));
};
const lien = ([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const choix = l => `<ul class="choix">${l.map(([t, ...u]) => `<li><p>${t}</p>${u.map(lien).join("")}</li>`).join("")}</ul>`;
const enLigne = ([, , fin]) => !fin || jour(fin) >= auj();      // ARTE retire ses programmes : on n'affiche que ceux encore visibles
const surArte = l => `<ul class="choix">${l.filter(enLigne).map(([t, u, fin, x]) => `<li>${lien([t, `https://www.arte.tv/fr/videos/${u}/`])}<p>${x}${fin ? ` <span>Jusqu'au ${enLettres(jour(fin), { day: "numeric", month: "long", year: "numeric" })}.</span>` : ""}</p></li>`).join("")}</ul>`;
const soiree = (p, e, s) => (e ? '<p class="aide">Plusieurs idées par étape : piochez celle qui vous tente ce soir.</p>' : "") + ETAPES.map(([k, quand, verbe, ico], i) => {
  const vr = `https://www.youtube.com/results?search_query=${encodeURIComponent(e?.vr || p.n + " 360 VR")}`;
  const liens = [...(e && !Array.isArray(e[k][0]) ? e[k].slice(1) : []), ...(k === "arte" ? [[e ? "Voir tout ce qu'ARTE propose sur ce pays" : "Chercher ce pays sur ARTE", `https://www.arte.tv/fr/search/?q=${encodeURIComponent(p.n.toLowerCase())}`]] : []), ...(k === "voir" ? [["Chercher la vidéo sur YouTube", vr]] : [])];
  return `<section class="etape"><svg viewBox="0 0 38 38" aria-hidden="true">${ico}</svg><h3>${quand} <span>${verbe}</span></h3>${e && k === "arte" ? surArte(e.arte) : e && Array.isArray(e[k][0]) ? choix(e[k]) : e ? `<p>${e[k][0]}${k === "sentir" && e.he ? " Pas d'huile essentielle en cas d'asthme, de grossesse, ou près d'un jeune enfant ou d'un animal." : ""}</p>` : `<textarea data-mien="${k}" rows="2" aria-label="${quand} : ${verbe}" placeholder="${["Un roman, un récit, une BD", "Un plat simple à cuisiner", "Une boisson, puis une infusion", "Un album ou un artiste", "Un film du pays", "Un documentaire, une émission", "Une balade à 360°", "Une épice, une fleur, un bois"][i]}">${esc(s.mien?.[k])}</textarea>`}${liens.length ? `<div class="liens">${liens.map(lien).join("")}</div>` : ""}</section>`;
}).join("") + (e ? `<section class="bloc"><h3>Pour s'immerger</h3><dl class="amb">${Object.entries(e.ambiance).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></section>` : "")
  + `<section class="bloc"><label for="idee"><h3>${e ? "Mes idées pour cette escale" : "L'ambiance"}</h3></label><textarea id="idee" data-champ="idee" placeholder="${e ? "Un livre, une recette, un morceau à essayer" : "Lumière, sons, tissus, trois mots de la langue, un geste"}">${esc(s.idee)}</textarea></section>
  <button class="go" data-onglet="prep">Préparer ce voyage</button>`;

const coche = (cle, texte, s, libre) => `<label class="coche"><input type="checkbox" data-coche="${esc(cle)}" ${s.ok?.[cle] ? "checked" : ""}><span>${esc(texte)}</span>${libre != null ? `<button class="ote" data-ote="${libre}" aria-label="Retirer ${esc(texte)}">×</button>` : ""}</label>`;
const prep = (p, e, s) => {
  const t = [...COMMUN, ...(e?.prep || [])].sort((a, b) => b[0] - a[0]), jours = [...new Set(t.map(x => x[0]))];
  const quand = n => { const rel = n === 0 ? "Le jour du départ" : n === 1 ? "La veille" : n === 7 ? "Une semaine avant" : n === 14 ? "Deux semaines avant" : `${n} jours avant`; return s.date ? `${rel}, ${enLettres(jour(s.date, n))}` : rel; };
  const oublie = n => s.date && !s.fait && jour(s.date, n) < auj() && t.some(x => x[0] === n && !s.ok?.["t:" + x[1]]);
  return `<section class="bloc"><h3><label for="date">La date du départ</label></h3>${s.date ? `<p class="jours">${s.fait ? "Voyage terminé" : compte(s.date)}</p>` : `<p class="aide">Choisissez un soir : chaque étape recevra sa date.</p>`}<input class="champ" type="date" id="date" value="${esc(s.date)}"><button class="go" data-a="billet">Voir mon billet d'avion</button></section>
  <section class="bloc"><h3>Liste de courses</h3>${e ? `<p class="aide">Pour 1 à 2 personnes.</p>` + Object.entries(e.courses).map(([k, l]) => `<h4>${k}</h4><div>${l.map(x => coche("c:" + x, x, s)).join("")}</div>`).join("") + "<h4>J'ajoute</h4>" : ""}<div>${(s.plus || []).map((x, i) => coche("p:" + x, x, s, i)).join("")}</div>
  <form class="ligne" id="ajout"><input class="champ" name="x" maxlength="80" autocomplete="off" aria-label="Article à ajouter" placeholder="Un article à ajouter"><button class="go">Ajouter</button></form></section>
  <section class="bloc"><h3>Le compte à rebours</h3><div>${jours.map(n => `<p class="quand ${oublie(n) ? "retard" : ""}">${quand(n)}${oublie(n) ? " (à rattraper)" : ""}</p>${t.filter(x => x[0] === n).map(x => coche("t:" + x[1], x[1], s)).join("")}`).join("")}</div></section>`;
};
const retour = (p, e, s) => `<section class="bloc"><h3 id="em">Émotion ressentie</h3><div class="notes" role="group" aria-labelledby="em">${[1, 2, 3, 4, 5].map(n => `<button data-note="${n}" aria-pressed="${s.note === n}" aria-label="${n} sur 5">${n}</button>`).join("")}</div></section>
  <section class="bloc"><label for="souvenir"><h3>Le souvenir qui reste</h3></label><textarea id="souvenir" data-champ="souvenir" rows="6" placeholder="Un goût, une scène, une phrase">${esc(s.souvenir)}</textarea></section>
  ${s.fait ? `<p>Voyage fait le ${enLettres(jour(s.fait), { day: "numeric", month: "long", year: "numeric" })}.</p><button class="go creux" data-a="defaire">Annuler, je ne suis pas encore parti</button>` : `<button class="go" data-a="fait">J'ai fait ce voyage</button>`}
  <button class="go creux" data-a="carnet">Ouvrir le carnet de voyage</button>`;

/* ---------- le carnet ---------- */
const carnet = () => {
  sel = null; sale = true; const f = C.filter(p => etat(p.id).fait).sort((a, b) => etat(b.id).fait.localeCompare(etat(a.id).fait)), n = f.filter(p => etat(p.id).note);
  const v = C.filter(p => !etat(p.id).fait && etat(p.id).date && reste(etat(p.id).date) >= 0).sort((a, b) => etat(a.id).date.localeCompare(etat(b.id).date));
  poser(`<header class="haut nu"><div class="barre"><button data-a="fermer">Retour à la carte</button></div><h2>Carnet de voyage</h2><p>${f.length ? `${f.length} voyage${f.length > 1 ? "s" : ""}${n.length ? `, émotion moyenne ${(n.reduce((t, p) => t + etat(p.id).note, 0) / n.length).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} sur 5` : ""}` : "Vos voyages terminés se rangeront ici."}</p></header><div class="corps">
  ${v.length ? `<section class="bloc"><h3>Prochains départs</h3><div>${v.map(p => `<button class="souv" data-pays="${p.id}" data-o="prep">${drapeau(p)}<b>${p.n}</b><p>${compte(etat(p.id).date)}, ${enLettres(jour(etat(p.id).date))}</p></button>`).join("")}</div></section>` : ""}
  ${f.length ? `<section class="bloc"><h3>Souvenirs</h3><div>${f.map(p => { const s = etat(p.id); return `<button class="souv" data-pays="${p.id}" data-o="retour">${drapeau(p)}<b>${p.n}</b><p class="aide">${enLettres(jour(s.fait), { day: "numeric", month: "long", year: "numeric" })}${s.note ? `, ${s.note} sur 5` : ""}</p>${s.souvenir ? `<p>${esc(s.souvenir)}</p>` : ""}</button>`; }).join("")}</div></section>` : ""}
  <section class="bloc"><h3>Sauvegarde</h3><p class="aide">Vos notes restent sur cet appareil. Une copie dans Fichiers les protège, et permet de les reprendre ailleurs.</p><button class="go creux" data-a="exporter">Enregistrer une copie</button><button class="go creux" data-a="importer">Reprendre une copie</button><input type="file" id="fichier" accept=".json,application/json" hidden></section>
  <section class="bloc"><h3>Sources</h3><p class="aide">Carte Natural Earth, pays mledoze/countries (ODbL), drapeaux flagcdn.com, police Figtree (SIL Open Font License). La carte compte les 193 membres de l'ONU, le Vatican et la Palestine. Les autres territoires sont en teinte sombre.</p></section></div>`, "#13212E");
  $("#fiche").scrollTop = 0;
};
const exporter = async () => {
  const nom = `voyage-cinq-sens-${new Date().toLocaleDateString("sv-SE")}.json`, f = new File([JSON.stringify({ app: "voyage-cinq-sens", ...J }, null, 1)], nom, { type: "application/json" });
  if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (x) { if (x.name === "AbortError") return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
// une copie vient d'un fichier : on ne garde que les champs connus, au bon type
const DATE = /^\d{4}-\d{2}-\d{2}$/, texte = t => typeof t === "string" ? t.slice(0, 5000) : undefined;
const nettoie = d => {
  const r = { nom: texte(d.nom) || "", depart: texte(d.depart) || "Maison", pays: {} };
  for (const [id, s] of Object.entries(d.pays)) if (PAR[id] && s && typeof s === "object") r.pays[id] = {
    date: DATE.test(s.date) ? s.date : undefined, fait: DATE.test(s.fait) ? s.fait : undefined, note: [1, 2, 3, 4, 5].includes(s.note) ? s.note : undefined, idee: texte(s.idee), souvenir: texte(s.souvenir),
    mien: Object.fromEntries(ETAPES.map(([k]) => [k, texte(s.mien?.[k])]).filter(x => x[1])), plus: Array.isArray(s.plus) ? s.plus.filter(x => typeof x === "string").slice(0, 200) : [],
    ok: Object.fromEntries(Object.entries(s.ok || {}).filter(x => x[1] === true)) };
  return r;
};
const importer = async f => {
  let d; try { d = JSON.parse(await f.text()); } catch {}
  if (d?.app !== "voyage-cinq-sens" || !d.pays) return alert("Ce fichier n'est pas une copie du carnet.");
  if (!confirm(`Remplacer le carnet actuel par cette copie (${Object.keys(d.pays).length} pays) ?`)) return;
  J = nettoie(d); garde(); carnet();
};

/* ---------- le billet ---------- */
const billet = () => {
  const p = PAR[sel], e = E[sel], s = etat(sel), d = $("#billet"), v = e ? e.billet || maj(e.ville) : p.cap; d.style.setProperty("--c", couleur(sel));
  let x = 0, b = ""; for (const c of (p.id + p.n + p.cap).repeat(4).slice(0, 44)) { const w = 1 + c.charCodeAt(0) % 3; b += `<path d="M${x} 0h${w}v40h-${w}z"/>`; x += w + 1 + c.charCodeAt(0) % 2; }
  d.innerHTML = `<div class="carton"><div class="bande"><span>Carte d'embarquement</span><span>Cinq Sens Airlines</span></div><div class="g"><div class="trajet"><div><small>De</small><strong>${esc(J.depart) || "Maison"}</strong></div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13.5 10 12V5c0-2 3-2 3 0v6.500l9 1.500v2l-9-.5-.5 5 2.500 1.500V22l-4-.8L7 22v-1l2.500-1.500-.5-5-7 1z" transform="rotate(90 12 12)"/></svg><div><small>À</small><strong>${v}</strong></div></div>
  <dl class="cases"><div><dt>Passager</dt><dd>${esc(J.nom) || "Votre nom"}</dd></div><div><dt>Vol</dt><dd>5S ${100 + p.i}</dd></div><div><dt>Date</dt><dd>${s.date ? enLettres(jour(s.date), { day: "numeric", month: "short", year: "numeric" }) : "À choisir"}</dd></div><div><dt>Porte</dt><dd>Salon</dd></div><div><dt>Siège</dt><dd>Canapé 1A</dd></div><div><dt>Classe</dt><dd>Pantoufles</dd></div></dl></div>
  <div class="talon">${e ? dessin(e) : drapeau(p, 120)}<b>${p.n}</b><svg class="barres" viewBox="0 0 ${x} 40" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">${b}</svg></div></div>
  <div class="dessous"><label>Passager<input class="champ" style="color:#14222B" data-billet="nom" maxlength="30" autocomplete="off" value="${esc(J.nom)}"></label><label>Départ de<input class="champ" style="color:#14222B" data-billet="depart" maxlength="18" autocomplete="off" value="${esc(J.depart)}"></label><button class="go" data-a="embarquer">Fermer</button></div>`;
  if (!d.open) d.showModal();
};

/* ---------- actions ---------- */
const actions = {
  fermer, carnet, billet, exporter, importer: () => $("#fichier").click(), embarquer: () => $("#billet").close(),
  hasard: () => { const l = Object.keys(E), v = l.filter(id => !etat(id).fait), c = v.length ? v : l; ouvrir(c[Math.floor(Math.random() * c.length)]); },
  fait: () => { note(sel).fait = new Date().toLocaleDateString("sv-SE"); garde(); fiche(); sale = true; }, defaire: () => { delete note(sel).fait; garde(); fiche(); sale = true; }
};
document.addEventListener("click", e => {
  if (e.target === $("#billet")) return $("#billet").close();
  const b = e.target.closest("button"); if (!b) return; const D = b.dataset;
  if (D.ote) { e.preventDefault(); const s = note(sel), [x] = s.plus.splice(+D.ote, 1); if (s.ok) delete s.ok["p:" + x]; garde(); return fiche(); }
  if (D.pays) return ouvrir(D.pays, D.o);
  if (D.zone != null) { zone = D.zone; cherche = ""; const d = $(".filtres").scrollLeft; quai(); $(".filtres").scrollLeft = d; sale = true; return zone ? aller(...VUES[zone]) : monde(); }
  if (D.onglet) { onglet = D.onglet; fiche(); const f = $("#fiche"), h = $(".haut").offsetHeight; if (f.scrollTop > h) f.scrollTop = h; return; }
  if (D.note) { const s = note(sel); s.note = s.note === +D.note ? undefined : +D.note; garde(); return fiche(); }
  actions[D.a]?.();
});
document.addEventListener("input", e => {
  const t = e.target, D = t.dataset;
  if (t.id === "cherche") { cherche = t.value; return liste(); }
  if (D.champ) note(sel)[D.champ] = t.value; else if (D.mien) (note(sel).mien ??= {})[D.mien] = t.value; else if (D.billet) { J[D.billet] = t.value; majBillet(); } else return;
  garde(); sale = true;
});
document.addEventListener("change", e => {
  const t = e.target, D = t.dataset;
  if (D.coche) { const s = note(sel); s.ok ??= {}; t.checked ? s.ok[D.coche] = true : delete s.ok[D.coche]; garde(); sale = true; }
  if (t.id === "date") { note(sel).date = t.value || undefined; garde(); fiche(); sale = true; }
  if (t.id === "fichier" && t.files[0]) { importer(t.files[0]); t.value = ""; }
});
const majBillet = () => { $("#billet .trajet strong").textContent = J.depart || "Maison"; $("#billet .cases dd").textContent = J.nom || "Votre nom"; };
document.addEventListener("submit", e => { if (e.target.id !== "ajout") return; e.preventDefault(); const x = e.target.x.value.trim(), s = note(sel); if (!x || s.plus?.includes(x)) return; (s.plus ??= []).push(x); garde(); fiche(); $("#ajout input").focus({ preventScroll: true }); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#billet").open && !$("#fiche").hidden) fermer(); if (e.key === "Enter" && e.target.id === "cherche") $("#cartes button")?.click(); });

quai(); mesure(); requestAnimationFrame(boucle);
document.fonts?.ready.then(() => sale = true);
