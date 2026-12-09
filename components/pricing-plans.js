// Pricing plans component for /prijzen (saved mockup, not loaded anywhere).
// Built on 2026-12-09 and shown on staging only, then set aside at the user's request.
// To use it again: paste this function into site.bundle.min.js and call
// initPricingMockup(scope) at the start of initPage(). It replaces the
// .pricing_wrapper container, reuses the gold card's button and moves the email form.
// Prices are placeholders (€XX). Depends on the bundle helpers qsa() and refreshScrollHard().

  function initPricingMockup(scope) {
    const onStaging = /\.webflow\.io$/.test(location.hostname) || new URLSearchParams(location.search).get("pricing") === "new";
    if (!onStaging || !/^\/prijzen\/?$/.test(location.pathname)) return;
    const root = scope.querySelector ? scope : document;
    const oldWrap = root.querySelector(".pricing_wrapper");
    const oldContainer = oldWrap?.closest(".container");
    if (!oldContainer || root.querySelector(".pm")) return;

    if (!document.getElementById("pm-style")) {
      const style = document.createElement("style");
      style.id = "pm-style";
      style.textContent = `
.pm{padding:1rem 0 2rem}
.pm-toolbar{display:flex;flex-direction:column;align-items:center;gap:1rem;margin-bottom:2.5rem;text-align:center}
.pm-from{font-size:var(--_type-sizes---body-regular);opacity:.7}
.pm-tabs{display:inline-flex;gap:.25rem;padding:.25rem;background:#f8f6f499;border-radius:999vw}
.pm-tab{all:unset;cursor:pointer;padding:.85rem 1.25rem;border-radius:999vw;font-family:inherit;font-size:1rem;transition:background-color .25s,color .25s}
.pm-tab:hover{background:var(--light--100)}
.pm-tab[aria-selected="true"]{background:var(--dark--900);color:var(--light--100)}
.pm-tab:focus-visible{outline:1px solid #97723B;outline-offset:2px}
.pm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:stretch;max-width:72rem;margin:0 auto}
.pm-grid[hidden]{display:none}
.pm-card{position:relative;display:flex;flex-direction:column;gap:1.25rem;padding:2rem 1.75rem;background:var(--sand--100);color:var(--dark--1000)}
.pm-card.is--featured{background:var(--gold--500);color:var(--light--100)}
.pm-card.is--featured::after{--size:1em;--gap:.5em;content:'';position:absolute;inset:calc(var(--gap)*-1);border:1px solid #97723B;pointer-events:none;mask:conic-gradient(at var(--size) var(--size),#0000 75%,#000 0) 0 0/calc(100% - var(--size)) calc(100% - var(--size))}
.pm-badge{align-self:flex-start;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;padding:.35rem .6rem;background:var(--light--100);color:var(--dark--1000);margin-bottom:-.25rem}
.pm-badge.is--empty{visibility:hidden}
.pm-name{margin:0}
.pm-tagline{margin:0;opacity:.8;min-height:3em}
.pm-price{display:flex;align-items:baseline;gap:.5rem;flex-wrap:wrap}
.pm-price .h3_card{margin:0}
.pm-card.is--featured .h3_card,.pm-card.is--featured .low_op_text{color:inherit}
.pm-card.is--featured .low_op_text{opacity:.8}
.pm-month{font-size:var(--_type-sizes---body-regular);opacity:.75;margin-top:-.75rem}
.pm-card ul{margin:0;padding-left:1.1rem;display:grid;gap:.4rem}
.pm-card .button_wrapper{margin-top:auto}
.pm-note{max-width:72rem;margin:1.5rem auto 0;text-align:center;opacity:.75}
.pm-included{max-width:72rem;margin:4rem auto 0;display:grid;grid-template-columns:1fr 2fr;gap:2rem;align-items:start;border-top:1px solid #0000001a;padding-top:2.5rem}
.pm-included-list{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem 1.5rem;margin:0;padding:0;list-style:none}
.pm-included-list li{display:flex;gap:.6rem;align-items:flex-start}
.pm-included-list li::before{content:'';flex:none;width:.55rem;height:.55rem;margin-top:.45em;border-radius:50%;background:#97723B}
.pm-bottom{max-width:72rem;margin:3rem auto 0;display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
.pm-panel{padding:1.75rem;background:var(--sand--100);display:flex;flex-direction:column;gap:.75rem}
.pm-stars{color:#97723B;letter-spacing:.15em;font-size:1.25rem}
.pm-panel .opt-in-form-wrapper{margin-top:.25rem}
@media (max-width:991px){.pm-badge.is--empty{display:none}.pm-grid{grid-template-columns:1fr;max-width:32rem}.pm-included{grid-template-columns:1fr}.pm-included-list{grid-template-columns:1fr 1fr}.pm-bottom{grid-template-columns:1fr;max-width:32rem}.pm-grid .is--featured{order:-1}}
@media (max-width:479px){.pm-included-list{grid-template-columns:1fr}.pm-tab{padding:.75rem 1rem}}
`;
      document.head.appendChild(style);
    }

    const plans = {
      pt: [
        { name: "1x per week", tagline: "Een vast moment per week om sterker te worden.", price: "€XX", month: "± €XXX per maand", perks: ["1-op-1 personal training", "Voedings- en leefstijladvies", "Elke 6 weken meten"] },
        { name: "2x per week", tagline: "De snelste route naar zichtbare resultaten.", price: "€XX", month: "± €XXX per maand", perks: ["Alles van 1x per week", "Meer progressie, sneller ritme", "Plan aangepast op je metingen"], featured: true },
        { name: "3x per week", tagline: "Voor wie all-in gaat. Laagste prijs per sessie.", price: "€XX", month: "± €XXX per maand", perks: ["Alles van 2x per week", "Intensief traject met je coach", "Laagste prijs per sessie"] }
      ],
      sgt: [
        { name: "1x per week", tagline: "Trainen in een kleine groep, met persoonlijke aandacht.", price: "€XX", month: "± €XXX per maand", perks: ["Small group (max. X personen)", "Eigen schema binnen de groep", "Voedings- en leefstijladvies"] },
        { name: "2x per week", tagline: "Samen trainen, twee keer per week resultaat.", price: "€XX", month: "± €XXX per maand", perks: ["Alles van 1x per week", "Vaste groep, vaste coach", "Elke 6 weken meten"], featured: true },
        { name: "3x per week", tagline: "Maximaal ritme in de groep.", price: "€XX", month: "± €XXX per maand", perks: ["Alles van 2x per week", "Laagste prijs per sessie"] }
      ]
    };

    const btnTemplate = oldContainer.querySelector(".pricing_card.is--gold .btn-icon-link");
    const makeButton = (featured) => {
      const wrap = document.createElement("div");
      wrap.className = "button_wrapper";
      if (btnTemplate) {
        const btn = btnTemplate.cloneNode(true);
        btn.setAttribute("href", "#intake");
        const text = btn.querySelector(".btn-icon-content__text");
        if (text) text.textContent = "Plan gratis intake";
        if (!featured) btn.querySelectorAll(".is--dark").forEach((el) => el.classList.remove("is--dark"));
        wrap.appendChild(btn);
      }
      return wrap;
    };

    const card = (p) => {
      const el = document.createElement("article");
      el.className = "pm-card" + (p.featured ? " is--featured" : "");
      el.innerHTML = `<span class="pm-badge${p.featured ? "" : " is--empty"}"${p.featured ? "" : ' aria-hidden="true"'}>Meest gekozen</span>
        <h3 class="h3_card_small-pricing pm-name">${p.name}</h3>
        <p class="pm-tagline">${p.tagline}</p>
        <div class="pm-price"><span class="h3_card pricing">${p.price}</span><span class="low_op_text">per sessie</span></div>
        <div class="pm-month">${p.month}</div>
        <ul>${p.perks.map((x) => `<li>${x}</li>`).join("")}</ul>`;
      el.appendChild(makeButton(p.featured));
      return el;
    };

    const section = document.createElement("section");
    section.className = "pm";
    section.innerHTML = `<div class="container">
      <div class="pm-toolbar">
        <div class="pm-tabs" role="tablist" aria-label="Soort training">
          <button class="pm-tab" role="tab" aria-selected="true" data-pm-tab="pt">Personal training</button>
          <button class="pm-tab" role="tab" aria-selected="false" data-pm-tab="sgt">Small group training</button>
        </div>
        <div class="pm-from">Personal training vanaf <strong>€79,- per sessie</strong>. Inclusief sauna, koffie, eiwitshakes en handdoeken.</div>
      </div>
      <div class="pm-grid" role="tabpanel" data-pm-panel="pt"></div>
      <div class="pm-grid" role="tabpanel" data-pm-panel="sgt" hidden></div>
      <p class="pm-note">Liever minder vaak? Train 1x of 2x per 4 weken. Twijfel je welke vorm past? Dat bepalen we samen bij de gratis intake.</p>
      <div class="pm-included">
        <h3 class="h3_card_small-pricing">Bij elk lidmaatschap</h3>
        <ul class="pm-included-list">
          <li>Persoonlijk plan na intake en meting</li>
          <li>Voedingsadvies en leefstijlcoaching</li>
          <li>Testen en meten van je progressie</li>
          <li>Gebruik van de sauna</li>
          <li>Gratis koffie en eiwitshakes</li>
          <li>Handdoekenservice</li>
        </ul>
      </div>
      <div class="pm-bottom">
        <div class="pm-panel">
          <div class="pm-stars" aria-hidden="true">★★★★★</div>
          <h3 class="h3_card_small-pricing">52 reviews, allemaal 5 sterren</h3>
          <p>Leden over hun coach, de sfeer en hun resultaten. Lees ze verderop op deze pagina.</p>
        </div>
        <div class="pm-panel" data-pm-mail>
          <h3 class="h3_card_small-pricing">Liever alles op een rij in je mail?</h3>
          <p>Ontvang het volledige prijsoverzicht, inclusief Open Gym en looptijden.</p>
        </div>
      </div>
    </div>`;

    section.querySelector('[data-pm-panel="pt"]').append(...plans.pt.map(card));
    section.querySelector('[data-pm-panel="sgt"]').append(...plans.sgt.map(card));

    // Move the existing Webflow form (keeps its submit handling) into the new section.
    const form = oldContainer.querySelector(".opt-in-form-wrapper");
    const formNote = oldContainer.querySelector(".small-button-attachment");
    const mailPanel = section.querySelector("[data-pm-mail]");
    if (form) mailPanel.appendChild(form);
    if (formNote) mailPanel.appendChild(formNote);

    const tabs = qsa(section, ".pm-tab");
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      qsa(section, "[data-pm-panel]").forEach((panel) => { panel.hidden = panel.dataset.pmPanel !== tab.dataset.pmTab; });
      refreshScrollHard();
    }));

    oldContainer.after(section);
    oldContainer.style.display = "none";
  }

