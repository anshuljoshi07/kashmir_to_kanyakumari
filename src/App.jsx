import { useState } from "react";
import { IndiaMap } from "./components/IndiaMap";

const BASE_URL = import.meta.env.BASE_URL || "/";
const getImagePath = (path) => `${BASE_URL}${path}`;

const GEMS = [
  {
    id: 1,
    name: "Gurez Valley",
    state: "Jammu & Kashmir",
    tagline: "The Forgotten Eden Near the Line of Control",
    desc: "A snow-capped valley sealed from the world for decades due to its proximity to the Line of Control. Wooden Dard-tribe houses dot meadows along the crystalline Kishanganga River. Almost no tourists, no Wi-Fi — just the sound of wind and water.",
    unusual: "You need an Inner Line Permit and share the valley with the Indian Army. Habba Khatoon Peak — named after a tragic 16th-century Kashmiri poetess — watches over you like a goddess.",
    bestTime: "Jun – Sep",
    rating: 9.8,
    vibe: "Surreal Solitude",
    emoji: "🏔️",
    color: "#3b6fa0",
  },
  {
    id: 2,
    name: "Phugtal Monastery",
    state: "Zanskar, Ladakh",
    tagline: "The Honeycomb Monastery in a Cliff Cave",
    desc: "A 12th-century Buddhist monastery built INSIDE a cave on a sheer cliff face above the Tsarap River gorge. It looks like a wasp's nest fused with a medieval fortress. 70 monks live here in near-total isolation.",
    unusual: "Until very recently reachable only on foot — supplies came by mule or via the frozen Zanskar River in winter. Looks like it belongs on another planet.",
    bestTime: "Jun – Oct",
    rating: 9.9,
    vibe: "Otherworldly",
    emoji: "🕌",
    color: "#8b5e3c",
  },
  {
    id: 3,
    name: "Ziro Valley",
    state: "Arunachal Pradesh",
    tagline: "Rice Fields, Nose Plugs & Indie Music",
    desc: "A UNESCO tentative World Heritage Site where the Apatani tribe live among impossibly green rice paddies in a valley ringed by pine-clad hills. Women traditionally wore large nose plugs as a beauty deterrent from rivals. The Ziro Music Festival brings indie bands to this surreal highland.",
    unusual: "The Apatani cultural landscape — terraced paddy cultivation without bunds, integrated pisciculture — is an ancient agricultural genius. Faces tattooed, noses plugged, world unchanged for centuries.",
    bestTime: "Mar – Oct",
    rating: 9.6,
    vibe: "Tribal Dreamscape",
    emoji: "🌾",
    color: "#4a7c59",
  },
  {
    id: 4,
    name: "Lonar Crater Lake",
    state: "Maharashtra",
    tagline: "A 52,000-Year-Old Meteorite Impact Turned Alkaline Lake",
    desc: "A Martian-looking crater lake formed when a meteorite struck Earth 52,000 years ago — the only such hypervelocity impact crater in basaltic rock on Earth. The water is BOTH saline AND alkaline simultaneously, a scientific rarity. Temples and forests ring the rim.",
    unusual: "NASA scientists study this lake as an analogue for Mars. The water is a ghostly greenish-pink. Ancient temples sit at the crater rim seemingly placed there to worship the void.",
    bestTime: "Oct – Mar",
    rating: 9.4,
    vibe: "Martian India",
    emoji: "☄️",
    color: "#8b5e9c",
  },
  {
    id: 5,
    name: "Mawlynnong",
    state: "Meghalaya",
    tagline: "Asia's Cleanest Village with Living Root Bridges",
    desc: "A village in the Khasi Hills that shamed every city in Asia with its cleanliness — bamboo dustbins on every corner, cobblestone lanes, zero plastic. Nearby are living root bridges grown over 500 years by training rubber tree roots across rivers.",
    unusual: "The living root bridges are essentially living architecture — they GROW stronger every year. The village also has a sky walk over the tree canopy. Life here runs on a matrilineal system.",
    bestTime: "Oct – Apr",
    rating: 9.2,
    vibe: "Magical Realism",
    emoji: "🌿",
    color: "#2d6a4f",
  },
  {
    id: 6,
    name: "Sandakphu",
    state: "West Bengal / Nepal Border",
    tagline: "Where Four Himalayan Giants Bow Before You",
    desc: "At 3,636m on the Singalila Ridge, this is the only place on Earth where you can see Everest, Kanchenjunga, Lhotse, and Makalu all at once — four of the world's five highest peaks in one panoramic sweep. Accessible only by trek or legendary Land Rovers.",
    unusual: "The trekking route passes through Nepal seamlessly — no border check, no visa. You sleep in villages straddling two countries. The red rhododendron forest blooms in April like a hallucination.",
    bestTime: "Apr – May, Oct – Dec",
    rating: 9.5,
    vibe: "Summit of the Gods",
    emoji: "🗻",
    color: "#5c6bc0",
  },
  {
    id: 7,
    name: "Unakoti",
    state: "Tripura",
    tagline: "The Angkor Wat of Northeast India — Still Unknown",
    desc: "A 7th–9th century rock-carved site in the jungle where millions of figures of Shiva and other deities were carved directly into cliffs and boulders. The name means 'one less than a crore' — legend says 9,999,999 gods came here. Almost no tourists have heard of it.",
    unusual: "A 30-foot Shiva head emerges from a hillside surrounded by jungle. Legend says the gods turned to stone overnight and were abandoned. The scale rivals Angkor Wat but receives 1/1000th the visitors.",
    bestTime: "Oct – Mar",
    rating: 9.3,
    vibe: "Forgotten Kingdom",
    emoji: "⛩️",
    color: "#b5451b",
  },
  {
    id: 8,
    name: "Gandikota",
    state: "Andhra Pradesh",
    tagline: "India's Grand Canyon — Virtually Unknown",
    desc: "A 14th-century fort perched above a dramatic gorge cut by the Penna River through red sandstone cliffs — India's answer to the Grand Canyon. You can camp inside the fort walls under stars, wake to canyon mist, and find almost no one else around.",
    unusual: "Unlike the American Grand Canyon, you can camp INSIDE a medieval fort on the canyon edge. Local village, old mosque, crumbling temples — all within the fort. Entry is free.",
    bestTime: "Oct – Feb",
    rating: 9.1,
    vibe: "Desert Fortress Drama",
    emoji: "🏜️",
    color: "#c77c3a",
  },
  {
    id: 9,
    name: "Chandipur Beach",
    state: "Odisha",
    tagline: "The Hide-and-Seek Sea — Vanishes Twice a Day",
    desc: "The sea literally disappears. Twice a day, tides recede up to 5km revealing the ocean floor — you can WALK into what was open sea minutes ago. Horseshoe crabs, sand dollars, and strange sea creatures are left behind on the exposed seabed.",
    unusual: "Children chase the retreating sea, then sprint back as it rushes in. The beach can be a kilometre wide or nonexistent depending on the hour. One of Earth's most dramatic tidal phenomena.",
    bestTime: "Oct – Feb",
    rating: 8.9,
    vibe: "Impossible Beach",
    emoji: "🌊",
    color: "#1a7aa1",
  },
  {
    id: 10,
    name: "Dhanushkodi",
    state: "Tamil Nadu",
    tagline: "Ghost Town at the Edge of India — Where Oceans Collide",
    desc: "A town swallowed by a 1964 cyclone that killed 1,800 people overnight. The ruins still stand — a ghost railway station, collapsed houses, a church with no roof. At the very tip, the Bay of Bengal and Indian Ocean visibly meet in a turbulent line. Sri Lanka is 18km away.",
    unusual: "Declared 'uninhabitable' by the government. The sea churns where two oceans wrestle. Locals say Lord Rama stood here before building his bridge. You can see it in the water — Adam's Bridge, the ancient land-link to Lanka.",
    bestTime: "Oct – Mar",
    rating: 9.0,
    vibe: "Apocalyptic Sacred",
    emoji: "👻",
    color: "#7b5e7b",
  },
  {
    id: 11,
    name: "Dzukou Valley",
    state: "Nagaland / Manipur",
    tagline: "The Valley of Flowers at the Roof of the Northeast",
    desc: "Hidden between Nagaland and Manipur at 2,400m, this valley erupts in a biblical bloom of Dzukou lilies in monsoon — flowers found nowhere else on Earth. Trekkers camp in bamboo huts above the clouds, completely alone in a world of undulating green hills.",
    unusual: "The Dzukou lily is endemic — it exists only here. In winter the valley is draped in snow. There is no road, no phone signal, just a 2-hour trek through increasingly dramatic ridgelines.",
    bestTime: "Jun – Sep (flowers), Dec – Feb (snow)",
    rating: 9.7,
    vibe: "Endemic Paradise",
    emoji: "🌸",
    color: "#7fb069",
  },
  {
    id: 12,
    name: "Dholavira",
    state: "Gujarat (Rann of Kutch)",
    tagline: "A 5,000-Year-Old City in a Salt Desert",
    desc: "An ancient Harappan city on an island in the white Rann of Kutch — a UNESCO World Heritage Site that most Indians have never heard of. Sophisticated water management, a signboard in an unknown script, and 5,000-year-old urban planning sit in a bone-dry white desert.",
    unusual: "The Harappans here had an elaborate storm water harvesting system 5,000 years ago that modern engineers still marvel at. You reach it via a causeway that disappears under water in monsoon.",
    bestTime: "Oct – Feb",
    rating: 9.2,
    vibe: "Lost Civilization",
    emoji: "🏛️",
    color: "#c4a24b",
  },
];

