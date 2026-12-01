/* World Card Atlas: illustrations drawn in code for entries that have no free photo.
   Playing cards are drawn exactly (real pip layouts, faces, jokers, tarot trumps, Latin and German suits);
   games, trading card games, sets and sports cards get a generic card design with their own name, never a copy of a real card. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  // suits: [glyph or drawing, colour]
  const SUIT = {
    spades: ["♠", "#15171c"], clubs: ["♣", "#15171c"], hearts: ["♥", "#d3263c"], diamonds: ["♦", "#d3263c"],
    cups: ["cup", "#c0392b"], coins: ["coin", "#c9971c"], swords: ["sword", "#2c5aa0"], batons: ["baton", "#2e7d32"],
    acorns: ["acorn", "#8a5a2b"], leaves: ["leaf", "#2e7d32"], bells: ["bell", "#c9971c"], roses: ["rose", "#c2185b"], shields: ["shield", "#c9971c"]
  };
  const SUITWORD = [[/spade|pique|pik\b|picche/, "spades"], [/club|trefle|trèfle|kreuz|fiori/, "clubs"], [/heart|coeur|cœur|herz\b|cuori/, "hearts"], [/diamond|carreau|karo|quadri/, "diamonds"],
    [/cup|coppe|copas/, "cups"], [/coin|pentacle|denari|oros|disc/, "coins"], [/sword|spade\b|espadas/, "swords"], [/wand|baton|club\b|bastoni|bastos|stave/, "batons"],
    [/acorn|eichel/, "acorns"], [/leaves|leaf|grün|gras|laub/, "leaves"], [/bell|schellen/, "bells"], [/rose\b|rosen/, "roses"], [/shield|schilten/, "shields"]];
  const RANKS = [[/\bace\b|\bas\b|\bass\b/, "A"], [/\bking\b|\broi\b|könig|\bre\b/, "K"], [/\bqueen\b|\bdame\b|regina/, "Q"], [/\bjack\b|\bknave\b|valet|bube|unter|\bfante\b/, "J"], [/\bknight\b|cavalier|\bober\b/, "C"],
    [/\bjoker\b/, "JOKER"], [/\bten\b|\b10\b/, "10"], [/\bnine\b|\b9\b/, "9"], [/\beight\b|\b8\b/, "8"], [/\bseven\b|\b7\b/, "7"], [/\bsix\b|\b6\b/, "6"], [/\bfive\b|\b5\b/, "5"], [/\bfour\b|\b4\b/, "4"], [/\bthree\b|\b3\b/, "3"], [/\btwo\b|\b2\b|deuce/, "2"]];
  // the 22 tarot trumps (Rider-Waite numbering) and a symbol for each
  const TRUMPS = [["fool", 0, "🐕"], ["magician", 1, "🪄"], ["high priestess", 2, "📜"], ["empress", 3, "🌾"], ["emperor", 4, "👑"], ["hierophant", 5, "🗝️"], ["lovers", 6, "💞"], ["chariot", 7, "🏇"],
    ["strength", 8, "🦁"], ["hermit", 9, "🏮"], ["wheel of fortune", 10, "☸️"], ["justice", 11, "⚖️"], ["hanged man", 12, "🙃"], ["death", 13, "💀"], ["temperance", 14, "🏺"], ["devil", 15, "😈"],
    ["tower", 16, "🗼"], ["star", 17, "⭐"], ["moon", 18, "🌕"], ["sun", 19, "☀️"], ["judgement", 20, "📯"], ["judgment", 20, "📯"], ["world", 21, "🌍"]];
  const ROMAN = n => n === 0 ? "0" : ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"][n];
  // one suit symbol at (x, y), size s, upside down if flip
  function pip(suit, x, y, s, flip) {
    const [g, c] = SUIT[suit] || SUIT.spades, t = `translate(${x} ${y})${flip ? " rotate(180)" : ""} scale(${s / 20})`;
    const P = {
      cup: `<path d="M-7 -9h14q0 9-7 11v5h4v3h-8v-3h4v-5q-7-2-7-11z" fill="${c}"/>`,
      coin: `<circle r="9" fill="${c}"/><circle r="5.5" fill="none" stroke="#fff6d5" stroke-width="1.6"/><circle r="1.8" fill="#fff6d5"/>`,
      sword: `<path d="M0 -11l2 3v11h-4v-11z" fill="${c}"/><path d="M-6 3h12v2h-12z M-1.2 5h2.4v5h-2.4z" fill="#8a5a2b"/>`,
      baton: `<path d="M-2 -11h4l1 22h-6z" fill="${c}"/><circle cy="-11" r="3" fill="${c}"/><path d="M-2 -3l-4 -3M2 2l4 -2" stroke="${c}" stroke-width="1.6"/>`,
      acorn: `<path d="M-7 -2q7-9 14 0z" fill="#5d3a17"/><ellipse cy="3" rx="6" ry="7" fill="${c}"/><path d="M0 -6v-4" stroke="#5d3a17" stroke-width="2"/>`,
      leaf: `<path d="M0 -11q10 8 0 19q-10-11 0-19z" fill="${c}"/><path d="M0 -7v17" stroke="#1b4d1e" stroke-width="1.4"/>`,
      bell: `<path d="M-7 5q0-13 7-13q7 0 7 13z" fill="${c}"/><rect x="-8" y="4" width="16" height="2.5" rx="1" fill="#8a6a10"/><circle cy="9" r="2" fill="#8a6a10"/>`,
      rose: `<circle r="8" fill="${c}"/><circle r="4.5" fill="#f06292"/><circle r="1.8" fill="#ffd54f"/>`,
      shield: `<path d="M-8 -9h16v7q0 9-8 13q-8-4-8-13z" fill="${c}"/><path d="M-4 -5h8v4q0 5-4 7q-4-2-4-7z" fill="#fff6d5"/>`
    };
    return P[g] ? `<g transform="${t}">${P[g]}</g>` : `<text transform="${t}" text-anchor="middle" dominant-baseline="central" font-size="24" fill="${c}" font-family="Segoe UI Symbol, DejaVu Sans, Arial, sans-serif">${g}</text>`;
  }
  // real pip positions on a 100 x 140 card (columns 30/50/70)
  const LAYOUT = {
    A: [[50, 70, 2.4]], 2: [[50, 26], [50, 114]], 3: [[50, 26], [50, 70], [50, 114]], 4: [[30, 26], [70, 26], [30, 114], [70, 114]],
    5: [[30, 26], [70, 26], [50, 70], [30, 114], [70, 114]], 6: [[30, 26], [70, 26], [30, 70], [70, 70], [30, 114], [70, 114]],
    7: [[30, 26], [70, 26], [50, 48], [30, 70], [70, 70], [30, 114], [70, 114]], 8: [[30, 26], [70, 26], [50, 48], [30, 70], [70, 70], [50, 92], [30, 114], [70, 114]],
    9: [[30, 26], [70, 26], [30, 55], [70, 55], [50, 70], [30, 85], [70, 85], [30, 114], [70, 114]],
    10: [[30, 26], [70, 26], [50, 41], [30, 55], [70, 55], [30, 85], [70, 85], [50, 99], [30, 114], [70, 114]]
  };
  const frame = (inner, w, h) => `<svg class="cardsvg" viewBox="0 0 ${w || 220} ${h || 160}" preserveAspectRatio="xMidYMid meet" role="img">${inner}</svg>`;
  const face = (body, rot) => `<g transform="translate(60 10)${rot ? ` rotate(${rot} 50 175)` : ""}"><rect x="2" y="4" width="100" height="140" rx="9" fill="#000" opacity=".28"/><rect width="100" height="140" rx="9" fill="#fbfaf6" stroke="#d8d4c8"/>${body}</g>`;
  const corner = (r, suit) => { const c = (SUIT[suit] || SUIT.spades)[1]; return `<text x="9" y="17" font-size="14" font-weight="700" fill="${c}" font-family="Georgia, serif">${r}</text>${pip(suit, 13, 28, 9)}<g transform="rotate(180 50 70)"><text x="9" y="17" font-size="14" font-weight="700" fill="${c}" font-family="Georgia, serif">${r}</text>${pip(suit, 13, 28, 9)}</g>`; };
  function playing(rank, suit) {
    const c = (SUIT[suit] || SUIT.spades)[1];
    if (rank === "JOKER") return face(`<text x="50" y="62" text-anchor="middle" font-size="40">🃏</text><text x="50" y="96" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="2" fill="#d3263c" font-family="Georgia, serif">JOKER</text><text x="10" y="20" font-size="11" font-weight="800" fill="#15171c" writing-mode="tb" font-family="Georgia, serif">JOKER</text>`);
    if (/^[KQJC]$/.test(rank)) {
      const crown = { K: "♚", Q: "♛", J: "♝", C: "♞" }[rank];
      return face(`${corner(rank, suit)}<rect x="20" y="22" width="60" height="96" rx="4" fill="none" stroke="${c}" stroke-width="1.4"/><text x="50" y="66" text-anchor="middle" font-size="38" fill="${c}" font-family="Segoe UI Symbol, DejaVu Sans, serif">${crown}</text>${pip(suit, 50, 92, 22)}<text x="50" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="${c}" letter-spacing="1" font-family="Georgia, serif">${{ K: "KING", Q: "QUEEN", J: "JACK", C: "KNIGHT" }[rank]}</text>`);
    }
    const L = LAYOUT[rank] || LAYOUT.A;
    return face(`${corner(rank, suit)}${L.map(([x, y, sc]) => pip(suit, x, y, (sc || 1) * (rank === "A" ? 22 : 15), y > 72)).join("")}`);
  }
  function tarot(n, title, sym) {
    return face(`<rect x="7" y="7" width="86" height="126" rx="5" fill="#f3ead2" stroke="#b08a3e" stroke-width="1.4"/><text x="50" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#5b3a12" font-family="Georgia, serif">${ROMAN(n)}</text><circle cx="50" cy="66" r="27" fill="#203a5c"/><text x="50" y="76" text-anchor="middle" font-size="30">${sym}</text><text x="50" y="118" text-anchor="middle" font-size="${title.length > 14 ? 7.5 : 9}" font-weight="700" fill="#5b3a12" letter-spacing=".5" font-family="Georgia, serif">${esc(title.toUpperCase())}</text>`);
  }
  // a deck or card pattern: three fanned cards, the four suits of that deck
  function fan(suits, label) {
    const rk = ["A", "K", "Q"]; return frame(`<g transform="translate(0 4) scale(.94) translate(7 0)">` + suits.slice(0, 3).map((s, i) => face(`${corner(rk[i], s)}${pip(s, 50, 70, 34)}`, (i - 1) * 14)).join("") + `</g>` + (label ? `<text x="110" y="156" text-anchor="middle" font-size="9" fill="#cfe3d8" font-family="Inter, sans-serif">${esc(label)}</text>` : ""));
  }
  function deckSuits(n) {
    if (/german|bavarian|tell|prussian|saxon|doppeldeutsche|william tell/.test(n)) return ["acorns", "leaves", "hearts", "bells"];
    if (/swiss|jass/.test(n)) return ["acorns", "roses", "shields", "bells"];
    if (/italian|spanish|portuguese|sicilian|napoletane|latin|briscola|scopa|baraja|minchiate|tarot|tarocco|tarock|tressette|visconti/.test(n)) return ["cups", "coins", "swords", "batons"];
    return ["spades", "hearts", "clubs", "diamonds"];
  }
  // a generic collectible card: coloured border, art window with a symbol, name bar, text lines and the year
  function collectible(name, year, sym, h, sport) {
    const art = sport ? `<circle cx="50" cy="44" r="12" fill="#f1d3b3"/><path d="M26 80q0-22 24-22q24 0 24 22z" fill="hsl(${h} 45% 40%)"/><path d="M38 40q12-12 24 0" fill="hsl(${h} 45% 30%)"/>` : `<text x="50" y="62" text-anchor="middle" font-size="34">${sym}</text>`;
    return frame(face(`<rect x="5" y="5" width="90" height="130" rx="6" fill="hsl(${h} 55% 42%)"/><rect x="11" y="24" width="78" height="62" rx="3" fill="hsl(${h} 40% 18%)"/><g transform="translate(0 2)">${art}</g>
      <rect x="11" y="10" width="78" height="12" rx="3" fill="#fbfaf6"/><text x="50" y="19.2" text-anchor="middle" font-size="${name.length > 18 ? 6 : 7.5}" font-weight="700" fill="#15171c" font-family="Inter, sans-serif">${esc(name.length > 26 ? name.slice(0, 25) + "…" : name)}</text>
      <rect x="11" y="90" width="78" height="38" rx="3" fill="#f3efe4"/><path d="M17 99h66M17 106h66M17 113h48" stroke="#b9b2a0" stroke-width="2" stroke-linecap="round"/>${year ? `<text x="85" y="124" text-anchor="end" font-size="7" font-weight="700" fill="#6b6455" font-family="Inter, sans-serif">${year}</text>` : ""}`));
  }
  const YEAR = y => y ? (y < 0 ? -y + " BC" : String(y)) : "";
  // returns SVG markup for an entry with no picture, or "" to keep the plain cover
  function draw(k, x) {
    const name = String(x[0] || ""), n = name.toLowerCase(), h = hueOf(name);
    if (k === "deck") {
      const tr = TRUMPS.find(t => n === t[0] || n === "the " + t[0] || n.startsWith("the " + t[0] + " (") || n === t[0] + " (tarot card)");
      if (tr) return frame(tarot(tr[1], name.replace(/\s*\(.*\)$/, ""), tr[2]));
      const suitHit = SUITWORD.find(([re]) => re.test(n)), rankHit = RANKS.find(([re]) => re.test(n));
      if (rankHit) return frame(playing(rankHit[1], suitHit ? suitHit[1] : ["spades", "hearts", "clubs", "diamonds"][h % 4]));
      if (suitHit && n.split(/\s+/).length <= 2) return frame(face(`${pip(suitHit[1], 50, 70, 60)}`));
      if (/arcana|tarot|trump/.test(n)) return frame(tarot(TRUMPS[h % 21][1], name, TRUMPS[h % 21][2]));
      return fan(deckSuits(n));
    }
    if (k === "game") {
      const kind = String(x[9] || "").toLowerCase();
      // games with their own deck (Uno, Hanabi, Dominion…): coloured number cards, not ordinary playing cards
      if (/dedicated deck|deck-building/.test(kind) || /\buno\b|hanabi|skip-bo|phase 10|dobble|exploding|bohnanza|dominion|munchkin|take 5|splendor|7 wonders|cards against/.test(n)) {
        const C = [["#d3263c", "7"], ["#1e6fd9", "2"], ["#2e9d4f", "5"], ["#f2b705", "9"]], o = h % 4;
        return frame(`<g transform="translate(0 4) scale(.94) translate(7 0)">` + [0, 1, 2].map(i => { const [col, num] = C[(o + i) % 4];
          return face(`<rect x="6" y="6" width="88" height="128" rx="7" fill="${col}"/><ellipse cx="50" cy="70" rx="30" ry="46" transform="rotate(25 50 70)" fill="#fbfaf6"/><text x="50" y="86" text-anchor="middle" font-size="44" font-weight="800" fill="${col}" font-family="Inter, sans-serif">${num}</text><text x="12" y="22" font-size="14" font-weight="800" fill="#fbfaf6" font-family="Inter, sans-serif">${num}</text>`, (i - 1) * 14); }).join("") + `</g>`);
      }
      // Japanese flower cards: small cards with a flower, a moon or a bird for the month
      if (/hanafuda|karuta|go-stop|koi-koi|hwatu|hanafuda/.test(n + " " + kind)) {
        const F = [["#f48fb1", "🌸"], ["#ffffff", "🌕"], ["#e57373", "🍁"]];
        return frame(`<g transform="translate(14 14) scale(.82)">` + F.map(([c, sym], i) => face(`<rect x="6" y="6" width="88" height="128" rx="4" fill="#1b1b1b"/><rect x="10" y="10" width="80" height="120" rx="3" fill="#b71c1c"/><circle cx="50" cy="56" r="26" fill="${c}" opacity=".9"/><text x="50" y="66" text-anchor="middle" font-size="30">${sym}</text><path d="M14 106h72" stroke="#1b1b1b" stroke-width="6"/>`, (i - 1) * 14)).join("") + `</g>`);
      }
      return fan(deckSuits(n));
    }
    if (k === "tcg" || k === "set" || k === "famous") return collectible(name, YEAR(x[2]), { tcg: "🐲", set: "📦", famous: "💎" }[k], h);
    if (k === "sport") return collectible(name, YEAR(x[2]), "", h, 1);
    if (k === "tournament") return collectible(name, YEAR(x[2]), "🏆", h);
    if (k === "company") return collectible(name, YEAR(x[2]), "🏭", h);
    return "";
  }
  window.CardArt = { draw, playing, tarot, fan, pip, collectible };
})();
