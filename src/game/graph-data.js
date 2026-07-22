// ═══════════════════════════════════════════════════════════════
// World History Graph Database — Nodes & Edges
// This is the data layer. The schema (types, helpers) lives in
// knowledge-graph.js which imports from this file.
// ═══════════════════════════════════════════════════════════════

export const EXTRA_NODES = [
  // ── Figures ──────────────────────────────────────────────────
  { id: 'khufu', name: 'Khufu (Cheops)', type: 'figure', era: 'bronze-age', yearLabel: 'c. 2580 BCE', summary: 'Pharaoh of the Fourth Dynasty who commissioned the Great Pyramid of Giza.' },
  { id: 'klaus-schmidt', name: 'Klaus Schmidt', type: 'figure', era: 'modern', yearLabel: '1953–2014', summary: 'German archaeologist who discovered and excavated Göbekli Tepe.' },
  { id: 'hiram-bingham', name: 'Hiram Bingham', type: 'figure', era: 'modern', yearLabel: '1875–1956', summary: 'American explorer who brought Machu Picchu to international attention in 1911.' },
  { id: 'graham-hancock', name: 'Graham Hancock', type: 'figure', era: 'modern', yearLabel: 'b. 1950', summary: 'British author known for alternative history theories about lost civilizations and ancient cataclysms.' },
  { id: 'erich-von-daniken', name: 'Erich von Däniken', type: 'figure', era: 'modern', yearLabel: 'b. 1935', summary: 'Swiss author who popularized the ancient astronaut hypothesis in "Chariots of the Gods" (1968).' },
  { id: 'plato', name: 'Plato', type: 'figure', era: 'classical', yearLabel: 'c. 428–348 BCE', summary: 'Greek philosopher who described Atlantis in his dialogues Timaeus and Critias.' },
  { id: 'philip-iv', name: 'Philip IV of France', type: 'figure', era: 'medieval', yearLabel: '1268–1314', summary: 'French king deeply in debt to the Knights Templar who orchestrated their suppression in 1307.' },

  // ── Civilizations & Empires ──────────────────────────────────
  { id: 'ancient-egypt', name: 'Ancient Egypt', type: 'civilization', era: 'bronze-age', yearLabel: '3100–30 BCE', summary: 'One of the longest-lasting civilizations, centered on the Nile.' },
  { id: 'nazca-culture', name: 'Nazca Culture', type: 'civilization', era: 'iron-age', yearLabel: '100 BCE–800 CE', summary: 'Pre-Incan civilization of southern Peru, creators of the Nazca Lines.' },
  { id: 'inca-empire', name: 'Inca Empire', type: 'civilization', era: 'medieval', yearLabel: '1438–1533 CE', summary: 'Largest empire in pre-Columbian Americas.' },
  { id: 'minoans', name: 'Minoan Civilization', type: 'civilization', era: 'bronze-age', yearLabel: '3000–1100 BCE', summary: 'Bronze Age civilization on Crete. Devastated by the Thera eruption.' },
  { id: 'phoenicians', name: 'Phoenicians', type: 'civilization', era: 'iron-age', yearLabel: '1500–300 BCE', summary: 'Maritime trading civilization of the eastern Mediterranean.' },
  { id: 'british-empire', name: 'British Empire', type: 'empire', era: 'modern', yearLabel: '1583–1997', summary: 'Largest empire in history by area and population, reshaping global trade, politics, and culture.' },

  // ── Nations ──────────────────────────────────────────────────
  { id: 'britain', name: 'Britain', type: 'nation', lat: 55.3, lon: -3.4, era: 'classical', yearLabel: '43 CE–present', summary: 'Island nation that became the heart of the largest empire in history.' },
  { id: 'india', name: 'India', type: 'nation', lat: 22.6, lon: 78.9, era: 'bronze-age', yearLabel: 'c. 2500 BCE–present', summary: 'Subcontinent central to global trade in tea, cotton, spices, and opium.' },
  { id: 'china', name: 'China', type: 'nation', lat: 35.0, lon: 104.0, era: 'bronze-age', yearLabel: 'c. 1600 BCE–present', summary: 'One of the oldest continuous civilizations, origin of silk, paper, and printing.' },

  // ── Cities ───────────────────────────────────────────────────
  { id: 'jerusalem', name: 'Jerusalem', type: 'city', region: 'Israel', lat: 31.8, lon: 35.2, era: 'bronze-age', yearLabel: 'c. 3000 BCE', summary: 'Sacred to Judaism, Christianity, and Islam. Central to the Crusades.' },
  { id: 'rome', name: 'Rome', type: 'city', region: 'Italy', lat: 41.9, lon: 12.5, era: 'classical', yearLabel: '753 BCE', summary: 'Capital of the Roman Empire and center of Western Christianity.' },
  { id: 'constantinople', name: 'Constantinople', type: 'city', region: 'Turkey', lat: 41.0, lon: 28.9, era: 'classical', yearLabel: '330–1453 CE', summary: 'Capital of the Byzantine Empire, major Silk Road hub.' },
  { id: 'london', name: 'London', type: 'city', region: 'UK', lat: 51.5, lon: -0.1, era: 'medieval', yearLabel: 'c. 47 CE', summary: 'Capital of the British Empire, global financial center.' },
  { id: 'florence', name: 'Florence', type: 'city', region: 'Italy', lat: 43.8, lon: 11.2, era: 'medieval', yearLabel: 'c. 59 BCE', summary: 'Birthplace of the Renaissance, home of the Medici bank.' },
  { id: 'amsterdam', name: 'Amsterdam', type: 'city', region: 'Netherlands', lat: 52.4, lon: 4.9, era: 'renaissance', yearLabel: 'c. 1275', summary: 'Center of Dutch global trade and finance.' },

  // ── Events ────────────────────────────────────────────────────
  { id: 'younger-dryas-impact', name: 'Younger Dryas Impact', type: 'event', era: 'stone-age', yearLabel: 'c. 10,800 BCE', summary: 'Controversial hypothesis of a comet impact triggering abrupt climate cooling.' },
  { id: 'minoan-eruption', name: 'Minoan Eruption (Thera)', type: 'event', era: 'bronze-age', yearLabel: 'c. 1600 BCE', summary: 'One of the largest volcanic eruptions in history, possibly inspiring Atlantis.' },
  { id: 'crusades', name: 'The Crusades', type: 'event', era: 'medieval', yearLabel: '1096–1291 CE', summary: 'Religious wars aimed at controlling the Holy Land.' },
  { id: 'neolithic-revolution', name: 'Neolithic Revolution', type: 'event', era: 'stone-age', yearLabel: 'c. 10,000 BCE', summary: 'Transition from hunter-gatherer to agricultural societies.' },
  { id: 'reformation', name: 'Protestant Reformation', type: 'event', era: 'renaissance', yearLabel: '1517–1648', summary: 'Religious upheaval that split Western Christianity, enabled by the printing press.' },
  { id: 'scientific-revolution', name: 'Scientific Revolution', type: 'event', era: 'renaissance', yearLabel: '1543–1687', summary: 'Transformation in scientific thought from Copernicus to Newton.' },
  { id: 'enlightenment', name: 'The Enlightenment', type: 'event', era: 'renaissance', yearLabel: '1685–1815', summary: 'Intellectual movement emphasizing reason, liberty, and scientific method.' },
  { id: 'industrial-revolution', name: 'Industrial Revolution', type: 'event', era: 'industrial', yearLabel: '1760–1840', summary: 'Transition to mechanized production, powered by coal and steam.' },
  { id: 'colonization', name: 'European Colonization', type: 'event', era: 'renaissance', yearLabel: '1492–1960s', summary: 'Massive expansion of European powers into the Americas, Africa, and Asia.' },

  // ── Wars ──────────────────────────────────────────────────────
  { id: 'opium-wars', name: 'Opium Wars', type: 'war', era: 'industrial', yearLabel: '1839–1860', summary: 'Conflicts between Britain and China over the opium trade, opening China to foreign commerce.' },

  // ── Religions ─────────────────────────────────────────────────
  { id: 'egyptian-religion', name: 'Egyptian Religion', type: 'religion', era: 'bronze-age', yearLabel: '3100–30 BCE', summary: 'Complex polytheistic belief system centered on ma\'at and the afterlife.' },
  { id: 'judaism', name: 'Judaism', type: 'religion', era: 'bronze-age', yearLabel: 'c. 2000 BCE', summary: 'One of the oldest monotheistic religions.' },
  { id: 'christianity', name: 'Christianity', type: 'religion', era: 'classical', yearLabel: 'c. 30 CE', summary: 'Monotheistic religion based on the life and teachings of Jesus.' },
  { id: 'islam', name: 'Islam', type: 'religion', era: 'medieval', yearLabel: '622 CE', summary: 'Monotheistic religion founded by the Prophet Muhammad.' },

  // ── Organizations & Companies ─────────────────────────────────
  { id: 'knights-templar', name: 'Knights Templar', type: 'organization', era: 'medieval', yearLabel: '1119–1312 CE', summary: 'Catholic military order that became a powerful financial institution before suppression.' },
  { id: 'freemasons', name: 'Freemasonry', type: 'organization', era: 'renaissance', yearLabel: '16th c.–present', summary: 'Fraternal organization with origins in stonemason guilds.' },
  { id: 'catholic-church', name: 'Catholic Church', type: 'organization', era: 'classical', yearLabel: 'c. 30 CE–present', summary: 'The largest Christian church, a major political force throughout history.' },
  { id: 'east-india-company', name: 'British East India Company', type: 'company', era: 'renaissance', yearLabel: '1600–1874', summary: 'The most powerful corporation in history, ruling India and reshaping global trade.' },
  { id: 'dutch-east-india-company', name: 'Dutch East India Company (VOC)', type: 'company', era: 'renaissance', yearLabel: '1602–1799', summary: 'First multinational corporation, first to issue public stock.' },

  // ── Families & Banks ──────────────────────────────────────────
  { id: 'medici-family', name: 'House of Medici', type: 'family', era: 'medieval', yearLabel: '1397–1737', summary: 'Florentine banking family that financed the Renaissance.' },
  { id: 'medici-bank', name: 'Medici Bank', type: 'bank', era: 'renaissance', yearLabel: '1397–1494', summary: 'The most respected bank in 15th-century Europe, innovating modern finance.' },

  // ── Technologies ──────────────────────────────────────────────
  { id: 'megalithic-construction', name: 'Megalithic Construction', type: 'technology', era: 'stone-age', yearLabel: '10,000+ BCE', summary: 'Building with massive stone blocks, used across cultures worldwide.' },
  { id: 'rongorongo-script', name: 'Rongorongo Script', type: 'technology', era: 'medieval', yearLabel: 'Unknown', summary: 'Undeciphered writing system from Easter Island.' },
  { id: 'dry-stone-walling', name: 'Dry-Stone Walling', type: 'technology', era: 'iron-age', yearLabel: 'Various', summary: 'Construction using fitted stones without mortar, mastered by the Inca.' },
  { id: 'printing-press', name: 'Printing Press', type: 'technology', era: 'renaissance', yearLabel: 'c. 1440', summary: 'Gutenberg\'s invention that democratized knowledge, enabling the Reformation and Scientific Revolution.' },
  { id: 'steam-engine', name: 'Steam Engine', type: 'technology', era: 'industrial', yearLabel: 'c. 1712', summary: 'Invention that powered the Industrial Revolution, transforming manufacturing and transport.' },

  // ── Commodities ───────────────────────────────────────────────
  { id: 'gold', name: 'Gold', type: 'commodity', era: 'bronze-age', yearLabel: 'c. 6000 BCE', summary: 'The universal store of value, driving exploration, conquest, and monetary systems.' },
  { id: 'tea', name: 'Tea', type: 'commodity', era: 'medieval', yearLabel: 'c. 200 CE', summary: 'Commodity that drove global trade, the Opium Wars, and the Boston Tea Party.' },
  { id: 'cotton', type: 'commodity', name: 'Cotton', era: 'medieval', yearLabel: 'c. 5000 BCE', summary: 'Fiber that fueled the Industrial Revolution and the transatlantic slave trade.' },
  { id: 'opium', name: 'Opium', type: 'commodity', era: 'renaissance', yearLabel: 'c. 3400 BCE', summary: 'Commodity the British East India Company traded to China, triggering the Opium Wars.' },
  { id: 'coal', name: 'Coal', type: 'commodity', era: 'industrial', yearLabel: 'c. 200 CE', summary: 'Fossil fuel that powered the Industrial Revolution and modern civilization.' },
  { id: 'iron', name: 'Iron', type: 'commodity', era: 'iron-age', yearLabel: 'c. 1200 BCE', summary: 'Metal fundamental to tools, weapons, infrastructure, and industrial civilization.' },
  { id: 'silk', name: 'Silk', type: 'commodity', era: 'bronze-age', yearLabel: 'c. 3000 BCE', summary: 'Luxury fabric that gave the Silk Road its name and drove East-West trade.' },
  { id: 'spices', name: 'Spices', type: 'commodity', era: 'bronze-age', yearLabel: 'c. 2000 BCE', summary: 'Luxury goods that drove European exploration and colonization.' },
  { id: 'salt', name: 'Salt', type: 'commodity', era: 'stone-age', yearLabel: 'c. 6000 BCE', summary: 'Essential preservative traded across the Sahara, so valuable it was used as currency.' },
  { id: 'oil', name: 'Oil', type: 'commodity', era: 'industrial', yearLabel: 'c. 1859', summary: 'Fossil fuel that defines modern geopolitics, trade, and conflict.' },

  // ── Currency ──────────────────────────────────────────────────
  { id: 'roman-coinage', name: 'Roman Coinage', type: 'currency', era: 'classical', yearLabel: 'c. 300 BCE', summary: 'Standardized coinage that facilitated trade across the Roman Empire.' },

  // ── Concepts ─────────────────────────────────────────────────
  { id: 'holy-grail', name: 'Holy Grail', type: 'artifact', era: 'medieval', yearLabel: '12th c. legend', summary: 'Legendary vessel of Christian mythology, sought by the Knights Templar.' },
  { id: 'ark-of-covenant', name: 'Ark of the Covenant', type: 'artifact', era: 'bronze-age', yearLabel: 'Biblical', summary: 'Sacred chest described in the Hebrew Bible; its location is unknown.' },
  { id: 'banking-history', name: 'History of Banking', type: 'concept', era: 'medieval', yearLabel: '12th c.–present', summary: 'Evolution of financial systems, from Templars to central banks.' },
  { id: 'gothic-architecture', name: 'Gothic Architecture', type: 'concept', era: 'medieval', yearLabel: '12th–16th c.', summary: 'Architectural style featuring pointed arches and flying buttresses.' },
  { id: 'lost-civilization', name: 'Lost Civilization Theory', type: 'concept', era: 'stone-age', yearLabel: 'Speculative', summary: 'Hypothesis that an advanced civilization existed before recorded history.' },
  { id: 'ancient-astronauts', name: 'Ancient Astronaut Theory', type: 'concept', era: 'modern', yearLabel: '1968–present', summary: 'Hypothesis that extraterrestrials visited Earth in antiquity.' },
  { id: 'central-banking', name: 'Central Banking', type: 'concept', era: 'industrial', yearLabel: '1668–present', summary: 'System of national banks controlling monetary policy, descending from Medici innovations.' },
  { id: 'modern-democracy', name: 'Modern Democracy', type: 'concept', era: 'renaissance', yearLabel: 'c. 1689', summary: 'System of government by consent of the governed, influenced by the Enlightenment.' },

  // ── Infrastructure ────────────────────────────────────────────
  { id: 'suez-canal', name: 'Suez Canal', type: 'infrastructure', lat: 30.5, lon: 32.3, era: 'industrial', yearLabel: '1869', summary: 'Artificial sea-level waterway connecting the Mediterranean to the Red Sea.' },
];