const ITINERARIES = [
  {
    id: 1,
    title: "The Mystic Spine",
    subtitle: "Ancient Civilizations & Sacred Gorges",
    duration: "~25 days",
    theme: "History + Geology + Desert",
    color: "#c77c3a",
    accent: "#f4a261",
    stops: [
      { name: "Srinagar / Gurez Valley", state: "J&K", note: "Take a night bus from Srinagar to Gurez via Bandipora — dawn reveals the valley in mist", coordinates: [185, 75], travelTime: "Start", image: "images/gurez_valley.png" },
      { name: "Jammu", state: "J&K", note: "Overnight train to Delhi (Jammu Tawi – Hazrat Nizamuddin Express)", coordinates: [185, 125], travelTime: "12 hrs (Mountain Bus)", image: "images/gurez_valley.png" },
      { name: "Delhi → Jhansi", state: "UP", note: "Night train — Shatabdi or Bhopal Express. Skip Delhi, sleep through it", coordinates: [220, 205], travelTime: "10 hrs (Jammu Tawi Express)", image: "images/spiti_valley.png" },
      { name: "Orchha", state: "MP", note: "Short bus from Jhansi. Fort-temples rising from the Betwa River — underrated Mughal-Rajput masterpiece", coordinates: [246, 282], travelTime: "4.5 hrs (Shatabdi Express)", image: "images/hampi.png" },
      { name: "Dholavira", state: "Gujarat", note: "Night train Jhansi → Bhuj, then shared jeep. A 5,000-year-old city in salt desert", coordinates: [108, 305], travelTime: "18 hrs (Intercity Train)", image: "images/jaisalmer.png" },
      { name: "Lonar Crater", state: "Maharashtra", note: "Bus to Aurangabad, then to Lonar. A Martian lake in a meteorite crater", coordinates: [205, 410], travelTime: "14 hrs (Sleeper Bus)", image: "images/varkala.png" },
      { name: "Gandikota", state: "Andhra Pradesh", note: "Night train to Kurnool, then bus. India's unknown Grand Canyon", coordinates: [202, 532], travelTime: "16 hrs (Train & Jeep)", image: "images/jaisalmer.png" },
      { name: "Hampi", state: "Karnataka", note: "Bus via Bellary. Boulders and ruins under a tangerine sky", coordinates: [182, 510], travelTime: "6 hrs (Local Bus)", image: "images/hampi.png" },
      { name: "Kanyakumari", state: "Tamil Nadu", note: "Overnight train from Hospet → Kanyakumari via Bangalore. Three oceans at dawn.", coordinates: [184, 665], travelTime: "18 hrs (Hampi Express)", image: "images/varkala.png" },
    ],
  },
  {
    id: 2,
    title: "The Wild Northeast Arc",
    subtitle: "Tribal Valleys, Living Bridges & Jungle Ruins",
    duration: "~30 days",
    theme: "Tribal + Jungle + Rivers",
    color: "#2d6a4f",
    accent: "#52b788",
    stops: [
      { name: "Srinagar", state: "J&K", note: "Start at Dal Lake, take a night bus south toward Jammu", coordinates: [185, 75], travelTime: "Start", image: "images/gurez_valley.png" },
      { name: "Siliguri / Sandakphu", state: "West Bengal", note: "Train to NJP, then shared jeep to Maneybhanjang. Trek to Sandakphu — see Everest at dawn", coordinates: [418, 275], travelTime: "36 hrs (Long-distance Train)", image: "images/gurez_valley.png" },
      { name: "Majuli Island", state: "Assam", note: "Night train to Jorhat, ferry to world's largest river island", coordinates: [560, 238], travelTime: "12 hrs (Train & Ferry)", image: "images/ziro_valley.png" },
      { name: "Ziro Valley", state: "Arunachal Pradesh", note: "Bus via Itanagar. Apatani tribe, bamboo houses, endless green", coordinates: [572, 222], travelTime: "6 hrs (Hill Sumo)", image: "images/ziro_valley.png" },
      { name: "Dzukou Valley", state: "Nagaland", note: "Bus to Kohima, then trek. Camp above the cloud in a sea of lilies", coordinates: [578, 265], travelTime: "8 hrs (Nagaland Sumo)", image: "images/ziro_valley.png" },
      { name: "Unakoti", state: "Tripura", note: "Long bus to Agartala, then north. Cliff-carved gods in the jungle", coordinates: [468, 290], travelTime: "14 hrs (Bus & Jeep)", image: "images/hampi.png" },
      { name: "Mawlynnong", state: "Meghalaya", note: "Bus via Shillong. Asia's cleanest village & living root bridges", coordinates: [452, 292], travelTime: "8 hrs (Shillong Bus)", image: "images/ziro_valley.png" },
      { name: "Kolkata → Chennai", state: "Multiple", note: "Howrah to Chennai overnight train (Coromandel Express — iconic)", coordinates: [412, 335], travelTime: "18 hrs (Coromandel Express)", image: "images/hampi.png" },
      { name: "Kanyakumari", state: "Tamil Nadu", note: "Train from Chennai. The very end of India. Three seas.", coordinates: [184, 665], travelTime: "12 hrs (Ananthapuri Express)", image: "images/varkala.png" },
    ],
  },
  {
    id: 3,
    title: "The Ghost Coast",
    subtitle: "Abandoned Towns, Vanishing Seas & Crater Lakes",
    duration: "~22 days",
    theme: "Mystery + Coast + Geology",
    color: "#6b4e71",
    accent: "#b48be4",
    stops: [
      { name: "Gurez Valley", state: "J&K", note: "Bus from Srinagar to Bandipora — a valley sealed by snow most of the year", coordinates: [185, 75], travelTime: "Start", image: "images/gurez_valley.png" },
      { name: "Chandipur Beach", state: "Odisha", note: "Train via Delhi to Balasore. The sea that disappears and reappears twice daily", coordinates: [372, 375], travelTime: "36 hrs (Train Connection)", image: "images/varkala.png" },
      { name: "Puri / Chilika Lake", state: "Odisha", note: "Bus south. Chilika — Asia's largest brackish lake, pink flamingos & Irrawaddy dolphins", coordinates: [348, 410], travelTime: "3.5 hrs (Local Train)", image: "images/varkala.png" },
      { name: "Lonar Crater", state: "Maharashtra", note: "Train to Aurangabad, bus to Lonar. Martian alkaline lake", coordinates: [205, 410], travelTime: "22 hrs (Connecting Trains)", image: "images/varkala.png" },
      { name: "Shani Shingnapur", state: "Maharashtra", note: "Bus from Aurangabad. Village with no doors — no theft in 300 years", coordinates: [185, 420], travelTime: "4 hrs (State Bus)", image: "images/jaisalmer.png" },
      { name: "Gokarna", state: "Karnataka", note: "Night train to Gokarna Road station. Cliffs, caves, uncrowded beaches", coordinates: [156, 528], travelTime: "14 hrs (Sleeper Bus)", image: "images/varkala.png" },
      { name: "Varkala", state: "Kerala", note: "Bus south. Red cliff beaches, ayurvedic spa culture", coordinates: [164, 638], travelTime: "11 hrs (Netravati Express)", image: "images/varkala.png" },
      { name: "Dhanushkodi", state: "Tamil Nadu", note: "Bus via Madurai to Rameswaram, then jeep to ghost town at land's end", coordinates: [218, 650], travelTime: "8 hrs (Train & local Jeep)", image: "images/varkala.png" },
      { name: "Kanyakumari", state: "Tamil Nadu", note: "Bus along coast. Sunrise where three oceans meet.", coordinates: [184, 665], travelTime: "4 hrs (Coastal Bus)", image: "images/varkala.png" },
    ],
  },
  {
    id: 4,
    title: "The Himalayan Monastery Trail",
    subtitle: "Caves, Cliffs & Mountain Monks",
    duration: "~28 days",
    theme: "Spiritual + High Altitude + Adventure",
    color: "#8b5e3c",
    accent: "#f4a261",
    stops: [
      { name: "Phugtal Monastery", state: "Zanskar, Ladakh", note: "Bus from Leh to Padum (2 days via Kargil), then hike. A monastery fused into a cave cliff", coordinates: [228, 90], travelTime: "Start", image: "images/spiti_valley.png" },
      { name: "Chopta / Tungnath", state: "Uttarakhand", note: "Night bus to Rishikesh then Ukhimath. World's highest Shiva temple amid rhododendrons", coordinates: [248, 160], travelTime: "24 hrs (Padum & Rishikesh Sumos)", image: "images/gurez_valley.png" },
      { name: "Khajuraho", state: "Madhya Pradesh", note: "Night train to Jhansi, bus to Khajuraho. Erotic tantric temples in a small town", coordinates: [268, 275], travelTime: "16 hrs (Night Train)", image: "images/hampi.png" },
      { name: "Orchha", state: "MP", note: "Bus back to Jhansi. Cenotaphs and riverside palaces", coordinates: [246, 282], travelTime: "4 hrs (Regional Bus)", image: "images/hampi.png" },
      { name: "Lepakshi Temple", state: "Andhra Pradesh", note: "Train to Bangalore, bus to Lepakshi. A pillar that hangs in mid-air since the 16th century", coordinates: [202, 538], travelTime: "20 hrs (Karnataka Express)", image: "images/hampi.png" },
      { name: "Hampi", state: "Karnataka", note: "Bus from Bangalore. A kingdom of boulders, temples and history", coordinates: [182, 510], travelTime: "6 hrs (Regional Train)", image: "images/hampi.png" },
      { name: "Chikmagalur", state: "Karnataka", note: "Bus via Hassan. India's coffee heartland, misty peaks, Baba Budan Hills", coordinates: [168, 555], travelTime: "7 hrs (Local Bus)", image: "images/ziro_valley.png" },
      { name: "Vagamon", state: "Kerala", note: "Bus via Periyar. Meadows in the clouds, completely off-radar", coordinates: [172, 615], travelTime: "9 hrs (Western Ghats Bus)", image: "images/ziro_valley.png" },
      { name: "Kanyakumari", state: "Tamil Nadu", note: "Night bus from Trivandrum. Land's end.", coordinates: [184, 665], travelTime: "6 hrs (Local Train)", image: "images/varkala.png" },
    ],
  },
  {
    id: 5,
    title: "The Salt & Sand Corridor",
    subtitle: "White Deserts, Ruins & Tribal Ghosts",
    duration: "~26 days",
    theme: "Desert + Archaeology + Edge Cases",
    color: "#c4a24b",
    accent: "#ffd166",
    stops: [
      { name: "Srinagar / Gurez Valley", state: "J&K", note: "Night bus into Gurez. The valley that time forgot", coordinates: [185, 75], travelTime: "Start", image: "images/gurez_valley.png" },
      { name: "Amritsar", state: "Punjab", note: "Night bus south. Golden Temple at 4am — uncrowded, spiritual, overwhelming", coordinates: [180, 150], travelTime: "18 hrs (Jammu Bus & Train)", image: "images/hampi.png" },
      { name: "Bikaner / Khimsar Dunes", state: "Rajasthan", note: "Bus via Jodhpur. Khimsar — unknown golden dunes, no crowds, camel shadows at sunset", coordinates: [135, 232], travelTime: "8 hrs (Rajasthan Sleeper)", image: "images/jaisalmer.png" },
      { name: "Dholavira", state: "Gujarat", note: "Bus to Bhuj, then shared jeep to salt desert island. 5,000-year-old city", coordinates: [108, 305], travelTime: "16 hrs (Express Train & Jeep)", image: "images/jaisalmer.png" },
      { name: "Rann of Kutch (Dhordo)", state: "Gujarat", note: "Salt white horizon to the edge of the world. Full moon night is surreal", coordinates: [95, 310], travelTime: "4 hrs (Local Taxi)", image: "images/jaisalmer.png" },
      { name: "Gandikota", state: "Andhra Pradesh", note: "Train from Bhuj to Kurnool via Ahmedabad, then bus. India's Grand Canyon fort", coordinates: [202, 532], travelTime: "24 hrs (Long-haul Trains)", image: "images/jaisalmer.png" },
      { name: "Dhanushkodi", state: "Tamil Nadu", note: "Train to Rameswaram. Ghost town, two oceans, Sri Lanka 18km away", coordinates: [218, 650], travelTime: "12 hrs (Madurai Sleeper)", image: "images/varkala.png" },
      { name: "Kanyakumari", state: "Tamil Nadu", note: "Bus along coast. Sunrise at the edge of the subcontinent.", coordinates: [184, 665], travelTime: "4 hrs (Coastal Bus)", image: "images/varkala.png" },
    ],
  },
];

