/*
  Illustrationen für die Länder (reines SVG, keine externen Bilder).
  Eigenes Foto statt Illustration: in data.js beim Land  photo: "img/portugal.jpg"  ergänzen.
  Andere Szene wählen: beim Land  scene: "island"  setzen.
  Szenen: coast, island, mountains, volcano, desert, canyon, temple, karst, city, pyramid, terraces
*/
const SCENE_OF = {
  portugal: "coast", italien: "city", griechenland: "coast", kroatien: "coast", island: "mountains",
  marokko: "desert", japan: "temple", thailand: "island", vietnam: "karst", "usa-suedwesten": "canyon",
  kanaren: "volcano", tuerkei: "coast", zypern: "coast", aegypten: "desert", kapverden: "island",
  malediven: "island", "mexiko-yucatan": "pyramid", bali: "terraces"
};

const Scene = (() => {
  let n = 0;
  const palm = (x, y, s = 1) => {
    const tx = x - 2 * s, ty = y - 60 * s;
    const leaves = [[-34, 4], [-28, 18], [32, 2], [26, 18], [-4, -18], [10, -14]];
    return `<path d="M${x} ${y} q${5 * s} ${-30 * s} ${-2 * s} ${-60 * s}" stroke="#7a5230" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>` +
      leaves.map(([dx, dy]) => `<path d="M${tx} ${ty} Q${tx + dx * s / 2} ${ty + (dy - 16) * s} ${tx + dx * s} ${ty + dy * s} Q${tx + dx * s / 2} ${ty + (dy - 6) * s} ${tx} ${ty}Z" fill="#2f8a4a"/>`).join("");
  };
  const waves = (y, c = "#fff") => [40, 150, 230, 330].map((x, i) =>
    `<path d="M${x} ${y + (i % 2) * 18} q8 -5 16 0 t16 0" stroke="${c}" stroke-width="2" fill="none" opacity=".6"/>`).join("");
  const boat = (x, y, sail) => `<path d="M${x} ${y} h40 l-7 9 h-26z" fill="#fff"/><path d="M${x + 20} ${y - 2} V${y - 36} L${x + 38} ${y - 4}Z" fill="${sail}"/>`;
  const snow = (x, y, w = 15) => `<path d="M${x - w} ${y + 20} L${x} ${y} L${x + w} ${y + 20} L${x + w * .55} ${y + 15} L${x + w * .2} ${y + 22} L${x - w * .2} ${y + 15} L${x - w * .55} ${y + 22}Z" fill="#fff"/>`;
  const tree = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * .7}" cy="${y + r * .3}" r="${r * .8}" fill="${c}"/><circle cx="${x - r * .7}" cy="${y + r * .35}" r="${r * .75}" fill="${c}"/>`;

  const S = {
    coast: { sky: ["#8fd3ef", "#e6f6fb"], sun: [320, 58, 22, "#ffd166"], water: ["#2a9fc0", "#0d5f80"],
      body: (w, a) => `<path d="M0 140 Q80 112 160 135 T400 126 V160 H0Z" fill="#9cc7b4"/>
        <rect y="150" width="400" height="90" fill="url(#${w})"/>${waves(175)}
        <path d="M0 240 V118 Q30 104 62 110 Q96 118 122 150 Q142 176 152 240Z" fill="#d1aa72"/>
        <path d="M0 240 V160 Q66 156 124 180 L152 240Z" fill="#a9824f" opacity=".55"/>
        ${[[14, 112], [36, 106], [58, 109], [82, 117]].map(([x, y]) => `<rect x="${x}" y="${y - 14}" width="17" height="14" fill="#fff"/><path d="M${x - 2} ${y - 14} l10.5 -8 l10.5 8z" fill="${a}"/>`).join("")}
        ${boat(250, 190, a)}` },
    island: { sky: ["#63c2e6", "#d8f4f8"], sun: [80, 55, 20, "#ffe08a"], water: ["#3fc6d4", "#11799a"],
      body: (w) => `<rect y="128" width="400" height="112" fill="url(#${w})"/>
        <ellipse cx="250" cy="186" rx="160" ry="32" fill="#8be6da" opacity=".75"/>
        <ellipse cx="250" cy="183" rx="108" ry="16" fill="#f6e3b4"/>${waves(150)}
        ${palm(212, 182, 1)}${palm(252, 180, 1.25)}${palm(292, 184, .9)}` },
    mountains: { sky: ["#9dc8df", "#eef6f9"], sun: [70, 52, 16, "#fff6d6"], water: ["#5d9cb5", "#2f6278"],
      body: (w) => `<polygon points="0,170 70,80 130,150 190,58 262,150 322,90 400,160 400,240 0,240" fill="#6f8796"/>
        ${snow(70, 80)}${snow(190, 58, 18)}${snow(322, 90)}
        <path d="M0 186 Q100 158 200 182 T400 176 V240 H0Z" fill="#4f7a5a"/>
        <path d="M268 150 h10 v58 h-10z" fill="#dff3fb" opacity=".9"/>
        <ellipse cx="200" cy="222" rx="170" ry="16" fill="url(#${w})"/>` },
    volcano: { sky: ["#ffc996", "#fff1dc"], sun: [80, 60, 18, "#fff7e0"], water: ["#2d8fb0", "#0f5370"],
      body: (w) => `<circle cx="214" cy="60" r="10" fill="#fff" opacity=".7"/><circle cx="226" cy="46" r="13" fill="#fff" opacity=".55"/><circle cx="242" cy="32" r="16" fill="#fff" opacity=".4"/>
        <path d="M100 200 L190 80 h30 L310 200Z" fill="#7b5a4a"/><path d="M205 80 h15 L310 200 H230Z" fill="#5f4438" opacity=".7"/>
        ${snow(205, 80, 20)}<rect y="196" width="400" height="44" fill="url(#${w})"/>
        <path d="M0 240 V205 Q60 196 110 214 L140 240Z" fill="#3a2f2b"/>${waves(222)}` },
    desert: { sky: ["#f6c46c", "#fdeccf"], sun: [300, 70, 30, "#fff3c4"], water: ["#2aa6b8", "#127287"],
      body: (w, a) => `<path d="M0 168 Q100 128 200 162 T400 148 V240 H0Z" fill="#e9b872"/>
        <rect x="236" y="120" width="34" height="48" fill="#c98a4b"/><rect x="230" y="112" width="12" height="20" fill="#b97a3d"/><rect x="264" y="112" width="12" height="20" fill="#b97a3d"/><rect x="247" y="144" width="12" height="24" fill="${a}"/>
        <path d="M0 202 Q120 166 240 196 T400 190 V240 H0Z" fill="#d99a52"/>${palm(80, 200, 1.1)}${palm(120, 205, .8)}` },
    canyon: { sky: ["#f5a468", "#fde2c4"], sun: [70, 60, 22, "#fff1c9"], water: ["#5d9cb5", "#2f6278"],
      body: () => `<path d="M220 172 V128 h26 l5 -12 h70 l5 12 h18 V172Z" fill="#c7724a"/>
        <path d="M20 172 V112 h18 l5 -12 h54 l5 12 h14 V172Z" fill="#b5532f"/>
        <rect x="150" y="96" width="16" height="76" fill="#a64a2a"/><rect x="146" y="92" width="24" height="8" fill="#a64a2a"/>
        <rect y="170" width="400" height="70" fill="#d07a45"/>
        <polygon points="186,240 214,240 203,172 197,172" fill="#4d4a48"/>
        <path d="M200 236 V226 M200 216 V208 M200 200 V194 M200 188 V184" stroke="#f5d06c" stroke-width="2"/>` },
    temple: { sky: ["#f8c3c8", "#fdeef0"], sun: [330, 55, 18, "#ffffff"], water: ["#5d9cb5", "#2f6278"],
      body: (w, a) => `<path d="M130 180 L230 72 L330 180Z" fill="#6c7a99"/>${snow(230, 72, 30)}
        <path d="M0 182 Q100 160 200 178 T400 172 V240 H0Z" fill="#5f8f5a"/>
        ${[0, 1, 2, 3].map(i => { const wd = 64 - i * 12, y = 200 - i * 26; return `<rect x="${92 - wd / 2 + 6}" y="${y - 18}" width="${wd - 12}" height="18" fill="#f1e6d4"/><path d="M${92 - wd / 2 - 8} ${y - 18} h${wd + 16} l-12 -9 h${-(wd - 8)}z" fill="${a}"/>`; }).join("")}
        <rect x="90" y="84" width="4" height="16" fill="${a}"/>
        ${tree(300, 196, 14, "#f4a6b8")}${tree(350, 204, 11, "#f7b9c7")}${tree(30, 204, 12, "#f4a6b8")}
        <rect x="298" y="200" width="4" height="20" fill="#6b4a3a"/><rect x="348" y="206" width="4" height="16" fill="#6b4a3a"/>` },
    karst: { sky: ["#bcd7cc", "#eef5ef"], sun: [300, 50, 16, "#fffbe8"], water: ["#6fa89a", "#2f6b62"],
      body: (w, a) => `<path d="M230 186 V96 Q256 60 282 96 V186Z" fill="#9dbfa9"/><path d="M300 186 V118 Q320 92 340 118 V186Z" fill="#9dbfa9"/>
        <path d="M40 190 V104 Q70 66 100 104 V190Z" fill="#5f8f6f"/><path d="M110 190 V130 Q134 100 158 130 V190Z" fill="#4d7d5c"/><path d="M340 190 V140 Q362 116 384 140 V190Z" fill="#4d7d5c"/>
        <rect y="184" width="400" height="56" fill="url(#${w})"/>${waves(208)}
        <path d="M180 214 h60 l-9 10 h-42z" fill="#6b4a32"/><path d="M196 212 V174 Q214 186 222 212Z" fill="${a}"/>` },
    city: { sky: ["#9fd0ea", "#f6f0e2"], sun: [70, 56, 18, "#ffe5a0"], water: ["#5d9cb5", "#2f6278"],
      body: (w, a) => `<path d="M0 172 Q100 148 200 168 T400 158 V240 H0Z" fill="#9db07a"/>
        ${[[60, 150, 40], [100, 158, 34], [262, 152, 44], [306, 160, 38]].map(([x, y, wd]) => `<rect x="${x}" y="${y}" width="${wd}" height="${200 - y}" fill="#efd9b4"/><path d="M${x - 3} ${y} h${wd + 6} l-6 -7 h${-(wd - 6)}z" fill="#c0603a"/>`).join("")}
        <rect x="160" y="140" width="80" height="60" fill="#f2e3c6"/>
        <path d="M170 142 Q200 84 230 142Z" fill="#c8643b"/><path d="M200 92 V142 M186 102 Q190 120 186 142 M214 102 Q210 120 214 142" stroke="#f2e3c6" stroke-width="2" fill="none"/>
        <rect x="196" y="80" width="8" height="12" fill="#f2e3c6"/><rect x="244" y="104" width="14" height="96" fill="#e9d2a8"/><path d="M242 104 h18 l-9 -10z" fill="#c0603a"/>
        ${[24, 140, 350, 376].map(x => `<ellipse cx="${x}" cy="186" rx="6" ry="24" fill="#2f5d3a"/>`).join("")}
        <rect y="200" width="400" height="40" fill="#cdb98e"/>` },
    pyramid: { sky: ["#8fd3ef", "#e9f7ef"], sun: [320, 55, 20, "#ffe08a"], water: ["#3fc6d4", "#11799a"],
      body: (w, a) => `<path d="M0 176 Q100 156 200 172 T400 164 V240 H0Z" fill="#3f8a4f"/>
        ${[0, 1, 2, 3, 4].map(i => `<rect x="${130 + i * 13}" y="${190 - i * 18}" width="${140 - i * 26}" height="18" fill="${i % 2 ? "#c9ad80" : "#d8bf94"}"/>`).join("")}
        <rect x="186" y="96" width="28" height="22" fill="#bfa173"/><rect x="195" y="104" width="10" height="14" fill="#5a4630"/>
        <path d="M193 118 h14 v90 h-14z" fill="#b69a6c"/>
        ${tree(60, 196, 16, "#2c7a3f")}${tree(100, 204, 13, "#36904b")}${tree(330, 198, 17, "#2c7a3f")}${tree(370, 206, 12, "#36904b")}
        <rect y="208" width="400" height="32" fill="url(#${w})"/>` },
    terraces: { sky: ["#b6e0cf", "#f2faf2"], sun: [90, 50, 16, "#fff6c9"], water: ["#5d9cb5", "#2f6278"],
      body: () => `<path d="M170 140 L260 60 L350 140Z" fill="#8fa7a0"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${128 + i * 20} Q100 ${112 + i * 20} 200 ${130 + i * 20} T400 ${122 + i * 20} V240 H0Z" fill="${["#9ccc65", "#7cb342", "#8bc34a", "#689f38", "#7cb342", "#558b2f"][i]}"/>`).join("")}
        ${palm(330, 200, 1)}${palm(60, 210, .8)}` }
  };

  function svg(c, cls = "") {
    const id = "sc" + (++n);
    const s = S[c.scene || SCENE_OF[c.id]] || S.coast;
    const [sx, sy, sr, sc] = s.sun;
    return `<svg class="${cls}" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration ${c.name.replace(/"/g, "")}">
      <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient>
      <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.water[0]}"/><stop offset="1" stop-color="${s.water[1]}"/></linearGradient></defs>
      <rect width="400" height="240" fill="url(#${id}s)"/><circle cx="${sx}" cy="${sy}" r="${sr * 1.8}" fill="${sc}" opacity=".25"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sc}"/>
      ${s.body(id + "w", c.color)}</svg>`;
  }

  // Foto (falls hinterlegt) mit Illustration als Rückfall, wenn das Bild fehlt
  function picture(c, cls = "") {
    if (!c.photo) return svg(c, cls);
    return `<img class="${cls}" src="${String(c.photo).replace(/"/g, "")}" alt="${c.name.replace(/"/g, "")}" loading="lazy" data-fallback="${c.id}">`;
  }

  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName === "IMG" && img.dataset.fallback) {
      const c = COUNTRIES.find(x => x.id === img.dataset.fallback);
      if (c) img.outerHTML = svg(c, img.className);
    }
  }, true);

  return { svg, picture };
})();
