// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  game: { n: "Card games", count: 184, min: 5, person: 0, f: ["Players", "Designer", "Publisher", "Uses"] },
  deck: { n: "Playing cards, suits and decks", count: 197, min: 3, person: 0, f: ["Part of", "Deck"] },
  tcg: { n: "Trading and collectible card games", count: 39, min: 3, person: 0, f: ["Publisher", "Designer", "Based on", "Players"] },
  set: { n: "Card sets and expansions", count: 71, min: 2, person: 0, f: ["Game", "Publisher"] },
  famous: { n: "Famous trading and sports cards", count: 16, min: 2, person: 0, f: ["Depicts", "Game", "Maker"] },
  tournament: { n: "Card game tournaments", count: 73, min: 3, person: 0, f: ["Game", "Organizer", "Location"] },
  company: { n: "Card makers and publishers", count: 24, min: 3, person: 0, f: ["Founded by", "Headquarters", "Products"] },
  poker: { n: "Poker players", count: 321, min: 6, person: 1, f: ["Known for", "Awards"] },
  bridge: { n: "Bridge players", count: 108, min: 4, person: 1, f: ["Known for", "Awards"] },
  designer: { n: "Card and board game designers", count: 101, min: 3, person: 1, f: ["Notable work", "Awards"] },
  magician: { n: "Magicians and card tricksters", count: 81, min: 10, person: 1, f: ["Known for", "Awards"] }
};
