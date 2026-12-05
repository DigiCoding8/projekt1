{
  const app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const byId = Object.fromEntries(COUNTRIES.map(c => [c.id, c]));

  // ---- lokale Speicherung (Merkliste, Notizen, erledigte Routentage) ----
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem("reiseatlas:" + key)) ?? fallback; } catch { return fallback; } },
    set(key, val) { try { localStorage.setItem("reiseatlas:" + key, JSON.stringify(val)); } catch { /* Speicher nicht verfügbar */ } }
  };
  let favs = store.get("favs", []);
  const isFav = id => favs.includes(id);
  const toggleFav = id => { favs = isFav(id) ? favs.filter(f => f !== id) : [...favs, id]; store.set("favs", favs); };

  // ---- Zustand der Startseite ----
  const state = { month: new Date().getMonth(), q: "", region: "", flight: "", cost: "", onlyFav: false, beach: false, sort: "month" };

  const tagFor = r => `<span class="tag t${r}">${RATING[r]}</span>`;
  const euro = n => "€".repeat(n) + `<span class="mute">${"€".repeat(4 - n)}</span>`;
  const miniBar = c => `<div class="mini" aria-label="Reisezeit pro Monat">${c.months.map((r, i) =>
    `<span class="c${r}" title="${MONTHS_LONG[i]}: ${RATING[r]}"></span>`).join("")}</div>`;

  // ---------------- Startseite ----------------
  function renderHome() {
    const regions = [...new Set(COUNTRIES.map(c => c.region))];
    app.innerHTML = `
      <section class="band hero"><div class="wrap">
        <h1>Wohin im <span id="mName">${MONTHS_LONG[state.month]}</span>?</h1>
        <p>Wähle einen Monat und sieh sofort, welche Reiseziele dann ideal sind. Jedes Land hat Infos zur Einreise, Reisezeit, eine Route Tag für Tag sowie Vor- und Nachteile.</p>
        <div class="chips" role="group" aria-label="Monat wählen">${MONTHS.map((m, i) =>
          `<button class="chip${i === state.month ? " on" : ""}" data-m="${i}" aria-pressed="${i === state.month}">${m}</button>`).join("")}</div>
        <div class="picks" id="picks"></div>
      </div></section>

      <section class="band" id="sec-kalender"><div class="wrap">
        <h2>Reisezeit-Kalender</h2>
        <div class="scroll"><table class="cal" id="cal"></table></div>
        <div class="legend">${RATING.map((r, i) => `<span><i class="c${i}"></i>${r}</span>`).join("")}</div>
      </div></section>

      <section class="band alt" id="sec-laender"><div class="wrap">
        <h2>Alle Länder</h2>
        <div class="tools">
          <input id="q" type="search" placeholder="Land, Stadt oder Highlight suchen…" value="${esc(state.q)}" aria-label="Suche">
          <select id="region" aria-label="Region"><option value="">Alle Regionen</option>${regions.map(r =>
            `<option${r === state.region ? " selected" : ""}>${esc(r)}</option>`).join("")}</select>
          <select id="flight" aria-label="Flugzeit">
            <option value="">Jede Flugzeit</option><option value="4">bis 4 h</option><option value="12">bis 12 h</option></select>
          <select id="cost" aria-label="Budget">
            <option value="">Jedes Budget</option><option value="1">günstig</option><option value="2">bis mittel</option><option value="3">bis gehoben</option></select>
          <select id="sort" aria-label="Sortierung">
            <option value="month">Nach Reisezeit im gewählten Monat</option><option value="name">Nach Name</option><option value="flight">Nach Flugzeit</option><option value="cost">Nach Kosten</option></select>
          <label class="toggle"><input type="checkbox" id="beach"${state.beach ? " checked" : ""}> Nur Strandziele</label>
          <label class="toggle"><input type="checkbox" id="onlyFav"${state.onlyFav ? " checked" : ""}> Nur Merkliste</label>
        </div>
        <div class="grid" id="grid"></div>
      </div></section>`;

    ["flight", "cost", "sort"].forEach(k => (document.getElementById(k).value = state[k]));
    drawMonthParts();
    drawGrid();

    app.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      state.month = +b.dataset.m;
      app.querySelectorAll(".chip").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
      document.getElementById("mName").textContent = MONTHS_LONG[state.month];
      drawMonthParts(); drawGrid();
    }));
    const bind = (id, prop, ev = "change") => document.getElementById(id).addEventListener(ev, e => {
      state[prop] = e.target.type === "checkbox" ? e.target.checked : e.target.value; drawGrid();
    });
    bind("q", "q", "input"); bind("region", "region"); bind("flight", "flight"); bind("cost", "cost"); bind("sort", "sort"); bind("onlyFav", "onlyFav"); bind("beach", "beach");
  }

  function drawMonthParts() {
    const m = state.month;
    const top = COUNTRIES.filter(c => c.months[m] >= 2).sort((a, b) => b.months[m] - a.months[m] || a.flight - b.flight);
    document.getElementById("picks").innerHTML = top.length ? top.map(c => `
      <a class="pick" href="#${c.id}"><div class="ppic">${Scene.picture(c)}</div><b>${esc(c.name)}</b><small>${esc(c.region)} · ${esc(c.flightText)}</small><br>${tagFor(c.months[m])}</a>`).join("")
      : `<p>In diesem Monat ist kein Land der Liste wirklich ideal – schau in den Kalender.</p>`;

    document.getElementById("cal").innerHTML = `
      <thead><tr><th scope="col">Land</th>${MONTHS.map((x, i) => `<th scope="col"${i === m ? ' class="col"' : ""}>${x}</th>`).join("")}</tr></thead>
      <tbody>${COUNTRIES.map(c => `<tr><td class="n"><a href="#${c.id}">${esc(c.name)}</a></td>${c.months.map((r, i) =>
        `<td class="c${r}${i === m ? " col" : ""}" title="${esc(c.name)}, ${MONTHS_LONG[i]}: ${RATING[r]}"></td>`).join("")}</tr>`).join("")}</tbody>`;
  }

  function drawGrid() {
    const q = state.q.trim().toLowerCase();
    let list = COUNTRIES.filter(c =>
      (!q || [c.name, c.region, c.intro, c.facts.Hauptstadt, ...c.highlights].join(" ").toLowerCase().includes(q)) &&
      (!state.region || c.region === state.region) &&
      (!state.flight || c.flight <= +state.flight) &&
      (!state.cost || c.cost <= +state.cost) &&
      (!state.beach || c.beach) &&
      (!state.onlyFav || isFav(c.id)));
    const m = state.month;
    const sorters = {
      month: (a, b) => b.months[m] - a.months[m] || a.name.localeCompare(b.name, "de"),
      name: (a, b) => a.name.localeCompare(b.name, "de"),
      flight: (a, b) => a.flight - b.flight,
      cost: (a, b) => a.cost - b.cost
    };
    list.sort(sorters[state.sort]);

    const grid = document.getElementById("grid");
    if (!list.length) {
      grid.innerHTML = `<div class="empty">${state.onlyFav && !favs.length
        ? "Deine Merkliste ist noch leer. Öffne ein Land und tippe auf „Auf die Merkliste“."
        : "Keine Länder passen zu diesen Filtern."}</div>`;
      return;
    }
    grid.innerHTML = list.map(c => `
      <a class="card" href="#${c.id}">
        <div class="pic">${Scene.picture(c)}</div>
        ${isFav(c.id) ? `<span class="star tag t3">Merkliste</span>` : ""}
        <div class="head"><span class="stamp" style="color:${c.color}">${esc(c.code)}</span>
          <div><h3>${esc(c.name)}</h3><span class="mute">${esc(c.region)}</span></div></div>
        <p>${esc(c.intro)}</p>
        <div class="meta"><span>Flug ${esc(c.flightText)}</span><span>Kosten ${euro(c.cost)}</span>${c.beach ? "<span>Strand</span>" : ""}</div>
        ${miniBar(c)}
        <div>${MONTHS_LONG[m]}: ${tagFor(c.months[m])}</div>
      </a>`).join("");
  }

  // ---------------- Länderseite ----------------
  function renderCountry(c) {
    let routeIdx = 0;
    const checkedKey = i => `done:${c.id}:${i}`;
    const longest = Math.max(...c.routes.map(r => r.days.length));
    const keyFacts = [
      ["Flugzeit", c.flightText], ["Zeitverschiebung", c.facts.Zeitverschiebung], ["Währung", c.facts.Währung],
      ["Tagesbudget", c.budget], ["Beste Monate", c.months.map((r, i) => r === 3 ? MONTHS[i] : null).filter(Boolean).join(", ") || "–"]
    ];

    app.innerHTML = `
      <section class="band chero" style="background:${c.color}"><div class="wrap">
        <div>
          <a class="back" href="#sec-laender" data-back>← Alle Länder</a>
          <h1>${esc(c.name)}</h1>
          <p>${esc(c.intro)}</p>
          <button class="btn" id="fav"></button>
        </div>
        <figure class="hpic">${Scene.picture(c)}<div class="bigstamp" aria-hidden="true">${esc(c.code)}<small>${esc(c.region)}</small></div></figure>
      </div>
      <div class="wrap keys">${keyFacts.map(([k, v]) => `<div class="key"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
      </section>

      <section class="band"><div class="wrap">
        <h2>Beste Reisezeit</h2>
        <div class="months">${c.months.map((r, i) => `<div class="c${r}">${MONTHS[i]}<em>${RATING[r]}</em></div>`).join("")}</div>
        <p class="note">${esc(c.bestNote)}</p>
      </div></section>

      <section class="band alt"><div class="wrap">
        <h2>Reiseroute: ${longest} Tage</h2>
        ${c.routes.length > 1 ? `<div class="tabs">${c.routes.map((r, i) => `<button class="btn${i ? "" : " on"}" data-r="${i}">${esc(r.title)}</button>`).join("")}</div>` : ""}
        <p class="mute" id="rTitle"></p>
        <ol class="route" id="route"></ol>
      </div></section>

      <section class="band"><div class="wrap">
        <h2>Vor- und Nachteile</h2>
        <div class="pc">
          <section class="pro"><h3>Dafür spricht</h3><ul>${c.pros.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>
          <section class="con"><h3>Das solltest du wissen</h3><ul>${c.cons.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>
        </div>
      </div></section>

      <section class="band alt"><div class="wrap two">
        <div>
          <h2>Wichtige Informationen</h2>
          <table class="facts"><tbody>${Object.entries(c.facts).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
        </div>
        <div>
          <h2>Highlights</h2>
          <ul class="list">${c.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
          <h2 style="margin-top:28px">Tipps</h2>
          <ul class="list">${c.tips.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>
      </div></section>

      <section class="band"><div class="wrap">
        <h2>Meine Notizen</h2>
        <textarea id="notes" placeholder="z. B. Reisedatum, gebuchte Unterkünfte, Ideen…" aria-label="Notizen zu ${esc(c.name)}"></textarea>
        <div class="saved" id="saved" aria-live="polite"></div>
      </div></section>`;

    // Merkliste
    const favBtn = document.getElementById("fav");
    const drawFav = () => { favBtn.textContent = isFav(c.id) ? "Auf der Merkliste ✓" : "Auf die Merkliste"; favBtn.setAttribute("aria-pressed", isFav(c.id)); };
    favBtn.addEventListener("click", () => { toggleFav(c.id); drawFav(); });
    drawFav();

    // Route mit abhakbaren Tagen
    const drawRoute = () => {
      const r = c.routes[routeIdx];
      const done = store.get(checkedKey(routeIdx), []);
      document.getElementById("rTitle").textContent = `${r.title} · Haken setzen, was erledigt oder gebucht ist`;
      document.getElementById("route").innerHTML = r.days.map(([place, text], i) => `
        <li class="${done.includes(i) ? "done" : ""}"><span class="d">Tag ${i + 1}</span>
          <label><input type="checkbox" data-d="${i}"${done.includes(i) ? " checked" : ""}>
          <span><b>${esc(place)}</b><span>${esc(text)}</span></span></label></li>`).join("");
    };
    document.getElementById("route").addEventListener("change", e => {
      const i = +e.target.dataset.d;
      let done = store.get(checkedKey(routeIdx), []);
      done = e.target.checked ? [...done, i] : done.filter(d => d !== i);
      store.set(checkedKey(routeIdx), done);
      e.target.closest("li").classList.toggle("done", e.target.checked);
    });
    app.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => {
      routeIdx = +b.dataset.r;
      app.querySelectorAll("[data-r]").forEach(x => x.classList.toggle("on", x === b));
      drawRoute();
    }));
    drawRoute();

    // Notizen automatisch speichern
    const notes = document.getElementById("notes");
    const saved = document.getElementById("saved");
    notes.value = store.get("notes:" + c.id, "");
    let t;
    notes.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        store.set("notes:" + c.id, notes.value);
        saved.textContent = "Gespeichert um " + new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      }, 400);
    });
  }

  // ---------------- Routing über den Hash ----------------
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + h || (!h && a.getAttribute("href") === "#")));
    if (byId[h]) {
      renderCountry(byId[h]);
      document.title = byId[h].name + " – Reiseatlas";
      window.scrollTo(0, 0);
      return;
    }
    document.title = "Reiseatlas";
    if (h === "merkliste") state.onlyFav = true;
    else if (h === "laender") state.onlyFav = false;
    renderHome();
    const target = { laender: "sec-laender", merkliste: "sec-laender", "sec-laender": "sec-laender" }[h];
    if (target) document.getElementById(target).scrollIntoView();
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
}