// ═══════════════════════════════════════════════════════════════
// Edges — typed, categorized connections between nodes
// ═══════════════════════════════════════════════════════════════
export const EDGES = [
  // ── Giza ──────────────────────────────────────────────────────
  { from: 'giza', to: 'khufu', type: 'built_by' },
  { from: 'giza', to: 'ancient-egypt', type: 'located_in' },
  { from: 'giza', to: 'egyptian-religion', type: 'related_to' },
  { from: 'giza', to: 'megalithic-construction', type: 'related_to' },
  { from: 'giza', to: 'lost-civilization', type: 'claimed_connection' },
  { from: 'giza', to: 'graham-hancock', type: 'theorized_by' },
  { from: 'giza', to: 'erich-von-daniken', type: 'popularized_by' },
  { from: 'giza', to: 'gold', type: 'related_to' },

  // ── Göbekli Tepe ──────────────────────────────────────────────
  { from: 'gobekli-tepe', to: 'klaus-schmidt', type: 'discovered_by' },
  { from: 'gobekli-tepe', to: 'younger-dryas-impact', type: 'related_to' },
  { from: 'gobekli-tepe', to: 'neolithic-revolution', type: 'related_to' },
  { from: 'gobekli-tepe', to: 'lost-civilization', type: 'claimed_connection' },
  { from: 'gobekli-tepe', to: 'graham-hancock', type: 'theorized_by' },

  // ── Stonehenge ────────────────────────────────────────────────
  { from: 'stonehenge', to: 'megalithic-construction', type: 'related_to' },
  { from: 'stonehenge', to: 'neolithic-revolution', type: 'related_to' },
  { from: 'stonehenge', to: 'lost-civilization', type: 'claimed_connection' },
  { from: 'stonehenge', to: 'graham-hancock', type: 'theorized_by' },

  // ── Machu Picchu ──────────────────────────────────────────────
  { from: 'machu-picchu', to: 'inca-empire', type: 'located_in' },
  { from: 'machu-picchu', to: 'dry-stone-walling', type: 'related_to' },
  { from: 'machu-picchu', to: 'megalithic-construction', type: 'related_to' },
  { from: 'machu-picchu', to: 'hiram-bingham', type: 'discovered_by' },

  // ── Easter Island ────────────────────────────────────────────
  { from: 'easter-island', to: 'rongorongo-script', type: 'related_to' },
  { from: 'easter-island', to: 'megalithic-construction', type: 'related_to' },

  // ── Yonaguni ──────────────────────────────────────────────────
  { from: 'yonaguni', to: 'lost-civilization', type: 'claimed_connection' },
  { from: 'yonaguni', to: 'graham-hancock', type: 'theorized_by' },

  // ── Puma Punku ────────────────────────────────────────────────
  { from: 'puma-punku', to: 'megalithic-construction', type: 'related_to' },
  { from: 'puma-punku', to: 'erich-von-daniken', type: 'popularized_by' },
  { from: 'puma-punku', to: 'lost-civilization', type: 'claimed_connection' },

  // ── Derinkuyu ─────────────────────────────────────────────────
  { from: 'derinkuyu', to: 'megalithic-construction', type: 'related_to' },
  { from: 'derinkuyu', to: 'neolithic-revolution', type: 'related_to' },

  // ── Baalbek ───────────────────────────────────────────────────
  { from: 'baalbek', to: 'megalithic-construction', type: 'related_to' },
  { from: 'baalbek', to: 'phoenicians', type: 'related_to' },
  { from: 'knights-templar', to: 'baalbek', type: 'visited' },
  { from: 'baalbek', to: 'lost-civilization', type: 'claimed_connection' },

  // ── Nazca Lines ───────────────────────────────────────────────
  { from: 'nazca-lines', to: 'nazca-culture', type: 'located_in' },
  { from: 'nazca-lines', to: 'erich-von-daniken', type: 'popularized_by' },
  { from: 'nazca-lines', to: 'lost-civilization', type: 'claimed_connection' },

  // ── Great Zimbabwe ────────────────────────────────────────────
  { from: 'great-zimbabwe', to: 'dry-stone-walling', type: 'related_to' },
  { from: 'great-zimbabwe', to: 'trans-saharan-trade', type: 'related_to' },
  { from: 'great-zimbabwe', to: 'gold', type: 'related_to' },

  // ── Atlantis ──────────────────────────────────────────────────
  { from: 'plato', to: 'atlantis', type: 'created' },
  { from: 'atlantis', to: 'minoans', type: 'related_to' },
  { from: 'atlantis', to: 'minoan-eruption', type: 'related_to' },
  { from: 'atlantis', to: 'lost-civilization', type: 'related_to' },

  // ── Knights Templar network ───────────────────────────────────
  { from: 'knights-templar', to: 'crusades', type: 'participated_in' },
  { from: 'knights-templar', to: 'jerusalem', type: 'headquartered_in' },
  { from: 'knights-templar', to: 'catholic-church', type: 'sanctioned_by' },
  { from: 'knights-templar', to: 'banking-history', type: 'created' },
  { from: 'knights-templar', to: 'gothic-architecture', type: 'influenced_by' },
  { from: 'knights-templar', to: 'freemasons', type: 'claimed_connection' },
  { from: 'knights-templar', to: 'holy-grail', type: 'claimed_connection' },
  { from: 'knights-templar', to: 'ark-of-covenant', type: 'searched_for' },
  { from: 'catholic-church', to: 'knights-templar', type: 'suppressed' },
  { from: 'philip-iv', to: 'knights-templar', type: 'suppressed' },
  { from: 'philip-iv', to: 'catholic-church', type: 'related_to' },

  // ── Religion evolution ────────────────────────────────────────
  { from: 'egyptian-religion', to: 'ancient-egypt', type: 'related_to' },
  { from: 'judaism', to: 'jerusalem', type: 'related_to' },
  { from: 'christianity', to: 'judaism', type: 'evolved_from' },
  { from: 'islam', to: 'judaism', type: 'evolved_from' },
  { from: 'islam', to: 'christianity', type: 'evolved_from' },
  { from: 'christianity', to: 'catholic-church', type: 'related_to' },
  { from: 'christianity', to: 'rome', type: 'related_to' },
  { from: 'catholic-church', to: 'crusades', type: 'participated_in' },
  { from: 'reformation', to: 'catholic-church', type: 'related_to' },

  // ── British Empire / Follow the Money ─────────────────────────
  { from: 'british-empire', to: 'britain', type: 'located_in' },
  { from: 'british-empire', to: 'india', type: 'colonized' },
  { from: 'british-empire', to: 'east-india-company', type: 'controlled' },
  { from: 'british-empire', to: 'london', type: 'headquartered_in' },
  { from: 'east-india-company', to: 'london', type: 'headquartered_in' },
  { from: 'east-india-company', to: 'india', type: 'controlled' },
  { from: 'east-india-company', to: 'tea', type: 'traded_with' },
  { from: 'east-india-company', to: 'cotton', type: 'traded_with' },
  { from: 'east-india-company', to: 'opium', type: 'traded_with' },
  { from: 'east-india-company', to: 'silk', type: 'traded_with' },
  { from: 'tea', to: 'india', type: 'produced_in' },
  { from: 'cotton', to: 'india', type: 'produced_in' },
  { from: 'opium', to: 'india', type: 'produced_in' },
  { from: 'opium-wars', to: 'british-empire', type: 'related_to' },
  { from: 'opium-wars', to: 'china', type: 'related_to' },
  { from: 'opium-wars', to: 'opium', type: 'related_to' },
  { from: 'colonization', to: 'british-empire', type: 'related_to' },
  { from: 'colonization', to: 'east-india-company', type: 'related_to' },

  // ── Dutch East India Company ──────────────────────────────────
  { from: 'dutch-east-india-company', to: 'amsterdam', type: 'headquartered_in' },
  { from: 'dutch-east-india-company', to: 'spices', type: 'traded_with' },
  { from: 'dutch-east-india-company', to: 'tea', type: 'traded_with' },

  // ── Industrial Revolution ────────────────────────────────────
  { from: 'industrial-revolution', to: 'britain', type: 'located_in' },
  { from: 'industrial-revolution', to: 'coal', type: 'relied_on' },
  { from: 'industrial-revolution', to: 'iron', type: 'relied_on' },
  { from: 'industrial-revolution', to: 'steam-engine', type: 'enabled_by' },
  { from: 'industrial-revolution', to: 'london', type: 'related_to' },
  { from: 'industrial-revolution', to: 'modern-democracy', type: 'influenced_by' },
  { from: 'steam-engine', to: 'coal', type: 'related_to' },

  // ── Printing Press → Enlightenment influence chain ─────────────
  { from: 'printing-press', to: 'reformation', type: 'enabled' },
  { from: 'printing-press', to: 'scientific-revolution', type: 'enabled' },
  { from: 'reformation', to: 'enlightenment', type: 'influenced_by' },
  { from: 'scientific-revolution', to: 'enlightenment', type: 'influenced_by' },
  { from: 'enlightenment', to: 'industrial-revolution', type: 'influenced_by' },
  { from: 'enlightenment', to: 'modern-democracy', type: 'influenced_by' },

  // ── Banking evolution ────────────────────────────────────────
  { from: 'gold', to: 'roman-coinage', type: 'related_to' },
  { from: 'roman-coinage', to: 'banking-history', type: 'related_to' },
  { from: 'medici-family', to: 'medici-bank', type: 'founded' },
  { from: 'medici-bank', to: 'florence', type: 'headquartered_in' },
  { from: 'medici-bank', to: 'central-banking', type: 'influenced_by' },
  { from: 'medici-family', to: 'florence', type: 'located_in' },
  { from: 'central-banking', to: 'banking-history', type: 'related_to' },
  { from: 'central-banking', to: 'london', type: 'related_to' },

  // ── Commodities ───────────────────────────────────────────────
  { from: 'gold', to: 'ancient-egypt', type: 'related_to' },
  { from: 'gold', to: 'trans-saharan-trade', type: 'transported_via' },
  { from: 'salt', to: 'trans-saharan-trade', type: 'transported_via' },
  { from: 'silk', to: 'silk-road', type: 'transported_via' },
  { from: 'spices', to: 'spice-trade', type: 'transported_via' },
  { from: 'oil', to: 'suez-canal', type: 'transported_via' },
  { from: 'oil', to: 'coal', type: 'related_to' },
  { from: 'coal', to: 'iron', type: 'related_to' },

  // ── Infrastructure ────────────────────────────────────────────
  { from: 'suez-canal', to: 'british-empire', type: 'controlled' },
  { from: 'suez-canal', to: 'east-india-company', type: 'related_to' },

  // ── Trade route connections ───────────────────────────────────
  { from: 'silk-road', to: 'constantinople', type: 'related_to' },
  { from: 'silk-road', to: 'rome', type: 'related_to' },
  { from: 'phoenicians', to: 'spice-trade', type: 'traded_with' },
  { from: 'trans-saharan-trade', to: 'ancient-egypt', type: 'related_to' },

  // ── Civilization connections ──────────────────────────────────
  { from: 'ancient-egypt', to: 'megalithic-construction', type: 'related_to' },
  { from: 'minoans', to: 'minoan-eruption', type: 'destroyed' },
  { from: 'phoenicians', to: 'baalbek', type: 'related_to' },
  { from: 'inca-empire', to: 'nazca-culture', type: 'related_to' },
  { from: 'nazca-culture', to: 'nazca-lines', type: 'related_to' },
  { from: 'china', to: 'silk', type: 'produced_in' },

  // ── Figure connections ───────────────────────────────────────
  { from: 'graham-hancock', to: 'younger-dryas-impact', type: 'theorized_by' },
  { from: 'erich-von-daniken', to: 'ancient-astronauts', type: 'created' },
  { from: 'ancient-astronauts', to: 'lost-civilization', type: 'related_to' },
  { from: 'klaus-schmidt', to: 'neolithic-revolution', type: 'related_to' },

  // ── Concept connections ───────────────────────────────────────
  { from: 'gothic-architecture', to: 'catholic-church', type: 'related_to' },
  { from: 'banking-history', to: 'catholic-church', type: 'related_to' },
  { from: 'holy-grail', to: 'christianity', type: 'related_to' },
  { from: 'ark-of-covenant', to: 'judaism', type: 'related_to' },

  // ── Geographic connections ────────────────────────────────────
  { from: 'jerusalem', to: 'crusades', type: 'related_to' },
  { from: 'jerusalem', to: 'judaism', type: 'related_to' },
  { from: 'jerusalem', to: 'christianity', type: 'related_to' },
  { from: 'jerusalem', to: 'islam', type: 'related_to' },
  { from: 'rome', to: 'catholic-church', type: 'related_to' },
  { from: 'constantinople', to: 'christianity', type: 'related_to' },
  { from: 'britain', to: 'london', type: 'related_to' },
  { from: 'reformation', to: 'printing-press', type: 'enabled_by' },
];