const StarRating = ({ rating }) => {
  const stars = Math.round(rating / 2);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
      <div style={{ display: "flex", gap: "2px" }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            style={{
              color: i <= stars ? "var(--color-gold)" : "#222230",
              fontSize: "15px",
              textShadow: i <= stars ? "0 0 10px rgba(196,162,75,0.4)" : "none",
            }}
          >
            ★
          </span>
        ))}
      </div>
      <span
        style={{
          color: "var(--color-gold)",
          fontWeight: "700",
          fontSize: "13px",
          fontFamily: "var(--font-display)",
          marginLeft: "4px",
          letterSpacing: "0.05em",
        }}
      >
        {rating} / 10
      </span>
    </div>
  );
};

// Detailed interactive India map handles coordinates and boundaries.

export default function App() {
  const [view, setView] = useState("itineraries"); // default page is itineraries (Mystical Routes)
  const [selected, setSelected] = useState(null);
  const [activeItin, setActiveItin] = useState(0);
  const [hoveredGem, setHoveredGem] = useState(null);
  const [activeStopIndex, setActiveStopIndex] = useState(0);

  const gem = selected !== null ? GEMS[selected] : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="glow-bg" />

      {/* Header */}
      <header
        style={{
          padding: "50px 24px 32px",
          textAlign: "center",
          borderBottom: "1px solid var(--border-color)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ position: "relative" }}>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "0.4em",
              color: "var(--color-gold)",
              textTransform: "uppercase",
              marginBottom: "16px",
              textShadow: "0 0 12px rgba(196,162,75,0.2)",
            }}
          >
            — The Unknown Subcontinent —
          </div>
          <h1
            style={{
              fontSize: "clamp(32px, 5.5vw, 62px)",
              fontFamily: "var(--font-serif)",
              fontWeight: "normal",
              margin: "0 0 12px",
              lineHeight: "1.05",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            Hidden. Stunning. Forgotten.
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
              maxWidth: "520px",
              margin: "0 auto 32px",
              lineHeight: "1.7",
              fontWeight: "300",
            }}
          >
            Places that will shatter your idea of what India looks like. Highly rated, meticulously mapped, and routed by bus & train from Kashmir to Kanyakumari.
          </p>

          {/* Elegant Tab Navigation */}
          <div
            style={{
              display: "inline-flex",
              background: "rgba(14,14,22,0.8)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border-color)",
              padding: "4px",
              borderRadius: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            }}
          >
            <button
              id="tab-gems"
              onClick={() => {
                setView("gems");
                setSelected(null);
              }}
              className="btn-tab"
              style={{
                padding: "10px 24px",
                background: view === "gems" ? "var(--color-gold)" : "transparent",
                color: view === "gems" ? "#000000" : "var(--text-secondary)",
                border: "none",
                borderRadius: "9px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.08em",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              Hidden Gems
            </button>
            <button
              id="tab-itineraries"
              onClick={() => {
                setView("itineraries");
                setSelected(null);
              }}
              className="btn-tab"
              style={{
                padding: "10px 24px",
                background: view === "itineraries" ? "var(--color-gold)" : "transparent",
                color: view === "itineraries" ? "#000000" : "var(--text-secondary)",
                border: "none",
                borderRadius: "9px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.08em",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              Mystical Routes
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, position: "relative", zIndex: 1 }}>
        {/* GEMS VIEW */}
        {view === "gems" && !gem && (
          <div
            className="animate-fade-in"
            style={{
              padding: "40px 24px 60px",
              maxWidth: "1160px",
              margin: "0 auto",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "11px",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                Click a destination to unveil its secrets
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              {GEMS.map((g, i) => {
                const isHovered = hoveredGem === i;
                return (
                  <div
                    key={g.id}
                    id={`gem-card-${g.id}`}
                    onClick={() => setSelected(i)}
                    onMouseEnter={() => setHoveredGem(i)}
                    onMouseLeave={() => setHoveredGem(null)}
                    className="glass-panel"
                    style={{
                      borderRadius: "16px",
                      padding: "24px",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                      borderColor: isHovered ? g.color : "var(--border-color)",
                      transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                      boxShadow: isHovered
                        ? `0 12px 30px rgba(0,0,0,0.7), 0 0 30px ${g.color}15`
                        : "var(--shadow-md)",
                    }}
                  >
                    {/* Glowing radial backdrop inside card */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        width: "120px",
                        height: "120px",
                        background: `radial-gradient(circle at 100% 0%, ${g.color}22 0%, transparent 70%)`,
                        opacity: isHovered ? 1 : 0.6,
                        transition: "opacity 0.3s ease",
                      }}
                    />

                    {/* Vibe & Emoji Header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "16px",
                      }}
                    >
                      <span style={{ fontSize: "32px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>
                        {g.emoji}
                      </span>
                      <div
                        style={{
                          background: `${g.color}15`,
                          border: `1px solid ${g.color}35`,
                          borderRadius: "20px",
                          padding: "4px 12px",
                          fontSize: "10px",
                          fontWeight: "700",
                          fontFamily: "var(--font-display)",
                          color: g.color,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {g.vibe}
                      </div>
                    </div>

                    <h3
                      style={{
                        margin: "0 0 4px",
                        fontSize: "20px",
                        fontFamily: "var(--font-display)",
                        fontWeight: "500",
                        color: "#ffffff",
                      }}
                    >
                      {g.name}
                    </h3>
                    <div
                      style={{
                        color: "var(--color-gold)",
                        fontFamily: "var(--font-sans)",
                        fontWeight: "500",
                        fontSize: "11px",
                        letterSpacing: "0.1em",
                        marginBottom: "14px",
                        textTransform: "uppercase",
                      }}
                    >
                      {g.state}
                    </div>

                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "13px",
                        lineHeight: "1.65",
                        margin: "0 0 20px",
                        fontWeight: "300",
                      }}
                    >
                      {g.tagline}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingTop: "14px",
                        borderTop: "1px solid rgba(255,255,255,0.03)",
                      }}
                    >
                      <StarRating rating={g.rating} />
                      <span
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "11px",
                          fontWeight: "500",
                          letterSpacing: "0.05em",
                          fontFamily: "var(--font-display)",
                        }}
                      >
                        {g.bestTime}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* GEM DETAIL VIEW */}
        {view === "gems" && gem && (
          <div
            className="animate-fade-in"
            style={{
              padding: "32px 24px 60px",
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            {/* Back Button */}
            <button
              id="back-button"
              onClick={() => setSelected(null)}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
                padding: "8px 18px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "12px",
                marginBottom: "24px",
                fontFamily: "var(--font-display)",
                letterSpacing: "0.05em",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-gold)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              ← Back to Overview
            </button>

            <div
              className="glass-panel"
              style={{
                borderWidth: "1.5px",
                borderColor: gem.color,
                borderRadius: "24px",
                padding: "36px",
                position: "relative",
                overflow: "hidden",
                boxShadow: `0 30px 70px rgba(0,0,0,0.8), 0 0 60px ${gem.color}15`,
              }}
            >
              {/* Dynamic Glow Layer */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "250px",
                  height: "250px",
                  background: `radial-gradient(circle at 100% 0%, ${gem.color}25 0%, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "28px",
                  flexWrap: "wrap",
                  gap: "20px",
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: "52px",
                      display: "block",
                      marginBottom: "8px",
                      filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))",
                    }}
                  >
                    {gem.emoji}
                  </span>
                  <h2
                    style={{
                      margin: "0 0 4px",
                      fontSize: "36px",
                      fontFamily: "var(--font-display)",
                      fontWeight: "600",
                      color: "#ffffff",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {gem.name}
                  </h2>
                  <div
                    style={{
                      color: "var(--color-gold)",
                      fontSize: "12px",
                      fontWeight: "700",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {gem.state}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      background: `${gem.color}22`,
                      border: `1px solid ${gem.color}66`,
                      borderRadius: "20px",
                      padding: "6px 16px",
                      fontSize: "11px",
                      fontWeight: "700",
                      color: gem.color,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: "12px",
                      display: "inline-block",
                    }}
                  >
                    {gem.vibe}
                  </div>
                  <StarRating rating={gem.rating} />
                  <div
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "12px",
                      marginTop: "6px",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    Best: <span style={{ color: "#ffffff", fontWeight: "600" }}>{gem.bestTime}</span>
                  </div>
                </div>
              </div>

              {/* Beautiful Tagline Quote */}
              <div
                style={{
                  fontSize: "18px",
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  color: "var(--color-gold)",
                  borderLeft: `3px solid ${gem.color}`,
                  paddingLeft: "20px",
                  marginBottom: "28px",
                  lineHeight: "1.6",
                }}
              >
                "{gem.tagline}"
              </div>

              {/* Main Narrative */}
              <div
                style={{
                  color: "#d0d0e0",
                  lineHeight: "1.85",
                  fontSize: "15px",
                  fontWeight: "300",
                  marginBottom: "32px",
                }}
              >
                {gem.desc}
              </div>

              {/* Highlight Info Box */}
              <div
                style={{
                  background: "rgba(5, 5, 8, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.04)",
                  borderRadius: "14px",
                  padding: "24px",
                  boxShadow: "inset 0 2px 10px rgba(0,0,0,0.5)",
                }}
              >
                <div
                  style={{
                    color: gem.color,
                    fontSize: "11px",
                    fontWeight: "700",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                    fontFamily: "var(--font-sans)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "14px" }}>✦</span> Why It's Unusual & Rare
                </div>
                <div
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: "1.75",
                    fontSize: "13.5px",
                    fontWeight: "300",
                  }}
                >
                  {gem.unusual}
                </div>
              </div>

              {/* Prev / Next controls */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "32px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(255,255,255,0.03)",
                }}
              >
                <button
                  id="prev-button"
                  onClick={() => (selected > 0 ? setSelected(selected - 1) : null)}
                  disabled={selected === 0}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.06)",
                    color: selected === 0 ? "rgba(255,255,255,0.1)" : "var(--text-secondary)",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: selected === 0 ? "default" : "pointer",
                    fontSize: "12px",
                    fontFamily: "var(--font-display)",
                    fontWeight: "600",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (selected > 0) e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  }}
                >
                  ← Previous Place
                </button>
                <button
                  id="next-button"
                  onClick={() => (selected < GEMS.length - 1 ? setSelected(selected + 1) : null)}
                  disabled={selected === GEMS.length - 1}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.06)",
                    color: selected === GEMS.length - 1 ? "rgba(255,255,255,0.1)" : "var(--text-secondary)",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: selected === GEMS.length - 1 ? "default" : "pointer",
                    fontSize: "12px",
                    fontFamily: "var(--font-display)",
                    fontWeight: "600",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (selected < GEMS.length - 1) e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  }}
                >
                  Next Place →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ITINERARIES VIEW */}
        {view === "itineraries" && (
          <div
            className="animate-fade-in"
            style={{
              padding: "32px 24px 60px",
              maxWidth: "1080px",
              margin: "0 auto",
            }}
          >
            {/* Itinerary Tab Buttons */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                overflowX: "auto",
                paddingBottom: "8px",
                marginBottom: "36px",
                scrollbarWidth: "thin",
              }}
            >
              {ITINERARIES.map((itin, i) => {
                const isActive = activeItin === i;
                return (
                  <button
                    key={itin.id}
                    id={`itin-tab-${i}`}
                    onClick={() => {
                      setActiveItin(i);
                      setActiveStopIndex(0);
                    }}
                    style={{
                      flexShrink: 0,
                      padding: "12px 20px",
                      background: isActive ? itin.color : "rgba(14, 14, 22, 0.4)",
                      color: isActive ? "#ffffff" : "var(--text-secondary)",
                      border: `1px solid ${isActive ? itin.color : "var(--border-color)"}`,
                      borderRadius: "10px",
                      cursor: "pointer",
                      fontSize: "12.5px",
                      fontWeight: isActive ? "700" : "500",
                      fontFamily: "var(--font-display)",
                      whiteSpace: "nowrap",
                      boxShadow: isActive ? `0 8px 24px ${itin.color}25` : "none",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.borderColor = "var(--border-color)";
                    }}
                  >
                    {i + 1}. {itin.title}
                  </button>
                );
              })}
            </div>

            {/* Split Itinerary Dashboard */}
            {(() => {
              const itin = ITINERARIES[activeItin];
              const selectedStop = itin.stops[activeStopIndex];

              return (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "32px",
                    alignItems: "start",
                  }}
                  className="responsive-grid"
                >
                  {/* Left Column: Route Details & Stops */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    {/* Header Panel */}
                    <div
                      className="glass-panel"
                      style={{
                        borderRadius: "18px",
                        padding: "28px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: "3px",
                          background: `linear-gradient(90deg, ${itin.color}, ${itin.accent})`,
                        }}
                      />
                      <div
                        style={{
                          color: "var(--color-gold)",
                          fontSize: "10px",
                          fontWeight: "700",
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          marginBottom: "8px",
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        Kashmir → Kanyakumari — Route {activeItin + 1}
                      </div>
                      <h2
                        style={{
                          margin: "0 0 6px",
                          fontSize: "24px",
                          fontFamily: "var(--font-display)",
                          fontWeight: "600",
                          color: "#ffffff",
                        }}
                      >
                        {itin.title}
                      </h2>
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "14px",
                          fontWeight: "300",
                          lineHeight: "1.5",
                          marginBottom: "20px",
                        }}
                      >
                        {itin.subtitle}
                      </p>

                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "18px" }}>
                        <div
                          style={{
                            background: `${itin.color}15`,
                            border: `1px solid ${itin.color}35`,
                            borderRadius: "20px",
                            padding: "5px 12px",
                            fontSize: "10.5px",
                            fontWeight: "700",
                            color: itin.color,
                            letterSpacing: "0.02em",
                          }}
                        >
                          ⏱ {itin.duration}
                        </div>
                        <div
                          style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderRadius: "20px",
                            padding: "5px 12px",
                            fontSize: "10.5px",
                            color: "var(--text-secondary)",
                          }}
                        >
                          🚌 Bus & Train Only
                        </div>
                        <div
                          style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderRadius: "20px",
                            padding: "5px 12px",
                            fontSize: "10.5px",
                            color: "var(--text-secondary)",
                          }}
                        >
                          🌙 Night Travel
                        </div>
                      </div>

                      <div
                        style={{
                          background: "rgba(0, 0, 0, 0.4)",
                          borderRadius: "10px",
                          padding: "14px 18px",
                          borderLeft: `3px solid ${itin.color}`,
                        }}
                      >
                        <span
                          style={{
                            color: "var(--text-muted)",
                            fontSize: "10px",
                            fontWeight: "700",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            fontFamily: "var(--font-sans)",
                          }}
                        >
                          Theme:{" "}
                        </span>
                        <span
                          style={{
                            color: itin.accent,
                            fontSize: "13px",
                            fontWeight: "500",
                            fontFamily: "var(--font-display)",
                          }}
                        >
                          {itin.theme}
                        </span>
                      </div>
                    </div>

                    {/* Timeline stops card */}
                    <div
                      className="glass-panel"
                      style={{
                        borderRadius: "18px",
                        padding: "28px",
                      }}
                    >
                      <div
                        style={{
                          color: "var(--color-gold)",
                          fontSize: "11px",
                          fontWeight: "700",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          marginBottom: "20px",
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        ✦ Journey Timeline & Stops
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        {itin.stops.map((stop, i) => {
                          const isActive = activeStopIndex === i;
                          return (
                            <div
                              key={i}
                              onClick={() => setActiveStopIndex(i)}
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "14px",
                                cursor: "pointer",
                                padding: "8px 12px",
                                borderRadius: "10px",
                                background: isActive ? "rgba(255,255,255,0.02)" : "transparent",
                                border: `1px solid ${isActive ? "rgba(255,255,255,0.05)" : "transparent"}`,
                                transition: "all 0.25s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.01)";
                              }}
                              onMouseLeave={(e) => {
                                if (!isActive) e.currentTarget.style.background = "transparent";
                              }}
                            >
                              <div
                                style={{
                                  minWidth: "24px",
                                  height: "24px",
                                  borderRadius: "50%",
                                  background: isActive ? itin.accent : "rgba(255,255,255,0.04)",
                                  border: `1.5px solid ${isActive ? "#ffffff" : "rgba(255,255,255,0.1)"}`,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "10.5px",
                                  fontWeight: "800",
                                  color: isActive ? "#000000" : "var(--text-secondary)",
                                  marginTop: "2px",
                                  transition: "all 0.25s ease",
                                }}
                              >
                                {i + 1}
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                                  <span
                                    style={{
                                      color: isActive ? "#ffffff" : "var(--text-primary)",
                                      fontWeight: "600",
                                      fontSize: "14.5px",
                                      transition: "all 0.25s ease",
                                    }}
                                  >
                                    {stop.name}
                                  </span>
                                  <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>
                                    — {stop.state}
                                  </span>
                                </div>
                                {isActive && (
                                  <div
                                    style={{
                                      color: "var(--text-secondary)",
                                      fontSize: "12px",
                                      lineHeight: "1.6",
                                      marginTop: "6px",
                                      animation: "fadeIn 0.3s ease forwards",
                                    }}
                                  >
                                    {stop.note}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual SVG Map */}
                  <div
                    className="glass-panel"
                    style={{
                      borderRadius: "18px",
                      padding: "28px",
                      position: "sticky",
                      top: "24px",
                    }}
                  >
                    <div
                      style={{
                        color: "var(--color-gold)",
                        fontSize: "11px",
                        fontWeight: "700",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        marginBottom: "20px",
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      ✦ Subcontinent Map
                    </div>

                    <IndiaMap
                      activeStop={selectedStop}
                      itineraryStops={itin.stops}
                      onStopClick={(stop) => {
                        const idx = itin.stops.findIndex((s) => s.name === stop.name);
                        if (idx !== -1) {
                          setActiveStopIndex(idx);
                        }
                      }}
                    />

                    {/* Active stop spotlight card with stunning image and travel time */}
                    <div
                      className="glass-panel"
                      style={{
                        marginTop: "24px",
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: `1px solid rgba(255,255,255,0.08)`,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                      }}
                    >
                      {/* Destination Spotlight Image Header */}
                      <div style={{ position: "relative", width: "100%", height: "180px", overflow: "hidden" }}>
                        <img
                          src={getImagePath(selectedStop.image)}
                          alt={selectedStop.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            filter: "brightness(0.85) contrast(1.05)",
                            transition: "all 0.5s ease",
                          }}
                          className="hover:scale-105"
                        />
                        {/* Gradient shade */}
                        <div
                          style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "80px",
                            background: "linear-gradient(to top, rgba(14, 14, 22, 1) 0%, rgba(14, 14, 22, 0) 100%)",
                          }}
                        />

                        {/* Estimated Travel Time Overlay Pill */}
                        <div
                          style={{
                            position: "absolute",
                            top: "12px",
                            right: "12px",
                            background: "rgba(15, 23, 42, 0.75)",
                            backdropFilter: "blur(8px)",
                            border: `1px solid rgba(251, 191, 36, 0.4)`,
                            borderRadius: "20px",
                            padding: "4px 12px",
                            fontSize: "11px",
                            fontWeight: "700",
                            color: "var(--color-gold)",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <span>⏱</span>
                          <span>{selectedStop.travelTime}</span>
                        </div>

                        <div
                          style={{
                            position: "absolute",
                            bottom: "12px",
                            left: "16px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "10px",
                              fontWeight: "700",
                              fontFamily: "var(--font-sans)",
                              color: itin.accent,
                              textTransform: "uppercase",
                              letterSpacing: "0.15em",
                            }}
                          >
                            Stop {activeStopIndex + 1} Spotlight
                          </span>
                          <h3
                            style={{
                              fontSize: "20px",
                              fontWeight: "600",
                              fontFamily: "var(--font-display)",
                              color: "#ffffff",
                              margin: "2px 0 0",
                              textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                            }}
                          >
                            {selectedStop.name}
                          </h3>
                        </div>
                      </div>

                      {/* Content panel */}
                      <div style={{ padding: "16px 20px" }}>
                        <div
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "13px",
                            lineHeight: "1.6",
                            fontWeight: "300",
                          }}
                        >
                          {selectedStop.note}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "50px 24px",
          borderTop: "1px solid var(--border-color)",
          position: "relative",
          zIndex: 1,
          background: "#050508",
        }}
      >
        <div
          style={{
            color: "var(--text-muted)",
            fontSize: "11px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            fontFamily: "var(--font-sans)",
            fontWeight: "500",
            marginBottom: "12px",
          }}
        >
          India — 1.4 Billion People. Infinite Unknowns.
        </div>
        <div style={{ color: "rgba(255,255,255,0.15)", fontSize: "12px" }}>
          Crafted for high-altitude explorers and off-grid wanderers.
        </div>
      </footer>

      {/* Add Custom Style Rule for responsive grids inside component */}
      <style>{`
        @media (max-width: 860px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
