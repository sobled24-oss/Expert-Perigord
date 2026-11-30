/* Les Experts en Périgord : affichage commun à toutes les pages.
   Le contenu vient de contenu.js ; chaque page indique son nom dans <body data-page="...">. */
(function(){
"use strict";
const C = window.CONTENU || {};
["site","histoire","organisateurs","evenement","echanges","contact","journee"].forEach(k=>C[k]=C[k]||{});
["piliers","festivals","tests","membres","galerie","temoignages"].forEach(k=>C[k]=C[k]||[]);
const PAGE = document.body.dataset.page || "accueil";
const ETAPES = ["Idée","Recherche du lieu","Date fixée","Programme","Ouverture"];
const VERDICTS = {coeur:"Coup de cœur", rejouer:"À rejouer", mitige:"Mitigé", non:"Pas pour nous"};
const VCLASS = {coeur:"v-coeur", rejouer:"v-rejouer", mitige:"v-mitige", non:"v-non"};
const MEEPLE = "M12 1.6a3.4 3.4 0 0 1 3.4 3.4c0 1.1-.5 2.1-1.3 2.7 3 .4 7.4 1.6 8.1 2.9.6 1.1-1.7 2.2-5.1 2.8l3.8 8.1c.3.7-.2 1.5-1 1.5h-3.6L12 17.6 7.7 23H4.1c-.8 0-1.3-.8-1-1.5l3.8-8.1C3.5 12.8 1.2 11.7 1.8 10.6c.7-1.3 5.1-2.5 8.1-2.9A3.4 3.4 0 0 1 12 1.6z";
const meeple = () => `<svg class="meeple" viewBox="0 0 24 24" aria-hidden="true"><path d="${MEEPLE}"/></svg>`;
const ICONS = [
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${MEEPLE}"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><circle cx="5" cy="9.5" r="2.3"/><circle cx="19" cy="9.5" r="2.3"/><path d="M6.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M1.5 19v-.8A3.6 3.6 0 0 1 5 14.6M22.5 19v-.8a3.6 3.6 0 0 0-3.5-3.6"/></svg>`];
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lines = s => String(s||"").split("\n").map(x=>x.trim()).filter(Boolean);
const fr1 = v => v.toFixed(1).replace(".",",");
const url = u => /^(https?:|mailto:)/.test(u) ? u : "https://" + u;
function hueOf(s){ let h=0; for(const ch of String(s)) h=(h*31+ch.codePointAt(0))%360; return h; }
function initials(n){ return String(n||"?").split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase(); }
const ex = x => x.exemple ? `<span class="chip">Exemple à remplacer</span>` : "";
const S = C.site, NOM = S.nom || "Les Experts en Périgord";
const hasPhotos = C.galerie.some(g=>g && (g.image||g.photo));
const LUDO = ((C.ludotheque||{}).jeux)||[];
const EXT_SEULES = ((C.ludotheque||{}).extensions_seules)||[];
const NB_EXT = LUDO.reduce((n,j)=>n+(j.extensions||[]).length,0) + EXT_SEULES.length;

/* ---------- Menu et pied de page ---------- */
const PAGES = [
  ["accueil","index.html","Accueil"],["festivals","festivals.html","Festivals"],["jeux","jeux.html","Jeux testés"],["ludotheque","ludotheque.html","Ludothèque"],
  ["evenement","evenement.html","Événement"],["equipe","equipe.html","L'équipe"],["photos","photos.html","Photos"],["contact","contact.html","Contact"],["livre-dor","livre-dor.html","Livre d'or"],["inviter","contact.html?objet=festival","Inviter les Experts"]
].filter(p=>(p[0]!=="photos" || hasPhotos) && (p[0]!=="ludotheque" || LUDO.length || PAGE==="ludotheque") && (p[0]!=="strategie" || (C.strategies||[]).length || PAGE==="strategie"));
const navLinks = PAGES.filter(p=>p[3]!=="pied").map(([id,href,label])=>`<a href="${href}"${id===PAGE?' aria-current="page"':""}${id==="inviter"?' class="cta"':""}>${label}</a>`).join("");
document.getElementById("top").innerHTML = `<div class="wrap">
  <a class="brand" href="index.html"><img class="brand-logo" src="images/logo-propre.webp" alt=""><span>${esc(NOM)}</span></a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" id="burger"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b>Menu</b></button>
  <nav class="menu" aria-label="Menu principal" id="menu">${navLinks}</nav>
</div>`;
const burger = document.getElementById("burger");
burger.addEventListener("click", ()=>{ const o = burger.getAttribute("aria-expanded")!=="true"; burger.setAttribute("aria-expanded", o); document.body.classList.toggle("menu-open", o); });
document.getElementById("bas").innerHTML = `<div class="wrap foot">
  <div class="foot-brand"><a class="brand" href="index.html"><img class="brand-logo" src="images/logo-propre.webp" alt=""><span>${esc(NOM)}</span></a>
    <span class="hand">${esc((C.adn && C.adn.devise) || "Jouer · Apprendre · Partager")}</span><p>Association de jeux de société experts${S.ville?" · "+esc(S.ville):""}</p></div>
  <nav class="foot-nav" aria-label="Pages">${PAGES.filter(p=>p[0]!=="inviter").map(([,h,l])=>`<a href="${h}">${l}</a>`).join("")}</nav>
  <div class="foot-cta">${C.echanges.discord?`<a class="btn white small" href="${esc(url(C.echanges.discord))}" target="_blank" rel="noopener">Notre Discord</a>`:""}</div>
</div>`;

/* ---------- Blocs réutilisables ---------- */
function pageHero(hand, title, lead, pos){
  return `<header class="page-hero" style="--pos:${pos||"50%"}"><div class="wrap"><span class="hand">${esc(hand)}</span><h1>${esc(title)}</h1>${lead?`<p>${esc(lead)}</p>`:""}</div></header>`;
}
function poids(p){
  const v = Math.max(0, Math.min(5, Number(p)||0)); let c="";
  for(let i=0;i<5;i++){ const f=Math.max(0,Math.min(1,v-i))*100;
    c += `<span class="m"><svg viewBox="0 0 24 24"><path class="bg" d="${MEEPLE}"/></svg><svg viewBox="0 0 24 24" style="clip-path:inset(0 ${100-f}% 0 0)"><path class="fg" d="${MEEPLE}"/></svg></span>`; }
  return `<div class="poids"><div class="row"><span>Poids</span><b>${v?fr1(v):"–"} / 5</b></div><div class="bar" aria-hidden="true">${c}</div></div>`;
}
function slug(s){ return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "article"; }
function idOf(x){ return x.id || slug(x.nom || x.jeu); }
function mkey(m){ return slug(m.nom); }
function notes(t){ const a = t.avis||{}; return C.membres.map(m=>a[mkey(m)]).filter(v=>v && v.note!=="" && v.note!=null && !isNaN(Number(v.note))).map(v=>Number(v.note)); }
function moyenne(t){ const n = notes(t); return n.length ? n.reduce((a,b)=>a+b,0)/n.length : null; }
const fr = v => (Math.round(v*10)/10).toString().replace(".",",");
/* Un festival reste « à venir » jusqu'à son dernier jour inclus (date de fin, sinon date de début). */
const AUJ = (()=>{ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; })();
const finDe = f => f.fin || f.debut || "";
function aVenir(){ return C.festivals.filter(f=>f.debut && finDe(f) >= AUJ).sort((a,b)=>a.debut<b.debut?-1:1); }
function passes(){ return C.festivals.filter(f=>!f.debut || finDe(f) < AUJ).sort((a,b)=>(a.debut||"")<(b.debut||"")?1:-1); }
function artUrl(type, x){ return x.url ? String(x.url).replace(/^\//,"") : `${type==="festival"?"festivals":"jeux"}/${encodeURIComponent(idOf(x))}/`; }
function gameCover(t){
  return t.couverture
    ? `<div class="cover photo-cover"><img src="${esc(t.couverture)}" alt="" loading="lazy"><h3>${esc(t.jeu)}</h3></div>`
    : `<div class="cover" style="--h:${hueOf(t.jeu)}"><span class="mono" aria-hidden="true">${esc(String(t.jeu||"?").slice(0,2))}</span><h3>${esc(t.jeu)}</h3></div>`;
}
function gameCard(t){
  return `<a class="card game ${VCLASS[t.verdict]||""}" href="${artUrl("jeu",t)}">
    ${gameCover(t)}
    <div class="inner">
      <div class="game-top">${t.verdict?`<span class="verdict">${esc(VERDICTS[t.verdict]||t.verdict)}${t.redacteur?` de ${esc(t.redacteur)}`:""}</span>`:(t.redacteur?`<span class="verdict">Article de ${esc(t.redacteur)}</span>`:"<span></span>")}${ex(t)}</div>
      ${poids(t.poids)}
      <div class="meta">${moyenne(t)!==null?`<span class="tag score">Experts ${fr(moyenne(t))}/10</span>`:""}${t.strategie?`<span class="tag strat">Guide stratégie</span>`:""}${t.joueurs?`<span class="tag">${meeple()} ${esc(t.joueurs)}</span>`:""}${t.duree?`<span class="tag">${esc(t.duree)}</span>`:""}</div>
      ${t.texte?`<p>${esc(t.texte)}</p>`:""}
      <span class="read">Lire l'article →</span>
    </div></a>`;
}
function photosRetour(f){ const A = f && f.retour && f.chiffres || {}; return [...(A.galerie||[]), ...(A.photos||[]).map(p=>p&&p.image)].filter(x=>x && typeof x==="string"); }
function milliers(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
function chiffresRetour(f, max){ const A = f.chiffres || {}; return [A.parties&&[A.parties,"parties jouées"], A.joueurs&&[A.joueurs,"joueurs à nos tables"], A.visiteurs&&[milliers(A.visiteurs),"visiteurs"], A.tables&&[A.tables,"tables"]].filter(Boolean).slice(0, max||4); }
function festCard(f){
  if(f.retour){
    const P = photosRetour(f), V = P.slice(0,3), plus = P.length - V.length, K = chiffresRetour(f, 2);
    return `<a class="card fest fest-cr${f.couverture?" has-cover":""}" href="${artUrl("festival",f)}#retour">
    ${f.couverture?`<div class="fest-cover"><img src="${esc(f.couverture)}" alt="" loading="lazy"><span class="fest-ruban">Compte rendu</span></div>`:`<span class="fest-ruban">Compte rendu</span>`}
    ${V.length?`<div class="fest-thumbs">${V.map((p,i)=>`<span><img src="${esc(p)}" alt="" loading="lazy">${i===V.length-1&&plus>0?`<b>+${plus}</b>`:""}</span>`).join("")}</div>`:""}
    <div class="fest-row"><div class="cal"><span>Date</span><b>${esc(f.date||"")}</b></div>
    <div class="body">${ex(f)}<h3>${esc(f.nom)}</h3>
      <div class="meta">${f.lieu?`<span class="tag">${esc(f.lieu)}</span>`:""}</div>
      ${K.length?`<div class="fest-kpi">${K.map(k=>`<span><b>${k[0]}</b> ${k[1]}</span>`).join("")}</div>`:""}
      </div></div><span class="fest-cta">Lire le compte rendu →</span></a>`;
  }
  return `<a class="card fest${f.couverture?" has-cover":""}" href="${artUrl("festival",f)}">
    ${f.couverture?`<div class="fest-cover"><img src="${esc(f.couverture)}" alt="" loading="lazy"></div>`:""}
    <div class="fest-row"><div class="cal"><span>Date</span><b>${esc(f.date||"À venir")}</b></div>
    <div class="body">${ex(f)}<h3>${esc(f.nom)}</h3>
      <div class="meta">${f.lieu?`<span class="tag">${esc(f.lieu)}</span>`:""}${f.role?`<span class="tag">${esc(f.role)}</span>`:""}</div>
      ${f.texte?`<p>${esc(f.texte)}</p>`:""}${f.retour||f.nbphotos?`<span class="fest-retour">${f.retour?"Compte rendu":""}${f.retour&&f.nbphotos?" · ":""}${f.nbphotos?`${f.nbphotos} photo${f.nbphotos>1?"s":""}`:""}</span>`:""}<span class="read">${f.retour?"Lire le retour →":"Lire l'article →"}</span></div></div></a>`;
}
function orgaBand(){
  const O = C.organisateurs;
  return `<div class="orga"><div class="wrap"><div><span class="hand">Organisateurs</span><h2>${esc(O.titre||"Vous organisez un festival ?")}</h2><p>${esc(O.texte)}</p></div></div></div>`;
}
function eventBlock(){
  const E = C.evenement, k = Number(E.etape)||0;
  return `<div class="event">
    <div class="card main"><p>${esc(E.texte)}</p>
      <ol class="steps" aria-label="Avancement du projet">${ETAPES.map((x,i)=>`<li class="${i<k?"done":i===k?"now":""}">${esc(x)}</li>`).join("")}</ol>
      <dl class="kv"><dt>Date</dt><dd>${esc(E.date||"À définir")}</dd><dt>Lieu</dt><dd>${esc(E.lieu||"À définir")}</dd></dl></div>
    <div class="card"><h3>Ce que nous cherchons</h3>
      <ul class="besoins">${lines(E.besoins).map(b=>`<li>${meeple()}<span>${esc(b)}</span></li>`).join("")}</ul>
      <a class="btn" href="contact.html?objet=evenement" style="margin-top:auto">Proposer votre aide</a></div>
  </div>`;
}
function sec(inner, cls){ return `<section class="block${cls?" "+cls:""}"><div class="wrap">${inner}</div></section>`; }
function head(hand, title, lead, side){ return `<div class="sec-head"><div>${hand?`<span class="hand">${esc(hand)}</span>`:""}<h2>${esc(title)}</h2>${lead?`<p class="lead">${esc(lead)}</p>`:""}</div>${side||""}</div>`; }
const empty = t => `<div class="empty">${esc(t)}</div>`;

/* ---------- Pages ---------- */
const R = {};
R.accueil = () => {
  const H = C.histoire, T = C.tests.slice(0,4), NEXT = aVenir()[0], F = NEXT || passes()[0], E = C.evenement, k = Number(E.etape)||0;
  return `
  <div class="banner"><h1 class="sr">${esc(NOM)}, association de jeux de société experts</h1>
    <picture><source media="(max-width:1300px)" srcset="images/banniere-1200.jpg?v=2"><img src="images/banniere.jpg?v=2" width="2048" height="768" alt="Le logo des Experts en Périgord au-dessus d'une table de jeu experts. Association de jeux de société experts : jouer, apprendre, partager."></picture></div>
  ${C.adn && (C.adn.texte || C.adn.slogan) ? `<div class="piliers adn"><div class="wrap"><span class="hand">${esc(C.adn.label||"Qui sommes-nous")}</span>${C.adn.titre?`<h2>${esc(C.adn.titre)}</h2>`:""}${C.adn.texte?`<p>${esc(C.adn.texte)}</p>`:""}${C.adn.slogan?`<p class="adn-slogan">« ${esc(C.adn.slogan)} »</p>`:""}
      ${lines(S.criteres).length?`<div class="meta">${lines(S.criteres).map(c=>`<span class="tag">${meeple()} ${esc(c)}</span>`).join("")}</div>`:""}
      <div class="btnrow"><a class="btn" href="equipe.html">Découvrir l'équipe</a><a class="btn ghost" href="contact.html?objet=seance">Venir jouer avec nous</a></div></div></div>`
    : `<div class="piliers"><div class="wrap">${C.piliers.slice(0,3).map((p,i)=>`<div class="pilier"><span class="ico">${ICONS[i]}</span><h3>${esc(p.titre)}</h3><p>${esc(p.texte)}</p></div>`).join("")}</div></div>
  ${sec(`<div class="intro-home">
      <div class="photo${H.photo?"":" is-logo"}">${H.photo?`<img src="${esc(H.photo)}" alt="Les membres de l'association">`:`<img class="logo" src="images/logo-detoure.webp" alt="Logo des Experts en Périgord">`}</div>
      <div class="txt"><span class="hand">Qui sommes-nous</span><h2>${esc(H.titre||NOM)}</h2><p class="lead" style="color:var(--ink)">${esc(S.intro)}</p>
        <div class="meta">${lines(S.criteres).map(c=>`<span class="tag">${meeple()} ${esc(c)}</span>`).join("")}</div>
        <div class="btnrow"><a class="btn" href="equipe.html">Découvrir l'équipe</a><a class="btn ghost" href="contact.html?objet=seance">Venir jouer avec nous</a></div></div></div>`)}`}
  ${sec(`<div class="duo">
      <a class="card link duo-fest${F&&F.couverture?" has-cover":""}" href="${F?artUrl("festival",F):"festivals.html"}"><div class="duo-in"><div class="duo-txt"><span class="hand">${NEXT||!F?"Prochaine table":"Dernière table"}</span>${F?`<h3 class="big">${esc(F.nom)}</h3><div class="meta">${F.date?`<span class="tag">${esc(F.date)}</span>`:""}${F.lieu?`<span class="tag">${esc(F.lieu)}</span>`:""}</div>${F.texte?`<p class="note">${esc(F.texte)}</p>`:""}`:`<h3 class="big">Annonce à venir</h3>`}</div>${F&&F.couverture?`<img class="duo-thumb" src="${esc(F.couverture)}" alt="Affiche de ${esc(F.nom)}" loading="lazy">`:""}</div><span class="go">${F?(F.retour&&!NEXT?"Lire le compte rendu →":"Lire l'article →"):"Tous nos festivals →"}</span></a>
      <a class="card link dark" href="evenement.html"><span class="hand">Notre projet</span><h3 class="big">${esc(E.titre)}</h3><div class="progress"><i style="width:${(k+1)*20}%"></i></div><p>Étape ${k+1} sur 5 : ${esc(ETAPES[k])}</p><span class="go">Suivre le projet →</span></a>
    </div>`, "sand")}
  ${(()=>{ const D = passes().find(f=>f.retour); if(!D) return "";
      const P = photosRetour(D), K = chiffresRetour(D, 3), A = D.chiffres||{};
      const ext = String(A.recit||"").split(/\n\s*\n/).map(x=>x.trim()).find(x=>x && !/^#/.test(x)) || "";
      const txt = ext.replace(/[*_`#>]/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1");
      return sec(`<a class="cr-home" href="${artUrl("festival",D)}#retour">
        <div class="cr-mosaic n${Math.min(P.length,4)}">${(P.length?P.slice(0,4):[D.couverture].filter(Boolean)).map(p=>`<span><img src="${esc(p)}" alt="" loading="lazy"></span>`).join("")}${P.length>4?`<b class="cr-plus">+${P.length-4} photos</b>`:""}</div>
        <div class="cr-txt"><span class="hand">Dernier compte rendu</span><h2>Retour sur ${esc(D.nom)}</h2>
          <div class="meta">${D.date?`<span class="tag">${esc(D.date)}</span>`:""}${D.lieu?`<span class="tag">${esc(D.lieu)}</span>`:""}</div>
          ${K.length?`<div class="cr-kpi">${K.map(k=>`<div><b>${k[0]}</b><span>${k[1]}</span></div>`).join("")}</div>`:""}
          ${txt?`<p>${esc(txt.length>260?txt.slice(0,txt.lastIndexOf(" ",250))+"…":txt)}</p>`:""}
          <span class="btn">Lire le compte rendu →</span></div></a>`, "cr-band");
    })()}
  ${sec(head("Banc d'essai","Nos derniers jeux testés","",`<a class="btn ghost" href="jeux.html">Tous nos tests →</a>`) + (T.length?`<div class="grid g3">${T.map(gameCard).join("")}</div>`:empty("Aucun test publié pour le moment.")), "dark")}
  ${orgaBand()}`;
};
R.festivals = () => pageHero("Sur le terrain","Nos tables en festival","Explication des règles, parties complètes et conseils pour se lancer dans les jeux experts.","30%")
  + (()=>{ const V = aVenir(), P = passes();
      if(!V.length && !P.length) return sec(empty("Aucun festival annoncé pour le moment."));
      const colV = `<div class="fest-col">${head("Prochainement","À venir","")}<a class="btn ghost fest-ics" href="webcal://${location.host}/festivals.ics" title="Ajoute tous nos festivals à votre agenda (iPhone, Outlook, Google…), mis à jour automatiquement">S'abonner à notre agenda</a>${V.length?`<div class="grid">${V.map(festCard).join("")}</div>`:empty("Aucun festival annoncé pour le moment. Suivez-nous sur Discord pour connaître nos prochaines tables.")}</div>`;
      const colP = P.length ? `<div class="fest-col fest-col-passes">${head("Notre historique","Ils sont passés","")}<p class="fest-col-lead">Avec leurs comptes rendus et leurs photos.</p>${(()=>{
          const ans = [...new Set(P.map(f=>(f.debut||"").slice(0,4)))];
          return ans.map(an=>`${ans.length>1||an?`<h3 class="annee">${esc(an||"Autres")}</h3>`:""}<div class="grid">${P.filter(f=>(f.debut||"").slice(0,4)===an).map(festCard).join("")}</div>`).join("");
        })()}</div>` : "";
      return sec(`<div class="fest-cols${P.length?"":" seule"}">${colV}${colP}</div>`); })()
  + orgaBand();
function nums(s){ return (String(s||"").match(/\d+/g)||[]).map(Number); }
function avisDe(t){ const a = t.avis||{}; return C.membres.filter(m=>{ const v = a[mkey(m)]; return v && (v.texte || (v.note!=="" && v.note!=null)); }).map(m=>m.nom).concat(t.redacteur && !C.membres.some(m=>m.nom===t.redacteur && (t.avis||{})[mkey(m)] && ((t.avis||{})[mkey(m)].texte || ((t.avis||{})[mkey(m)].note!=="" && (t.avis||{})[mkey(m)].note!=null))) ? [t.redacteur] : []); }
R.jeux = () => {
  const hero = pageHero("Banc d'essai","Les jeux qu'on a testés","Notre avis après plusieurs parties, et le poids de chaque jeu sur l'échelle BoardGameGeek : de 1 meeple (léger) à 5 meeples (très lourd).","8%");
  if(!C.tests.length) return hero + sec(empty("Aucun test publié pour le moment."), "dark");
  const opt = (v,l)=>`<option value="${esc(v)}">${esc(l)}</option>`;
  const used = Object.keys(VERDICTS).filter(v=>C.tests.some(t=>t.verdict===v));
  const auteurs = C.membres.map(m=>m.nom).filter(n=>C.tests.some(t=>avisDe(t).includes(n)));
  return hero + sec(`<form class="ludo-filters" id="jeux-filters" role="search" onsubmit="return false">
      <label for="jf-q">Rechercher<input id="jf-q" type="search" placeholder="Nom du jeu, auteur…" autocomplete="off"></label>
      ${used.length>1?`<label for="jf-v">Verdict<select id="jf-v">${opt("","Tous")}${used.map(v=>opt(v,VERDICTS[v])).join("")}</select></label>`:""}
      <label for="jf-j">Joueurs<select id="jf-j">${opt("","Tous")}${[1,2,3,4,5,6].map(n=>opt(n, n===6?"6 et +":n)).join("")}</select></label>
      <label for="jf-p">Poids<select id="jf-p">${opt("","Tous")}${opt("0-3","Moins de 3")}${opt("3-4","3 à 4")}${opt("4-6","4 et plus")}</select></label>
      ${auteurs.length>1?`<label for="jf-a">Avis de<select id="jf-a">${opt("","Tout le monde")}${auteurs.map(n=>opt(n,n)).join("")}</select></label>`:""}
      ${C.tests.some(t=>t.strategie)?`<label for="jf-s">Stratégie<select id="jf-s">${opt("","Tous les jeux")}${opt("1","Avec guide stratégie")}</select></label>`:""}
      <label for="jf-t">Trier par<select id="jf-t">${opt("date","Plus récents d'abord")}${opt("note","Mieux notés d'abord")}${opt("poids","Plus lourds d'abord")}${opt("nom","Nom")}</select></label>
    </form>
    <p class="note ludo-count" id="jeux-count" aria-live="polite"></p>
    <div class="grid g3" id="games"></div>`, "dark");
};
function jeuxFiltre(){
  const g = document.getElementById("games"), f = document.getElementById("jeux-filters"); if(!g || !f) return;
  const v = id => { const e = document.getElementById(id); return e ? e.value : ""; };
  const strat = v("jf-s"), q = norm(v("jf-q")), ver = v("jf-v"), nj = Number(v("jf-j")), p = v("jf-p"), au = v("jf-a"), tri = v("jf-t");
  let L = C.tests.filter(t=>{
    if(q && !norm(t.jeu+" "+(t.auteurs||"")).includes(q)) return false;
    if(ver && t.verdict!==ver) return false;
    if(strat && !t.strategie) return false;
    if(nj){ const n = nums(t.joueurs); if(!n.length) return false; const mn = n[0], mx = n[n.length-1]; if(nj===6 ? mx<6 : (nj<mn || nj>mx)) return false; }
    if(p){ const [a,b] = p.split("-").map(Number), w = Number(t.poids); if(!w || w<a || w>=b) return false; }
    if(au && !avisDe(t).includes(au)) return false;
    return true;
  });
  if(tri==="note") L = L.slice().sort((a,b)=>(moyenne(b)??-1)-(moyenne(a)??-1));
  if(tri==="poids") L = L.slice().sort((a,b)=>(Number(b.poids)||0)-(Number(a.poids)||0));
  if(tri==="nom") L = L.slice().sort((a,b)=>String(a.jeu).localeCompare(String(b.jeu),"fr"));
  g.innerHTML = L.length ? L.map(gameCard).join("") : `<div class="empty">Aucun jeu ne correspond à ces critères.</div>`;
  document.getElementById("jeux-count").textContent = L.length===C.tests.length ? `${L.length} jeu${L.length>1?"x":""} testé${L.length>1?"s":""}` : `${L.length} jeu${L.length>1?"x":""} sur ${C.tests.length}`;
}
R.journee = () => journee();
R.evenement = () => C.journee.publie ? journee() : pageHero("Projet en cours", C.evenement.titre || "Notre événement", "", "62%") + sec(eventBlock()) + orgaBand();
/* ---------- La Journée des Experts : sélection, compteur, inscription ---------- */
function jxJeux(){ return (C.journee.jeux||[]).filter(g=>g && g.nom).map(g=>{ const l = ludoDe(g.nom, g.bgg), t = testParNom(g.nom);
  return {...g, l, t, places: Number(g.places) || (l && l.joueurs_max) || 4, inscrits: Number(g.inscrits)||0, img: g.image || (l && l.image) || (t && t.couverture) || ""}; }); }
function jxPlaces(n, places){ return n >= places ? `<b title="Assez de joueurs : la partie est assurée">Complète ✓</b>` : `<b>${n} / ${places}</b> inscrit${n>1?"s":""}`; }
function jxMaj(d){   // compteurs en direct (script Google)
  if(!d || typeof d.total !== "number") return;
  const compte = nom => Object.entries(d.jeux||{}).filter(([k])=>memeNom(k, nom)).reduce((s,[,v])=>s+Number(v||0), 0);
  const zone = document.getElementById("jx-apportes"), coches = document.getElementById("jx-coches-apport");
  if(zone && Array.isArray(d.apportes)){
    zone.innerHTML = d.apportes.map(a=>jxCarteApport(a, compte(a.jeu))).join("");
    const w = document.getElementById("jx-apportes-wrap"); if(w) w.hidden = !d.apportes.length;
    if(coches){ const deja = new Set([...coches.querySelectorAll("input:checked")].map(i=>i.value));
      coches.innerHTML = d.apportes.map(a=>`<label class="check"><input type="checkbox" name="jeux" value="${esc(a.jeu)}"${deja.has(a.jeu)?" checked":""}> <span>${esc(a.jeu)} <em>(proposé par ${esc(a.par||"un joueur")})</em></span></label>`).join(""); }
  }
  const t = document.querySelector(".jx-compteur"); if(t) t.innerHTML = `<b>${d.total}</b><span>${d.total>1?"personnes inscrites":"personne inscrite"}</span>`;
  document.querySelectorAll(".jx-jeu[data-nom], .jx-ligne[data-nom]").forEach(c=>{
    const nom = c.dataset.nom, places = Number(c.dataset.places)||4;
    const n = Object.entries(d.jeux||{}).filter(([k])=>memeNom(k, nom)).reduce((s,[,v])=>s+Number(v||0), 0);
    c.classList.toggle("plein", n >= places);
    c.querySelector(".jx-jauge i").style.width = Math.min(100, Math.round(n/places*100)) + "%";
    c.querySelector(".jx-jauge").setAttribute("aria-label", `${n} inscrits sur ${places} places`);
    c.querySelector(".jx-places").innerHTML = c.classList.contains("jx-ligne") ? jxCourt(n, places) : jxPlaces(n, places);
  });
}
function jxDuree(l){ const h = m => m < 60 ? `${m} min` : (m % 60 ? `${Math.floor(m/60)} h ${m%60}` : `${m/60} h`);
  return l && l.duree_max ? (l.duree_min && l.duree_min !== l.duree_max ? `${h(l.duree_min)} à ${h(l.duree_max)}` : h(l.duree_max)) : ""; }
function jxCourt(n, places){ return n >= places ? `<b>Complète ✓</b>` : `<b>${n}</b>/${places}`; }
function jxLigne(o){   // o : nom, titre, l, img, places, n, chez, badge, info
  const l = o.l, pc = Math.min(100, Math.round(o.n/o.places*100));
  const j = l && l.joueurs_max ? (l.joueurs_min && l.joueurs_min !== l.joueurs_max ? `${l.joueurs_min} à ${l.joueurs_max} joueurs` : `${l.joueurs_max} joueurs`) : "";
  const detail = [l && l.poids ? "Poids "+String(Math.round(l.poids*10)/10).replace(".",",")+"/5" : "", o.chez ? "Apporté par "+o.chez : "", o.info||""].filter(Boolean).join(" · ");
  return `<article class="jx-ligne${o.n>=o.places?" plein":""}${o.badge?" jx-apport":""}" data-nom="${esc(o.nom)}" data-places="${o.places}" title="${esc(detail)}">
    <div class="jx-mini">${o.img?`<img src="${esc(o.img)}" alt="" loading="lazy">`:`<span>${esc(String(o.nom).slice(0,2))}</span>`}</div>
    <div class="jx-l-txt"><h3>${esc(o.titre||o.nom)}</h3><p>${o.badge?`<span class="jx-badge">${esc(o.badge)}</span> `:""}${[j, jxDuree(l)].filter(Boolean).map(esc).join(" · ")}${o.info?` · <em>${esc(o.info)}</em>`:""}</p></div>
    <div class="jx-l-jauge"><span class="jx-places">${jxCourt(o.n, o.places)}</span><div class="jx-jauge"><i style="width:${pc}%"></i></div></div>
    <a class="jx-go jx-plus" href="#inscription" data-jeu="${esc(o.nom)}" aria-label="Je veux jouer à ${esc(o.nom)}" title="Je veux y jouer">+</a></article>`; }
function jxVide(){ return `<div class="jx-vide">Aucun jeu proposé pour l'instant. Vous avez un jeu dont vous n'avez jamais les joueurs ? <a href="#inscription">Proposez-le dans le formulaire</a> : il apparaîtra ici.</div>`; }
function jxCarteApport(a, n){ const l = ludoDe(a.jeu); return jxLigne({nom:a.jeu, titre:l?l.nom:a.jeu, l, img:l&&l.image, places:Number(a.joueurs)||4, n, badge:"Proposé par "+(a.par||"un joueur")}); }
function journee(){
  const E = C.journee, J = jxJeux(), tot = Number(E.inscrits)||0;
  const duree = l => l && l.duree_max ? (l.duree_min && l.duree_min!==l.duree_max ? `${l.duree_min} à ${l.duree_max} min` : `${l.duree_max} min`) : "";
  const joueurs = l => l && l.joueurs_max ? (l.joueurs_min && l.joueurs_min!==l.joueurs_max ? `${l.joueurs_min} à ${l.joueurs_max} joueurs` : `${l.joueurs_max} joueurs`) : "";
  const carte = g => { const pc = Math.min(100, Math.round(g.inscrits/g.places*100)), plein = g.inscrits >= g.places;
    return `<article class="card jx-jeu${plein?" plein":""}" data-nom="${esc(g.nom)}" data-places="${g.places}">
      <div class="jx-img">${g.img?`<img src="${esc(g.img)}" alt="Boîte de ${esc(g.nom)}" loading="lazy">`:`<span class="mono">${esc(g.nom.slice(0,2))}</span>`}</div>
      <div class="jx-body"><h3>${esc(g.nom)}</h3>
        <p class="jx-meta">${[joueurs(g.l), duree(g.l), g.l && g.l.poids ? "Poids "+String(Math.round(g.l.poids*10)/10).replace(".",",")+"/5" : ""].filter(Boolean).map(esc).join(" · ")}</p>
        ${g.apporte?`<p class="jx-chez">Apporté par <b>${esc(g.apporte)}</b>${g.note?` · ${esc(g.note)}`:""}</p>`:(g.note?`<p class="jx-chez">${esc(g.note)}</p>`:"")}
        <div class="jx-jauge" role="img" aria-label="${g.inscrits} inscrits sur ${g.places} places"><i style="width:${pc}%"></i></div>
        <div class="jx-bas"><p class="jx-places">${jxPlaces(g.inscrits, g.places)}</p>
        <a class="btn small jx-go" href="evenement.html?jeu=${encodeURIComponent(g.nom)}#inscription" data-jeu="${esc(g.nom)}">Je veux y jouer</a></div></div></article>`; };
  const n = (id, nm, lab) => `<label for="${id}">${lab}<select id="${id}" name="${nm}">${[0,1,2,3,4,5,6,7,8].map(i=>`<option>${i}</option>`).join("")}</select></label>`;
  return pageHero(E.date || "Bientôt", E.titre || "La Journée des Experts", E.texte || "", "62%")
  + `<div class="jx-bandeau"><div class="wrap">
      <div class="jx-compteur"><b>${tot}</b><span>${tot>1?"personnes inscrites":"personne inscrite"}</span></div>
      <dl class="jx-infos"><div><dt>Date</dt><dd>${esc(E.date||"À définir")}</dd></div><div><dt>Horaires</dt><dd>${esc(E.horaires||"À définir")}</dd></div><div><dt>Lieu</dt><dd>${esc(E.lieu||"À définir")}</dd></div>${E.restauration?`<div><dt>Restauration</dt><dd>${esc(E.restauration)}</dd></div>`:""}</dl>
      <a class="btn" href="#inscription">Je m'inscris</a></div></div>`
  + sec(`<ol class="jx-etapes">
      <li><b>Choisissez vos jeux</b><span>Cochez ceux qui vous tentent, parmi notre sélection ou <a href="ludotheque.html">notre ludothèque</a>. Seul ou en groupe.</span></li>
      <li><b>On réunit les tables</b><span>On complète les tables si nécessaire et on vous explique les règles.</span></li>
      <li><b>Ou venez avec le vôtre</b><span>Vous êtes plusieurs et vous voulez jouer à votre propre jeu ? Pas de souci, apportez-le !</span></li></ol>`)
  + sec(head("Au programme", "Ces jeux qu'on ne sort jamais… sauf ce jour-là", "Des jeux qui demandent un peu d'organisation : beaucoup de joueurs, plusieurs heures de partie. Inscrivez-vous, on réunit les tables.") + `<div class="jx-liste" id="jx-grille">${J.map(g=>jxLigne({nom:g.nom, l:g.l, img:g.img, places:g.places, n:g.inscrits, chez:g.apporte, info:g.note})).join("")}</div>
      <div id="jx-apportes-wrap" hidden><h3 class="jx-sous">Proposés par des joueurs <span>ils cherchent des partenaires, rejoignez leur table !</span></h3><div class="jx-liste" id="jx-apportes"></div></div>
      ${(()=>{ const CL = (E.classiques||[]).filter(Boolean).map(n=>{ const l = ludoDe(n); return l ? l.nom : n; }); return CL.length ? `<p class="jx-classiques-ligne">Et toujours quelques classiques dans nos sacs (${CL.slice(0,3).map(esc).join(", ")}…), à sortir selon les envies, sans réservation.</p>` : ""; })()}`, "sand")
  + sec(`<div class="jx-form-wrap" id="inscription"><div><span class="hand">Inscription</span><h2>Réservez votre place</h2><p>Une inscription par groupe suffit. Vous recevrez une confirmation par e-mail.</p>
        <p class="jx-aide-g">Envie de donner un coup de main le jour J ? <a href="contact.html?objet=evenement">Écrivez-nous</a>.</p></div>
      <form class="form jx-form" id="jx-form">
        <div class="duo-ch"><label for="jx-nom">Prénom et nom<input id="jx-nom" name="nom" required maxlength="60" autocomplete="name"></label>
        <label for="jx-mail">E-mail<input id="jx-mail" name="email" type="email" required autocomplete="email"></label></div>
        <label for="jx-nb">Combien êtes-vous ?<select id="jx-nb" name="personnes" required>${[1,2,3,4,5,6].map(i=>`<option value="${i}">${i} personne${i>1?"s":""}</option>`).join("")}</select></label>
        <fieldset><legend>Les jeux qui vous intéressent</legend><p class="jx-aide">Cochez tout ce qui vous tente : ça nous dit quels jeux apporter et quelles règles réviser.</p><div class="jx-coches">${J.map((g,i)=>`<label class="check"><input type="checkbox" name="jeux" value="${esc(g.nom)}"${g.inscrits>=g.places?" data-plein":""}> ${esc(g.nom)}</label>`).join("")}</div><div class="jx-coches jx-coches-apport" id="jx-coches-apport"></div></fieldset>
        <fieldset class="jx-resto"><legend>Restauration sur place ? <abbr title="obligatoire">*</abbr></legend>
          <label class="check"><input type="radio" name="restauration" value="Oui" required> Oui</label>
          <label class="check"><input type="radio" name="restauration" value="Non"> Non</label>
          <div class="jx-repas" hidden>${n("jx-midi","repas_midi","Repas du midi (nombre)")}${n("jx-soir","repas_soir","Repas du soir (nombre)")}
            <label for="jx-regime">Régime particulier ou allergie<input id="jx-regime" name="regime" placeholder="Végétarien, sans gluten…"></label></div></fieldset>
        <details class="jx-options" id="jx-options"><summary>Plus d'options : un autre jeu de la ludothèque, votre propre jeu, un message</summary>
        <div class="jx-autres"><label for="jx-autre">D'autres jeux de notre ludothèque ?</label>
          <div class="jx-ajout"><input id="jx-autre" list="jx-ludo" placeholder="Tapez le nom d'un jeu…" autocomplete="off"><button type="button" class="btn ghost small" id="jx-plus">Ajouter</button></div>
          <ul class="jx-puces" id="jx-puces" aria-live="polite"></ul><input type="hidden" name="autre_jeu" id="jx-autres-val"></div>
        <datalist id="jx-ludo">${LUDO.map(j=>`<option value="${esc(j.nom)}">`).join("")}</datalist>
        <fieldset class="jx-apport-f"><legend>Vous apportez votre jeu ?</legend>
          <label for="jx-apporte">Le jeu que vous apportez<input id="jx-apporte" name="jeu_apporte" list="jx-ludo" placeholder="Ex. : Twilight Imperium" autocomplete="off"></label>
          <label for="jx-japp">Joueurs qu'il vous faut (vous compris)<select id="jx-japp" name="joueurs_apporte">${[2,3,4,5,6,7,8,9,10].map(i=>`<option${i===6?" selected":""}>${i}</option>`).join("")}</select></label></fieldset>
        <label for="jx-msg">Un message ?<textarea id="jx-msg" name="message" rows="3" maxlength="600"></textarea></label>
        </details>
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="sr" aria-hidden="true">
        <button class="btn" type="submit" id="jx-btn">Envoyer mon inscription</button>
        <p class="status" id="jx-status" role="status"></p>
      </form></div>`);
}
R.equipe = () => {
  const H = C.histoire, M = C.membres, TM = C.temoignages.filter(t=>t.texte);
  return pageHero("Qui sommes-nous","L'équipe","","45%")
  + sec(`<div class="histoire">
      <div class="photo${H.photo?"":" is-logo"}">${H.photo?`<img src="${esc(H.photo)}" alt="Les membres de l'association">`:`<img class="logo" src="images/logo-detoure.webp" alt="Logo des Experts en Périgord">`}</div>
      <div class="txt"><span class="hand">Notre histoire</span><h2>${esc(H.titre)}</h2>${S.intro?`<p class="lead" style="color:var(--ink)">${esc(S.intro)}</p>`:""}${H.texte?`<p>${esc(H.texte)}</p>`:""}
        ${S.ville||S.seances?`<p class="note">${S.ville?`Où : <b>${esc(S.ville)}</b>`:""}${S.ville&&S.seances?" · ":""}${S.seances?`Séances : <b>${esc(S.seances)}</b>`:""}</p>`:""}
        ${H.signature?`<span class="signature">${esc(H.signature)}</span>`:""}</div></div>`)
  + sec(head("","Les membres") + (M.length?`<div class="grid g4">${M.map(m=>`
      <article class="card membre" data-c="${esc(m.couleur||"")}"><div class="ph${/^images\/membres\//.test(m.photo||"")?" avatar-ill":""}">${m.photo?`<img src="${esc(m.photo)}" alt="Portrait de ${esc(m.nom)}" loading="lazy">`:`<span class="ini" aria-hidden="true">${esc(initials(m.nom))}</span>`}</div>
        <div class="txt">${m.role?`<span class="role">${esc(m.role)}</span>`:""}<h3${/^images\/membres\//.test(m.photo||"")?' class="sr"':""}>${esc(m.nom)}</h3>${m.jeux?`<p>Jeux préférés : ${esc(m.jeux)}</p>`:""}${m.texte?`<p>${esc(m.texte)}</p>`:""}${bggUser(m.bgg)?`<a class="ludo-bgg" href="https://boardgamegeek.com/collection/user/${encodeURIComponent(bggUser(m.bgg))}?own=1" target="_blank" rel="noopener">Sa collection BoardGameGeek ↗</a>`:""}</div></article>`).join("")}</div>`:empty("La présentation des membres arrive bientôt.")), "sand")
  + sec(head("Ils ont joué avec nous","Notre livre d'or") + (TM.length ? `<div class="grid">${TM.slice(0,3).map(temoinCarte).join("")}</div>` : "") + `<p class="livre-cta"><a class="btn ghost" href="livre-dor.html">${TM.length?"Lire le livre d'or et laisser un mot":"Laissez-nous un mot dans le livre d'or"} →</a></p>`);
};
R.photos = () => {
  const G = C.galerie.filter(g=>g && (g.image||g.photo)).map(g=>({photo:g.image||g.photo, legende:g.legende}));
  return pageHero("En images","Autour de nos tables","","70%")
    + sec(G.length?`<div class="galerie">${G.map(g=>`<figure><img src="${esc(g.photo)}" alt="${esc(g.legende||"Photo de l'association")}" loading="lazy">${g.legende?`<figcaption>${esc(g.legende)}</figcaption>`:""}</figure>`).join("")}</div>`:empty("Les photos arrivent bientôt."));
};
/* ---------- Livre d'or ---------- */
function temoinCarte(t){
  const d = t.date ? new Date(String(t.date).slice(0,10)+"T12:00:00").toLocaleDateString("fr-FR",{month:"long",year:"numeric"}) : "";
  return `<blockquote class="card temoin"><p>${esc(t.texte)}</p><footer>${esc(t.auteur||"")}${t.contexte||d?`<span>${esc([t.contexte,d].filter(Boolean).join(" · "))}</span>`:""}</footer></blockquote>`;
}
R["livre-dor"] = () => {
  const TM = C.temoignages.filter(t=>t.texte).slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
  const lieux = (C.festivals||[]).filter(f=>f.debut && f.debut <= new Date().toISOString().slice(0,10)).map(f=>f.nom);
  const opt = v => `<option>${esc(v)}</option>`;
  return pageHero("Livre d'or","Ils ont joué avec nous","Une partie mémorable, une découverte, un fou rire autour d'une table ? Laissez-nous un mot : chaque message est lu par les Experts avant d'être publié ici.","40%")
  + sec(`<div class="livre">
      <div class="livre-mots">${TM.length ? `<div class="grid livre-grid">${TM.map(temoinCarte).join("")}</div>` : `<div class="livre-vide"><p class="hand">Le livre est encore vierge</p><p>Soyez le premier à y écrire !</p></div>`}</div>
      <form class="form livre-form" id="livre-form">
        <h2>Laisser un mot</h2>
        <label for="l-nom">Votre prénom<input id="l-nom" name="prenom" required maxlength="40" autocomplete="given-name"></label>
        <label for="l-ou">Où nous avez-vous rencontrés ?<select id="l-ou" name="contexte"><option value="">Choisir (facultatif)</option>${lieux.map(opt).join("")}${opt("À une séance de jeu")}${opt("Sur Discord")}${opt("Ailleurs")}</select></label>
        <label for="l-msg">Votre message<textarea id="l-msg" name="message" required maxlength="600" rows="6" placeholder="Votre partie, votre coup de cœur, un merci…"></textarea></label>
        <label class="check"><input type="checkbox" name="accord" required> J'accepte que mon prénom et mon message soient publiés sur ce site.</label>
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="sr" aria-hidden="true">
        <button class="btn" type="submit" id="l-btn">Envoyer mon message</button>
        <p class="status" id="l-status" role="status"></p>
      </form>
    </div>`, "dark");
};
R.contact = () => {
  const K = C.contact, X = C.echanges, b = [];
  if(K.texte) b.push(`<p>${esc(K.texte)}</p>`);
  if(K.email) b.push(`<div><span class="k">E-mail</span><div class="copyline"><code>${esc(K.email)}</code><a class="btn ghost small" href="mailto:${esc(K.email)}">Écrire</a></div></div>`);
  if(K.telephone) b.push(`<div><span class="k">Téléphone</span><div class="copyline"><code>${esc(K.telephone)}</code><a class="btn ghost small" href="tel:${esc(K.telephone.replace(/\s/g,""))}">Appeler</a></div></div>`);
  const soc = [["Facebook",K.facebook],["Instagram",K.instagram]].filter(x=>x[1]);
  if(soc.length) b.push(`<div><span class="k">Nous suivre</span><div class="meta" style="margin-top:8px">${soc.map(([n,u])=>`<a class="btn ghost small" href="${esc(url(u))}" target="_blank" rel="noopener">${n}</a>`).join("")}</div></div>`);
  if(!K.email && !K.telephone && !K.formspree) b.push(`<p class="note">Les coordonnées de l'association seront bientôt affichées ici.</p>`);
  const form = K.formspree ? `<form class="form" id="contact-form">
      <h3>Envoyer un message</h3>
      <div class="row2"><label for="c-nom">Votre nom<input id="c-nom" name="nom" maxlength="80" required></label>
      <label for="c-email">Votre e-mail<input id="c-email" name="email" type="email" maxlength="120" required></label></div>
      <label for="c-objet">Objet<select id="c-objet" name="objet"><option value="adhesion">Rejoindre l'association</option><option value="seance">Venir jouer à une séance</option><option value="festival">Inviter l'association sur un festival</option><option value="evenement">Notre événement</option><option value="autre">Autre</option></select></label>
      <label for="c-message">Message<textarea id="c-message" name="message" maxlength="3000" required></textarea></label>
      <div class="btnrow"><button class="btn" type="submit" id="c-btn">Envoyer</button><span class="status" id="c-status" role="status"></span></div>
    </form>` : "";
  return pageHero("Contact","Nous écrire","Une question, une envie de rejoindre une table, une invitation pour un festival : on vous répond.","88%")
    + sec(`<div class="contact${form?"":" solo"}"><div class="coord">${b.join("")}</div>${form}</div>`)
    + sec(`<div class="discord">
        <div class="card big"><span class="hand">Espace d'échange</span><h2>Rejoignez-nous sur Discord</h2><p>${esc(X.texte)}</p>
          ${X.discord?`<a class="btn white" href="${esc(url(X.discord))}" target="_blank" rel="noopener">Rejoindre notre Discord</a>`:`<p class="note" style="color:#fff">Lien d'invitation bientôt disponible.</p>`}</div>
        <div class="card"><h3>Ce qu'on y trouve</h3><ul>${lines(X.salons).map(l=>`<li>${meeple()}<span>${esc(l)}</span></li>`).join("")}</ul></div></div>`, "sand");
};


R.article = () => {
  const q = new URLSearchParams(location.search), type = q.get("type")==="festival" ? "festival" : "jeu", id = q.get("id")||"";
  const list = type==="festival" ? C.festivals : C.tests, x = list.find(it=>idOf(it)===id);
  const back = type==="festival" ? ["festivals.html","Tous nos festivals"] : ["jeux.html","Tous nos jeux testés"];
  if(!x) return pageHero(type==="festival"?"Festival":"Jeu testé","Article introuvable","Cet article a peut-être été retiré ou renommé.","40%") + sec(`<a class="btn" href="${back[0]}">← ${back[1]}</a>`);
  const titre = type==="festival" ? x.nom : x.jeu;
  document.title = `${titre} · ${NOM}`;
  const photos = (x.photos||[]).map(p=>({src:p.image||p.src, legende:p.legende||""})).filter(p=>p.src);
  const texte = String(x.article||x.texte||"").split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
  const fiche = type==="festival"
    ? `<dl class="kv"><dt>Date</dt><dd>${esc(x.date||"À venir")}</dd>${x.lieu?`<dt>Lieu</dt><dd>${esc(x.lieu)}</dd>`:""}${x.role?`<dt>Notre table</dt><dd>${esc(x.role)}</dd>`:""}</dl>`
    : `${moyenne(x)!==null?`<div class="moy"><b>${fr(moyenne(x))}</b><span>/10<br>note moyenne des Experts (${notes(x).length} avis)</span></div>`:""}${x.verdict?`<span class="verdict ${VCLASS[x.verdict]||""}">${esc(VERDICTS[x.verdict]||"")}${x.redacteur?` de ${esc(x.redacteur)}`:""}</span>`:""}${poids(x.poids)}
       <dl class="kv">${x.joueurs?`<dt>Joueurs</dt><dd>${esc(x.joueurs)}</dd>`:""}${x.duree?`<dt>Durée</dt><dd>${esc(x.duree)}</dd>`:""}${x.auteurs?`<dt>Auteurs</dt><dd>${esc(x.auteurs)}</dd>`:""}</dl>`;
  const others = list.filter(it=>it!==x).slice(0,3);
  return pageHero(type==="festival"?"Festival":"Jeu testé", titre, "", "40%")
    + sec(`<a class="back" href="${back[0]}">← ${back[1]}</a>
      <div class="article-layout">
        <article class="article-body">
          ${x.couverture?`<div class="article-cover-wrap"><img class="flou" src="${esc(x.couverture)}" alt="" aria-hidden="true"><img class="article-cover" src="${esc(x.couverture)}" alt=""></div>`:""}
          ${ex(x)}
          ${x.article_html && x.article_html.trim() ? `<div class="prose">${x.article_html}</div>` : texte.length?texte.map(p=>`<p>${esc(p)}</p>`).join(""):`<p class="note">L'article arrive bientôt.</p>`}
        </article>
        <aside class="card article-fiche"><h3>${type==="festival"?"En bref":"Fiche du jeu"}</h3>${fiche}
          ${type==="festival"?"":`<a class="btn" href="contact.html?objet=seance">Y jouer avec nous</a>`}</aside>
      </div>
      ${type==="jeu" && C.membres.length ? `<h2 class="photos-title">L'avis des Experts</h2><div class="avis-grid">${C.membres.map(m=>{ const v = (x.avis||{})[mkey(m)]||{}; const has = v.texte || (v.note!==""&&v.note!=null);
        return `<article class="avis${has?"":" vide"}" data-c="${esc(m.couleur||"")}"><header>${m.photo?`<img src="${esc(m.photo)}" alt="">`:`<span class="ini">${esc(initials(m.nom))}</span>`}<div><b>${esc(m.nom)}</b>${m.role?`<span>${esc(m.role)}</span>`:""}</div>${v.note!==""&&v.note!=null?`<span class="note10">${fr(Number(v.note))}<small>/10</small></span>`:""}</header>
          ${v.texte?String(v.texte).split(/\n\s*\n/).map(p=>`<p>${esc(p.trim())}</p>`).join(""):(has?"":`<p class="note">${esc(m.nom)} n'a pas encore donné son avis.</p>`)}</article>`; }).join("")}</div>` : ""}
      ${photos.length?`<h2 class="photos-title">Photos <span>${photos.length}</span></h2><div class="art-gallery">${photos.map((p,i)=>`<button type="button" class="ph-btn" data-ph="${i}"><img src="${esc(p.src)}" alt="${esc(p.legende||"Photo "+(i+1))}" loading="lazy">${p.legende?`<span>${esc(p.legende)}</span>`:""}</button>`).join("")}</div>
        <dialog class="lightbox" id="lightbox"><figure><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure>
          <button type="button" class="lb-close" id="lb-close" aria-label="Fermer">✕</button><button type="button" class="lb-nav prev" id="lb-prev" aria-label="Photo précédente">‹</button><button type="button" class="lb-nav next" id="lb-next" aria-label="Photo suivante">›</button></dialog>`:""}`)
    + (others.length ? sec(head("", type==="festival"?"Nos autres festivals":"D'autres jeux testés") + `<div class="grid g3">${others.map(type==="festival"?festCard:gameCard).join("")}</div>`, type==="jeu"?"dark":"sand") : "");
};

/* ---------- Ludothèque (synchronisée avec BoardGameGeek) ---------- */
function bggUser(v){ v = String(v||"").trim(); const m = v.match(/boardgamegeek\.com\/(?:user|collection\/user)\/([^/?#\s]+)/); return m ? decodeURIComponent(m[1]) : v.replace(/^@/,""); }
function chez(j){
  const P = j.proprietaires||[]; if(!P.length) return "";
  return `<div class="chez"><span>Chez</span>${P.map(n=>{ const m = C.membres.find(x=>x.nom===n); return `<b data-c="${esc(m&&m.couleur||"")}">${esc(n)}</b>`; }).join("")}</div>`;
}
function plage(a, b, unite){ if(!a && !b) return ""; if(!b || a===b) return `${a||b}${unite}`; return `${a}–${b}${unite}`; }
/* Reconnaître le même jeu sous deux écritures : « Dune: Imperium » = « Dune Imperium », « SETI: Search for… » = « SETI » */
const norm = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();
function memeNom(a, b){
  const A = norm(a), B = norm(b); if(!A || !B) return false;
  const ca = norm(String(a).split(/[:–—(]/)[0]), cb = norm(String(b).split(/[:–—(]/)[0]);
  return A===B || A===cb || ca===B || (ca.length>3 && ca===cb && (ca===A || cb===B));
}
function testDe(j){ return C.tests.find(t=>(t.bgg && String(t.bgg).trim()===String(j.id)) ) || C.tests.find(t=>memeNom(t.jeu, j.nom)); }
function ludoDe(nom, bgg){ return (bgg && LUDO.find(j=>String(j.id)===String(bgg).trim())) || LUDO.find(j=>memeNom(j.nom, nom)); }
function donDe(nom){ return (Array.isArray(C.partenaires) ? C.partenaires : []).find(p=>p && p.nom && (p.jeux||[]).some(j=>memeNom(j, nom))); }
function donBadge(nom){ const p = donDe(nom); return p ? `<span class="don-badge" title="${esc((p.mention||"Offert par")+" "+p.nom)}">${p.logo?`<img src="${esc(p.logo)}" alt="">`:""}<span>${esc(p.mention||"Offert par")}<b>${esc(p.nom)}</b></span></span>` : ""; }
function testParNom(nom){ return C.tests.find(t=>memeNom(t.jeu, nom)); }
function extListe(j){
  const X = j.extensions||[]; if(!X.length) return "";
  const nomCourt = n => { const base = String(j.nom).split(/[:–—]/)[0].trim(); const m = String(n).match(/^(.+?)\s*[:–—]\s*(.+)$/); return m && norm(m[1]).startsWith(norm(base).slice(0,6)) ? m[2] : n; };
  const li = e => `<li><a href="${esc(e.url_bgg)}" target="_blank" rel="noopener">${esc(nomCourt(e.nom))}</a>${OWNERS.length>1?`<span>chez ${esc((e.proprietaires||[]).join(", "))}</span>`:""}</li>`;
  const vis = X.slice(0,3), reste = X.slice(3);
  return `<div class="ludo-ext"><span class="k">Extension${X.length>1?"s":""} (${X.length})</span><ul>${vis.map(li).join("")}</ul>${reste.length?`<details><summary>et ${reste.length} autre${reste.length>1?"s":""}</summary><ul>${reste.map(li).join("")}</ul></details>`:""}</div>`;
}
function ludoCard(j){
  const t = testDe(j);
  return `<article class="card ludo-card">
    <a class="ludo-img" href="${esc(j.url_bgg)}" target="_blank" rel="noopener" aria-label="Fiche BoardGameGeek de ${esc(j.nom)}">${j.image?`<img src="${esc(j.image)}" alt="Boîte de ${esc(j.nom)}" loading="lazy">`:`<span class="mono">${esc(String(j.nom||"?").slice(0,2))}</span>`}</a>
    <div class="ludo-body">
      <h3>${esc(j.nom)}</h3>${j.annee?`<span class="note">${j.annee}</span>`:""}
      <div class="meta">${j.joueurs_min||j.joueurs_max?`<span class="tag">${meeple()} ${plage(j.joueurs_min,j.joueurs_max,"")}</span>`:""}${j.duree_min||j.duree_max?`<span class="tag">${plage(j.duree_min,j.duree_max," min")}</span>`:""}${j.age?`<span class="tag">${j.age}+</span>`:""}</div>
      ${j.poids?poids(j.poids):""}
      ${chez(j)}
      ${extListe(j)}
      <div class="ludo-links">${t?`<a class="tag score" href="${artUrl("jeu",t)}">Testé par les Experts →</a>`:""}<a class="ludo-bgg" href="${esc(j.url_bgg)}" target="_blank" rel="noopener">BoardGameGeek ↗</a></div>
      ${C.journee.publie && C.journee.inscriptions?`<a class="ludo-journee" href="evenement.html?jeu=${encodeURIComponent(j.nom)}#inscription">${jxJeux().some(g=>memeNom(g.nom,j.nom)||String(g.bgg)===String(j.id))?"Je veux y jouer à la Journée des Experts →":"Le demander pour la Journée des Experts →"}</a>`:""}
    </div></article>`;
}
const OWNERS = (()=>{ const seen = []; C.membres.forEach(m=>{ if(LUDO.some(j=>(j.proprietaires||[]).includes(m.nom))) seen.push(m.nom); }); LUDO.forEach(j=>(j.proprietaires||[]).forEach(n=>{ if(!seen.includes(n)) seen.push(n); })); return seen; })();
R.strategie = () => {
  const G = C.strategies||[];
  const hero = pageHero("Guides stratégiques","Nos guides de stratégie","Ouvertures, valeur des ressources, pièges à éviter : nos conseils et les meilleures analyses de joueurs confirmés, traduites et adaptées, pour progresser sur les jeux qu'on aime.","30%");
  if(!G.length) return hero + sec(empty("Les premiers guides arrivent bientôt."), "dark");
  return hero + sec(`<div class="grid g3 guides-grid">${G.map(g=>`<a class="card guide-card" href="${esc(g.url)}">
      <div class="guide-img">${g.couverture?`<img src="${esc(g.couverture)}" alt="" loading="lazy">`:`<span class="mono">${esc(String(g.nom).slice(0,2))}</span>`}</div>
      <div class="inner"><span class="verdict">Guide stratégique</span><h3>${esc(g.nom)}</h3>
        ${g.poids?poids(g.poids):""}
        ${g.resume?`<p>${esc(g.resume)}</p>`:""}
        ${(g.onglets||[]).length?`<ul class="guide-onglets">${g.onglets.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>`:""}
        <span class="read">Lire le guide →</span></div></a>`).join("")}</div>`, "dark");
};
/* ---------- Fiches imprimables des jeux d'un festival ---------- */
function niveau(p){ p = Number(p); if(!p) return ""; return p < 2 ? "Familial" : p < 2.8 ? "Initié" : p < 4 ? "Expert" : "Très expert"; }
function fichesDe(f){
  const F = C.fiches || {}, ids = ((F.festivals||{})[f.id]) || {};
  return (f.jeux||[]).map(g=>{
    const id = g.bgg || ids[g.nom], info = (F.jeux||{})[id] || {}, l = ludoDe(g.nom, id), t = testDe({id, nom:g.nom});
    const val = (k) => info[k] ?? (l && l[k]) ?? null;
    return {
      nom: g.nom, table: g.table === "permanence" ? "permanence" : "demande",
      image: g.image || info.image || (l && l.image) || (t && t.couverture) || "",
      jmin: val("joueurs_min"), jmax: val("joueurs_max"), dmin: val("duree_min"), dmax: val("duree_max"),
      age: val("age"), poids: val("poids") || (t && t.poids) || null,
      auteurs: (info.auteurs||[]).join(", ") || (t && t.auteurs) || "", annee: val("annee"),
      mecaniques: info.mecaniques || [],
      accroche: g.accroche || (t && t.texte) || "",
      points: String(g.points||"").split("\n").map(x=>x.replace(/^[-•*]\s*/,"").trim()).filter(Boolean),
      test: t || null, note: t ? moyenne(t) : null, guide: t ? t.strategie : null,
      chez: l ? (l.proprietaires||[]) : [],
      qr: t ? new URL(artUrl("jeu", t), location.origin + "/").href : (info.url_bgg || (l && l.url_bgg) || ""),
      qrLabel: t ? "Notre avis complet" : "Fiche BoardGameGeek"
    };
  });
}
function qrSvg(url){
  if(!url || typeof qrcode !== "function") return "";
  try { const q = qrcode(0, "M"); q.addData(url); q.make(); return q.createSvgTag({cellSize:3, margin:0, scalable:true}); } catch(e){ return ""; }
}
function ficheHtml(x, f){
  const meeples = x.poids ? Array.from({length:5}, (_,i)=>`<span class="fm${i < Math.round(x.poids) ? " on" : ""}"></span>`).join("") : "";
  const infos = [
    x.jmin||x.jmax ? `<div class="fi"><span class="fi-ico">👥</span><span class="fi-k">Joueurs</span><b>${plage(x.jmin,x.jmax,"")}</b></div>` : "",
    x.dmin||x.dmax ? `<div class="fi"><span class="fi-ico">⏱</span><span class="fi-k">Durée</span><b>${plage(x.dmin,x.dmax," min")}</b></div>` : "",
    x.age ? `<div class="fi"><span class="fi-ico">🎂</span><span class="fi-k">Âge</span><b>${x.age} ans et +</b></div>` : "",
    x.poids ? `<div class="fi fi-poids"><span class="fi-ico">⚖️</span><span class="fi-k">Difficulté</span><b>${niveau(x.poids)}</b><span class="fm-row">${meeples}<em>${fr(Math.round(x.poids*10)/10)}/5</em></span></div>` : ""
  ].join("");
  return `<article class="fiche">
    <header class="f-top"><span class="f-asso"><img src="images/logo-detoure.webp" alt="">${esc(NOM)}</span><span class="f-table ${x.table}">${x.table==="permanence" ? "Table en permanence" : "Jeu à la demande"}</span></header>
    <div class="f-body">
      <div class="f-boite">${x.image ? `<img src="${esc(x.image)}" alt="Boîte de ${esc(x.nom)}">` : `<span class="f-mono">${esc(String(x.nom).slice(0,2))}</span>`}${(p=>p?`<span class="f-don">${p.logo?`<img src="${esc(p.logo)}" alt="">`:""}<span>${esc(p.mention||"Offert par")}<b>${esc(p.nom)}</b></span></span>`:"")(donDe(x.nom))}</div>
      <div class="f-main">
        <h2>${esc(x.nom)}</h2>
        ${x.auteurs || x.annee ? `<p class="f-auteurs">${esc(x.auteurs)}${x.auteurs && x.annee ? " · " : ""}${x.annee || ""}</p>` : ""}
        <div class="f-infos">${infos}</div>
      </div>
    </div>
    ${x.accroche ? `<section class="f-bloc"><h3>En résumé</h3><p class="f-accroche">${esc(x.accroche)}</p></section>` : ""}
    ${x.points.length ? `<section class="f-bloc"><h3>Comment on joue</h3><ul class="f-points">${x.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></section>` : ""}
    ${x.mecaniques.length ? `<p class="f-meca">${x.mecaniques.map(m=>`<span>${esc(m)}</span>`).join("")}</p>` : ""}
    <footer class="f-bas">
      ${x.test ? `<div class="f-avis"><span class="fi-k">L'avis des Experts</span><b>${esc(VERDICTS[x.test.verdict]||"")}${x.note!=null ? ` · ${fr(Math.round(x.note*10)/10)}/10` : ""}</b></div>` : `<div class="f-avis"><span class="fi-k">Envie d'y jouer ?</span><b>Demandez aux Experts&nbsp;!</b></div>`}
      <div class="f-qrs">${x.qr ? `<div class="f-qr">${qrSvg(x.qr)}<span>${esc(x.qrLabel)}</span></div>` : ""}<div class="f-qr f-qr-livre">${qrSvg(location.origin + "/livre-dor.html")}<span><b>Vous avez aimé ?</b> Laissez-nous un mot dans notre livre d'or</span></div></div>
    </footer>
  </article>`;
}
R.fiches = () => {
  const fs = (C.festivals||[]).filter(f=>(f.jeux||[]).length);
  const q = new URLSearchParams(location.search).get("f");
  const f = fs.find(x=>x.id===q) || aVenir().find(x=>(x.jeux||[]).length) || fs[0];
  if(!f) return pageHero("Festivals","Fiches des jeux à imprimer","Ajoutez d'abord les jeux que vous apportez dans la fiche du festival (Pages CMS).","30%");
  const X = fichesDe(f);
  window.__FICHES = {f, X};
  return `<div class="fiches-outils"><div class="wrap">
      <div class="fo-titre"><span class="hand">Fiches à imprimer</span><h1>${esc(f.nom)}</h1><p>${X.length} jeux, une fiche par feuille A4. Décochez ceux que vous ne voulez pas imprimer.</p></div>
      <div class="fo-actions">
        ${fs.length>1 ? `<label>Festival <select id="fo-fest">${fs.map(x=>`<option value="${esc(x.id)}"${x.id===f.id?" selected":""}>${esc(x.nom)}</option>`).join("")}</select></label>` : ""}
        <button type="button" class="btn" id="fo-print">🖨 Imprimer</button>
        <a class="back" href="${artUrl("festival", f)}">← Retour au festival</a>
      </div>
      <ul class="fo-liste">${X.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}" checked> ${esc(x.nom)}</label></li>`).join("")}</ul>
    </div></div>
    <div class="fiches-feuilles" id="fiches-feuilles"></div>`;
};
function fichesInit(){
  const D = window.__FICHES; if(!D) return;
  const zone = document.getElementById("fiches-feuilles");
  const rendre = () => {
    const sel = [...document.querySelectorAll(".fo-liste input")].filter(c=>c.checked).map(c=>D.X[c.dataset.i]);
    zone.innerHTML = sel.length ? sel.map(x=>`<section class="feuille">${ficheHtml(x, D.f)}</section>`).join("") : `<p class="empty">Aucun jeu sélectionné.</p>`;
  };
  document.querySelectorAll(".fo-liste input").forEach(c=>c.addEventListener("change", rendre));
  const fe = document.getElementById("fo-fest"); if(fe) fe.addEventListener("change", ()=>{ location.search = "?f=" + encodeURIComponent(fe.value); });
  document.getElementById("fo-print").addEventListener("click", ()=>window.print());
  rendre();
}
R.ludotheque = () => {
  const B = C.bgg||{}, maj = (C.ludotheque||{}).maj;
  const hero = pageHero("Notre ludothèque","Les jeux de la ludothèque", B.intro||"", "60%");
  if(!LUDO.length) return hero + sec(empty("La ludothèque arrive bientôt : elle sera mise à jour automatiquement à partir de notre collection BoardGameGeek."));
  const opt = (v,l)=>`<option value="${v}">${l}</option>`;
  const parMembre = OWNERS.map(n=>`<span><b>${LUDO.filter(j=>(j.proprietaires||[]).includes(n)).length}</b> chez ${esc(n)}</span>`).join("");
  return hero + sec(`<div class="ludo-total"><div class="lt-main"><b>${LUDO.length}</b><span>jeux différents${NB_EXT?`<br><i>et ${NB_EXT} extension${NB_EXT>1?"s":""}</i>`:""}</span></div>${OWNERS.length>1?`<div class="lt-detail">${parMembre}<em>Un jeu possédé par plusieurs membres n'est compté qu'une fois.</em></div>`:""}</div>
    <form class="ludo-filters" id="ludo-filters" role="search" onsubmit="return false">
      <label for="lf-q">Rechercher<input id="lf-q" type="search" placeholder="Nom du jeu" autocomplete="off"></label>
      <label for="lf-j">Joueurs<select id="lf-j">${opt("","Tous")}${[1,2,3,4,5,6].map(n=>opt(n, n===6?"6 et +":n)).join("")}</select></label>
      <label for="lf-d">Durée<select id="lf-d">${opt("","Toutes")}${opt("60","1 h ou moins")}${opt("120","2 h ou moins")}${opt("180","3 h ou moins")}${opt("999","Plus de 3 h")}</select></label>
      <label for="lf-p">Poids<select id="lf-p">${opt("","Tous")}${opt("0-3","Moins de 3")}${opt("3-4","3 à 4")}${opt("4-6","4 et plus")}</select></label>
      ${OWNERS.length>1?`<label for="lf-c">Chez<select id="lf-c">${opt("","Tout le monde")}${OWNERS.map(n=>opt(esc(n),esc(n))).join("")}</select></label>`:""}
      ${NB_EXT?`<label for="lf-e">Extensions<select id="lf-e">${opt("","Tous les jeux")}${opt("1","Avec extensions")}</select></label>`:""}
      <label for="lf-t">Trier par<select id="lf-t">${opt("nom","Nom")}${opt("poids","Plus lourds d'abord")}${opt("duree","Plus courts d'abord")}${opt("annee","Plus récents d'abord")}</select></label>
    </form>
    <p class="note ludo-count" id="ludo-count" aria-live="polite"></p>
    <nav class="ludo-az" id="ludo-az" aria-label="Aller à la lettre"></nav>
    <div class="grid ludo-grid" id="ludo-grid"></div>
    ${EXT_SEULES.length?`<details class="ludo-orphelines"><summary>Extensions sans le jeu de base (${EXT_SEULES.length})</summary><ul>${EXT_SEULES.map(e=>`<li><a href="${esc(e.url_bgg)}" target="_blank" rel="noopener">${esc(e.nom)}</a>${OWNERS.length>1?` <span>chez ${esc((e.proprietaires||[]).join(", "))}</span>`:""}</li>`).join("")}</ul></details>`:""}
    <div class="bgg-credit">
      <p class="note">Données et images : <a href="https://boardgamegeek.com" target="_blank" rel="noopener">BoardGameGeek</a>, d'après les collections de nos membres.${maj?` Liste mise à jour automatiquement, dernière modification le ${esc(new Date(maj+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}))}.`:""}</p>
      <a class="bgg-logo" href="https://boardgamegeek.com" target="_blank" rel="noopener"><img src="images/powered-by-bgg.png" alt="Powered by BGG" width="220" height="64"></a>
    </div>`);
};
function ludoFiltre(){
  const g = document.getElementById("ludo-grid"); if(!g) return;
  const v = id => document.getElementById(id).value;
  const ch = document.getElementById("lf-c") ? v("lf-c") : "", ex = document.getElementById("lf-e") ? v("lf-e") : "";
  const q = v("lf-q").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""), nj = Number(v("lf-j")), d = v("lf-d"), p = v("lf-p"), tri = v("lf-t");
  let L = LUDO.filter(j=>{
    if(ch && !(j.proprietaires||[]).includes(ch)) return false;
    if(q && ![j.nom].concat((j.extensions||[]).map(e=>e.nom)).some(n=>String(n).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").includes(q))) return false;
    if(ex && !(j.extensions||[]).length) return false;
    if(nj){ const mn = j.joueurs_min||1, mx = j.joueurs_max||mn; if(nj===6 ? mx<6 : (nj<mn || nj>mx)) return false; }
    if(d){ const dm = j.duree_max||j.duree_min||0; if(d==="999" ? dm<=180 : (!dm || dm>Number(d))) return false; }
    if(p){ const [a,b] = p.split("-").map(Number); if(!j.poids || j.poids<a || j.poids>=b) return false; }
    return true;
  });
  const cmp = {nom:(a,b)=>String(a.nom).localeCompare(String(b.nom),"fr"), poids:(a,b)=>(b.poids||0)-(a.poids||0), duree:(a,b)=>(a.duree_max||999)-(b.duree_max||999), annee:(a,b)=>(b.annee||0)-(a.annee||0)}[tri];
  L = L.slice().sort(cmp);
  const az = document.getElementById("ludo-az");
  if(tri==="nom" && L.length>12){
    const lettre = j => { const c = norm(j.nom).charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
    let html = "", cur = null; const vues = [];
    L.forEach(j=>{ const l = lettre(j); if(l!==cur){ cur = l; vues.push(l); html += `<h3 class="ludo-lettre" id="lettre-${l==="#"?"0":l}">${l}</h3>`; } html += ludoCard(j); });
    g.innerHTML = html;
    az.innerHTML = vues.map(l=>`<a href="#lettre-${l==="#"?"0":l}">${l}</a>`).join("");
    az.hidden = false;
  } else {
    g.innerHTML = L.length ? L.map(ludoCard).join("") : `<div class="empty">Aucun jeu ne correspond à ces critères.</div>`;
    az.hidden = true;
  }
  document.getElementById("ludo-count").textContent = L.length===LUDO.length ? `${LUDO.length} jeux` : `${L.length} jeu${L.length>1?"x":""} sur ${LUDO.length}`;
}

const main = document.getElementById("main");
if(!main.hasAttribute("data-ssr")) main.innerHTML = (R[PAGE] || R.accueil)();
if(document.getElementById("ludo-filters")){ ludoFiltre(); document.getElementById("ludo-filters").addEventListener("input", ludoFiltre); }
if(document.getElementById("fiches-feuilles")) fichesInit();
if(document.getElementById("jeux-filters")){ jeuxFiltre(); document.getElementById("jeux-filters").addEventListener("input", jeuxFiltre); }

/* Pages d'article fabriquées par GitHub : on ajoute les autres articles en bas */
const oth = document.getElementById("others");
if(oth){
  const isF = oth.dataset.kind==="festival", list = isF ? C.festivals : C.tests;
  const others = list.filter(it=>idOf(it)!==oth.dataset.slug).slice(0,3);
  if(others.length) oth.outerHTML = sec(head("", isF?"Nos autres festivals":"D'autres jeux testés") + `<div class="grid g3">${others.map(isF?festCard:gameCard).join("")}</div>`, isF?"sand":"dark");
  else oth.remove();
}

/* Page d'un festival : jeux apportés, festival passé, ajout à l'agenda */
const HIER = (()=>{ const d = new Date(); d.setDate(d.getDate()-1); return d.toISOString().slice(0,10); })();
const av = document.querySelector(".a-venir");
const passe = av && av.dataset.fin && av.dataset.fin < AUJ;
if(passe){ const inv = av.querySelector(".resa-inviter"); if(inv) av.before(inv); av.remove(); document.querySelectorAll(".fiches-cta").forEach(e=>e.remove()); document.querySelectorAll(".tj-resa,.tj-libre").forEach(e=>e.remove()); const h = document.querySelector("#nos-jeux .photos-title"); if(h) h.textContent = "Les jeux qu'on avait apportés"; document.querySelectorAll(".tj-titre span").forEach(e=>e.remove()); }
document.querySelectorAll(".tj[data-nom]").forEach(el=>{
  const nom = el.dataset.nom, F = C.fiches || {};
  const g = (C.festivals||[]).flatMap(f=>f.jeux||[]).find(x=>memeNom(x.nom, nom)) || {};
  const fid = (g.bgg && String(g.bgg).trim()) || Object.values(F.festivals||{}).map(x=>{ const k = Object.keys(x).find(k=>memeNom(k, nom)); return k && x[k]; }).find(Boolean), fi = fid && (F.jeux||{})[fid];
  const l = ludoDe(nom, fid) || (fi ? {joueurs_min:fi.joueurs_min, joueurs_max:fi.joueurs_max, duree_min:fi.duree_min, duree_max:fi.duree_max, image:fi.image} : null), t = testParNom(nom), box = el.querySelector(".tj-img");
  const img = g.image || (l && l.image) || (fi && fi.image) || (t && t.couverture);
  if(img && !box.querySelector("img")) box.innerHTML = `<img src="${esc(img)}" alt="Boîte de ${esc(nom)}" loading="lazy">`;
  if(!box.querySelector(".don-badge")) box.insertAdjacentHTML("beforeend", donBadge(nom));
  const info = [];
  if(l){ const j = plage(l.joueurs_min,l.joueurs_max,""), d = plage(l.duree_min,l.duree_max," min"); if(j) info.push(`<span class="tag">${meeple()} ${j}</span>`); if(d) info.push(`<span class="tag">${d}</span>`); }
  else if(t){ if(t.joueurs) info.push(`<span class="tag">${meeple()} ${esc(t.joueurs)}</span>`); if(t.duree) info.push(`<span class="tag">${esc(t.duree)}</span>`); }
  if(t) info.push(`<a class="tag score" href="${artUrl("jeu",t)}">Notre avis →</a>`);
  el.querySelector(".tj-info").innerHTML = info.join("");
});
const ag = document.getElementById("agenda");
if(ag){
  const D = ag.dataset, compact = d => d.replace(/-/g,""), lendemain = d => { const x = new Date(d+"T12:00:00"); x.setDate(x.getDate()+1); return x.toISOString().slice(0,10); };
  const fin = D.fin || D.debut, details = `Table de jeux experts animée par ${NOM}. ${D.url}`;
  document.getElementById("ag-google").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({action:"TEMPLATE", text:D.titre, dates:compact(D.debut)+"/"+compact(lendemain(fin)), location:D.lieu||"", details}).toString();
  document.getElementById("ag-ics").addEventListener("click", ()=>{
    const e = s => String(s||"").replace(/\\/g,"\\\\").replace(/([,;])/g,"\\$1").replace(/\n/g,"\\n");
    const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Les Experts en Perigord//Festivals//FR","CALSCALE:GREGORIAN","BEGIN:VEVENT",
      `UID:${D.slug}@jeu-experts-perigord.fr`, "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,""),
      "DTSTART;VALUE=DATE:"+compact(D.debut), "DTEND;VALUE=DATE:"+compact(lendemain(fin)),
      "SUMMARY:"+e(D.titre), "LOCATION:"+e(D.lieu), "URL:"+D.url, "DESCRIPTION:"+e(details), "END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"})); a.download = (D.slug||"festival")+".ics";
    document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
}

/* Guides de stratégie en onglets */
document.querySelectorAll(".strat-tabs").forEach(tl=>{
  const tabs = [...tl.querySelectorAll("[role=tab]")], sec = tl.closest(".strategie");
  sec.classList.add("tabs-on");
  const show = (t, focus) => { tabs.forEach(x=>{ const on = x===t; x.setAttribute("aria-selected", on); x.tabIndex = on?0:-1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); if(focus) t.focus(); };
  tabs.forEach((t,i)=>{ t.addEventListener("click", ()=>show(t)); t.addEventListener("keydown", e=>{ const d = e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0; if(d){ e.preventDefault(); show(tabs[(i+d+tabs.length)%tabs.length], true); } }); });
  const h = location.hash.match(/^#guide-(\d+)$/); show(h && tabs[h[1]-1] ? tabs[h[1]-1] : tabs[0]);
});

/* Retour sur un festival : messages du livre d'or laissés par des joueurs du festival */
const rl = document.getElementById("retour-livre");
if(rl && oth){
  const f = C.festivals.find(x=>x.id===oth.dataset.slug);
  const M = f ? C.temoignages.filter(t=>t.texte && t.contexte && (memeNom(t.contexte, f.nom) || norm(t.contexte).includes(norm(f.nom)))) : [];
  rl.innerHTML = M.length ? `<h3 class="retour-sous">Ils y étaient</h3><div class="grid livre-grid">${M.map(temoinCarte).join("")}</div>` : "";
  if(f) rl.insertAdjacentHTML("beforeend", `<p class="livre-cta"><a class="btn ghost" href="livre-dor.html">Vous y étiez ? Laissez-nous un mot →</a></p>`);
}

/* Page d'un jeu testé : où le trouver dans la ludothèque, sur quel festival on l'apporte */
if(oth && oth.dataset.kind==="jeu"){
  const t = C.tests.find(x=>idOf(x)===oth.dataset.slug), fiche = document.querySelector(".article-fiche");
  if(t && fiche){
    const l = ludoDe(t.jeu, t.bgg), fests = aVenir().filter(f=>(f.jeux||[]).some(j=>memeNom(j.nom, t.jeu)));
    let h = "";
    if(l && (l.proprietaires||[]).length) h += `<div class="fiche-plus"><span class="k">Dans notre ludothèque</span>${chez(l)}</div>`;
    if(fests.length) h += `<div class="fiche-plus"><span class="k">On l'apporte à</span>${fests.map(f=>`<a class="tag" href="${artUrl("festival",f)}#nos-jeux">${esc(f.nom)}${f.date?` · ${esc(f.date)}`:""} →</a>`).join("")}</div>`;
    if(h) fiche.querySelector(".btn").insertAdjacentHTML("beforebegin", h);
  }
}

/* Livre d'or : envoi par Formspree, ou par e-mail tant que Formspree n'est pas configuré */
const lf = document.getElementById("livre-form");
if(lf){
  lf.addEventListener("submit", async e=>{
    e.preventDefault();
    const st = document.getElementById("l-status"), btn = document.getElementById("l-btn");
    const nom = lf.elements.prenom.value.trim(), ou = lf.elements.contexte.value, msg = lf.elements.message.value.trim();
    const sujet = "Livre d'or : un message de " + nom;
    if(!C.contact.formspree){
      const corps = `${msg}\n\n— ${nom}${ou?" ("+ou+")":""}\n\nJ'accepte que mon prénom et mon message soient publiés sur le site.`;
      location.href = `mailto:${C.contact.email||"meeple@jeu-experts-perigord.fr"}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
      st.className = "status ok"; st.textContent = "Votre messagerie s'ouvre : il ne reste qu'à envoyer. Merci !";
      return;
    }
    btn.disabled = true; st.className = "status"; st.textContent = "Envoi…";
    const data = new FormData(lf); data.set("_subject", sujet); data.set("objet", "Livre d'or");
    try{
      const r = await fetch(C.contact.formspree, {method:"POST", headers:{"Accept":"application/json"}, body:data});
      if(!r.ok) throw new Error(r.status);
      lf.reset(); st.className = "status ok"; st.textContent = "Merci ! Votre message apparaîtra ici dès que les Experts l'auront relu.";
    }catch(_){ st.className = "status err"; st.textContent = "L'envoi a échoué. Réessayez dans un moment."; }
    btn.disabled = false;
  });
}

/* Formulaire de contact (Formspree) */
const form = document.getElementById("contact-form");
if(form){
  const o = new URLSearchParams(location.search).get("objet");
  if(o && form.querySelector(`option[value="${o}"]`)) form.elements.objet.value = o;
  form.addEventListener("submit", async e=>{
    e.preventDefault();
    const st = document.getElementById("c-status"), btn = document.getElementById("c-btn");
    btn.disabled = true; st.className="status"; st.textContent="Envoi…";
    const data = new FormData(form); data.set("objet", form.elements.objet.selectedOptions[0].textContent); data.set("_subject", "Site des Experts : " + data.get("objet"));
    try{
      const r = await fetch(C.contact.formspree, {method:"POST", headers:{"Accept":"application/json"}, body:data});
      if(!r.ok) throw new Error(r.status);
      form.reset(); st.className="status ok"; st.textContent="Message envoyé. Nous vous répondrons par e-mail.";
    }catch(_){ st.className="status err"; st.textContent = C.contact.email ? "L'envoi a échoué. Écrivez-nous à "+C.contact.email+"." : "L'envoi a échoué. Réessayez dans un moment."; }
    btn.disabled = false;
  });
}

/* Journée des Experts : formulaire d'inscription */
const jxf = document.getElementById("jx-form");
const jxTout = document.getElementById("jx-tout");
if(jxTout) jxTout.addEventListener("click", ()=>{ const g = document.getElementById("jx-grille"), ouvert = g.classList.toggle("replie") === false;
  jxTout.setAttribute("aria-expanded", ouvert); jxTout.textContent = ouvert ? "Réduire la liste ↑" : `Voir les ${g.children.length} jeux ↓`;
  if(!ouvert) g.scrollIntoView({behavior:"smooth", block:"start"}); });
if(jxf && C.journee.script) fetch(C.journee.script).then(r=>r.json()).then(jxMaj).catch(()=>{});
if(jxf){
  const pre = new URLSearchParams(location.search).get("jeu");
  const coche = nom => { const c = [...jxf.querySelectorAll('input[name="jeux"]')].find(i=>memeNom(i.value, nom)); if(c){ c.checked = true; return true; } return false; };
  /* plusieurs jeux de la ludothèque, sous forme d'étiquettes */
  const champ = document.getElementById("jx-autre"), puces = document.getElementById("jx-puces"), cache = document.getElementById("jx-autres-val"), autres = [];
  const dessine = () => { cache.value = autres.join(", "); puces.innerHTML = autres.map((n,i)=>`<li>${esc(n)}<button type="button" data-i="${i}" aria-label="Retirer ${esc(n)}">×</button></li>`).join(""); };
  const ajoute = nom => { nom = String(nom||"").trim(); if(!nom) return; if(coche(nom)) return; const l = LUDO.find(j=>memeNom(j.nom, nom)); nom = l ? l.nom : nom; if(!autres.some(a=>memeNom(a, nom))) autres.push(nom); champ.value = ""; dessine(); };
  document.getElementById("jx-plus").addEventListener("click", ()=>{ ajoute(champ.value); champ.focus(); });
  champ.addEventListener("keydown", e=>{ if(e.key === "Enter"){ e.preventDefault(); ajoute(champ.value); } });
  champ.addEventListener("input", e=>{ if(!e.inputType || e.inputType === "insertReplacementText"){ if(LUDO.some(j=>j.nom === champ.value)) ajoute(champ.value); } });
  puces.addEventListener("click", e=>{ const b = e.target.closest("button[data-i]"); if(b){ autres.splice(Number(b.dataset.i),1); dessine(); } });
  if(pre && !coche(pre)){ ajoute(pre); const o = document.getElementById("jx-options"); if(o) o.open = true; }
  document.addEventListener("click", e=>{ const a = e.target.closest(".jx-go"); if(!a) return; e.preventDefault(); coche(a.dataset.jeu); document.getElementById("inscription").scrollIntoView({behavior:"smooth"}); });
  const repas = jxf.querySelector(".jx-repas");
  jxf.querySelectorAll('input[name="restauration"]').forEach(r=>r.addEventListener("change", ()=>{ repas.hidden = jxf.elements.restauration.value !== "Oui"; }));
  jxf.addEventListener("submit", async e=>{
    e.preventDefault();
    const st = document.getElementById("jx-status"), btn = document.getElementById("jx-btn");
    if(champ.value.trim()) ajoute(champ.value);
    const jeux = [...jxf.querySelectorAll('input[name="jeux"]:checked')].map(i=>i.value);
    if(!jeux.length && !jxf.elements.autre_jeu.value.trim() && !jxf.elements.jeu_apporte.value.trim()){ st.className="status err"; st.textContent="Choisissez au moins un jeu (ou indiquez celui que vous apportez)."; return; }
    const d = new FormData(jxf), nb = d.get("personnes"), resto = d.get("restauration");
    d.delete("jeux"); d.set("jeux", jeux.join(", ") || "—");
    if(!String(d.get("jeu_apporte")||"").trim()) d.delete("joueurs_apporte");
    if(resto !== "Oui"){ d.delete("repas_midi"); d.delete("repas_soir"); d.delete("regime"); }
    d.set("_subject", `Journée des Experts : ${d.get("nom")} (${nb} pers.)` + (resto==="Oui" ? ` · repas midi ${d.get("repas_midi")}, soir ${d.get("repas_soir")}` : " · sans repas"));
    btn.disabled = true; st.className="status"; st.textContent="Envoi…";
    try{
      const SCRIPT = C.journee.script;
      if(SCRIPT){
        const r = await fetch(SCRIPT, {method:"POST", body:new URLSearchParams([...d.entries()].map(([k,v])=>[k,String(v)]))});
        const j = await r.json().catch(()=>({}));
        if(!r.ok || j.ok === false) throw new Error(j.erreur || r.status);
        fetch(SCRIPT).then(x=>x.json()).then(jxMaj).catch(()=>{});
      } else {
        const r = await fetch(C.contact.formspree, {method:"POST", headers:{"Accept":"application/json"}, body:d});
        if(!r.ok) throw new Error(r.status);
      }
      jxf.reset(); repas.hidden = true; autres.length = 0; dessine(); st.className="status ok"; st.textContent="Inscription envoyée, merci ! Nous vous confirmons votre place par e-mail.";
    }catch(_){ st.className="status err"; st.textContent = C.contact.email ? "L'envoi a échoué. Écrivez-nous à "+C.contact.email+"." : "L'envoi a échoué. Réessayez dans un moment."; }
    btn.disabled = false;
  });
}

/* Galerie photo d'un article : agrandissement */
const lbx = document.getElementById("lightbox");
if(lbx){
  const P = [...document.querySelectorAll(".ph-btn")].map(b=>({src:b.querySelector("img").getAttribute("src"), legende:b.dataset.leg||""}));
  let cur = 0;
  const show = i => { cur = (i+P.length)%P.length; document.getElementById("lb-img").src = P[cur].src; document.getElementById("lb-img").alt = P[cur].legende||""; document.getElementById("lb-cap").textContent = (P[cur].legende?P[cur].legende+" · ":"")+(cur+1)+" / "+P.length; };
  document.querySelectorAll(".ph-btn").forEach((b,i)=>b.addEventListener("click",()=>{ show(i); lbx.showModal(); }));
  document.getElementById("lb-close").addEventListener("click",()=>lbx.close());
  document.getElementById("lb-prev").addEventListener("click",()=>show(cur-1));
  document.getElementById("lb-next").addEventListener("click",()=>show(cur+1));
  lbx.addEventListener("click",e=>{ if(e.target===lbx) lbx.close(); });
  lbx.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft") show(cur-1); if(e.key==="ArrowRight") show(cur+1); });
  if(P.length<2){ document.getElementById("lb-prev").hidden = true; document.getElementById("lb-next").hidden = true; }
}
})();

/* Préchargement des pages : la page suivante est chargée dès que la souris survole un lien (ou au toucher sur mobile). */
(function(){
  try {
    if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
      const s = document.createElement("script"); s.type = "speculationrules";
      s.textContent = JSON.stringify({prefetch:[{where:{and:[{href_matches:"/*"},{not:{href_matches:"/*.ics"}},{not:{selector_matches:"[download],[target=_blank]"}}]},eagerness:"moderate"}]});
      document.head.appendChild(s); return;
    }
  } catch(e){}
  const vu = new Set();
  const pre = e => {
    const a = e.target.closest && e.target.closest("a[href]"); if(!a) return;
    let u; try { u = new URL(a.href, location.href); } catch(_) { return; }
    if(u.origin !== location.origin || u.pathname === location.pathname || /\.(ics|pdf|jpe?g|png|webp)$/i.test(u.pathname) || vu.has(u.pathname)) return;
    vu.add(u.pathname); const l = document.createElement("link"); l.rel = "prefetch"; l.href = u.pathname + u.search; document.head.appendChild(l);
  };
  document.addEventListener("mouseover", pre, {passive:true});
  document.addEventListener("touchstart", pre, {passive:true});
})();
