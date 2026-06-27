/* Beslishulp — welke route past bij jouw situatie?
   Volledig client-side; de inhoud volgt het boek "Zonder Advocaat". */
(function(){
  const OUTCOMES = [
    { opt:"De overheid — gemeente, UWV, Belastingdienst, een vergunning",
      route:"Bestuursrecht · zonder advocaat",
      title:"Maak bezwaar, daarna beroep",
      desc:"Bijna elk besluit van de overheid kun je aanvechten met een bezwaarschrift — gratis, en zonder advocaat. Lukt dat niet, dan ga je in beroep bij de bestuursrechter.",
      termijn:"6 weken na het besluit", hoofdstuk:"Deel III · H3–H6" },
    { opt:"Mijn werkgever, verhuurder of een onbetaalde rekening",
      route:"Kantonrechter · zonder advocaat",
      title:"Naar de kantonrechter",
      desc:"Geschillen tot € 25.000 en alle arbeids- en huurzaken behandelt de kantonrechter — informeel en zonder advocaatplicht. Je schrijft zelf je dagvaarding of verweer.",
      termijn:"varieert — let op verval- en verjaringstermijnen", hoofdstuk:"Deel IV · H7–H9" },
    { opt:"Een professional — arts, advocaat, jeugdzorg, notaris",
      route:"Tuchtrecht · drukmiddel",
      title:"Dien een tuchtklacht in",
      desc:"Professionals vallen onder een tuchtcollege. Een klacht kost weinig, kan zonder advocaat, en raakt de persoon — een effectief drukmiddel naast of in plaats van een civiele zaak.",
      termijn:"meestal jaren (bv. BIG: 10 jaar)", hoofdstuk:"Deel V · H13" },
    { opt:"Mijn persoonsgegevens — een dossier, inzage, een datalek",
      route:"AVG / UAVG · jouw recht",
      title:"Eis inzage en correctie",
      desc:"Je hebt recht op inzage, correctie en verwijdering van je gegevens. Reageert een organisatie niet, dan kun je een dwangsom eisen en klagen bij de Autoriteit Persoonsgegevens.",
      termijn:"antwoord binnen 1 maand", hoofdstuk:"Deel V · H12" },
    { opt:"Een strafbaar feit — vals beschuldigd, smaad, laster",
      route:"Strafrecht · als burger",
      title:"Doe aangifte, desnoods beklag",
      desc:"Je kunt aangifte doen en, als het OM niet vervolgt, via artikel 12 Sv beklag indienen bij het gerechtshof. Smaad en laster zijn klachtdelicten met een korte termijn.",
      termijn:"aangifte smaad/laster: binnen 3 maanden", hoofdstuk:"Deel V · H14" },
    { opt:"Mijn buren, de VvE, een erfenis of de WOZ-waarde",
      route:"Wonen, geld & familie",
      title:"De juiste loketten per geschil",
      desc:"Van een te hoge WOZ-aanslag (bezwaar) tot een onwillige VvE (kantonrechter) of een nalatenschap — voor elk hiervan bestaat een laagdrempelige route zonder advocaat.",
      termijn:"WOZ & VvE-besluit: 6 weken / 1 maand", hoofdstuk:"Deel III–IV · H5, H10, H11" },
    { opt:"Ik weet het niet — het voelt vooral oneerlijk",
      route:"Eerste principes",
      title:"Heb je eigenlijk een zaak?",
      desc:"Begin bij de kernvraag: is er een concrete regel of afspraak geschonden die je kunt aanwijzen én bewijzen? Zo niet, dan bespaar je jezelf tijd en geld. Zo wél, dan weet je waar te beginnen.",
      termijn:"hoe eerder, hoe beter", hoofdstuk:"Deel I · H1" }
  ];

  const panel = document.getElementById('beslishulp');
  if(!panel) return;

  function renderQuestion(){
    panel.innerHTML =
      '<div class="q">Tegen wie of waarover gaat het?</div><div class="opts">' +
      OUTCOMES.map((o,i)=>`<button class="opt" data-i="${i}">${o.opt}</button>`).join('') +
      '</div>';
    panel.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>renderOutcome(+b.dataset.i)));
  }
  function renderOutcome(i){
    const o = OUTCOMES[i];
    panel.innerHTML =
      `<div class="out" style="display:block">
        <div class="route">${o.route}</div>
        <h3>${o.title}</h3>
        <p>${o.desc}</p>
        <div class="meta">
          <div><div class="k">Termijn</div><div class="v acc">${o.termijn}</div></div>
          <div><div class="k">In het boek</div><div class="v">${o.hoofdstuk}</div></div>
        </div>
        <a class="btn ox" href="#kopen">Lees de hele aanpak in het boek</a>
        <button class="restart" type="button">‹ Andere situatie</button>
      </div>`;
    panel.querySelector('.restart').addEventListener('click',renderQuestion);
  }
  renderQuestion();
})();
