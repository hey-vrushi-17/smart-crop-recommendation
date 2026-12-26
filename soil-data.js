// Approximate / typical district-wise soil colour data for Karnataka (31 districts).
// Note: Soil types vary locally by taluk and topography; this is general reference data.

const SOIL_TYPES = {
  red: {
    name: 'Red Soil',
    color: '#b84a39',
    description: 'Rich in iron oxides, porous and well-drained with low to moderate fertility. Suitable for ragi, groundnut, pulses, millets, and horticulture with proper organic matter.'
  },
  red_loamy: {
    name: 'Red Loamy Soil',
    color: '#c2593f',
    description: 'A balanced mix of sand, silt, and clay with a reddish tint. Good aeration and moisture retention; ideal for ragi, maize, vegetables, mango, and mulberry.'
  },
  black: {
    name: 'Black Soil',
    color: '#2f2d2c',
    description: 'Deep, clay-rich (regur) soil with high moisture-holding capacity and calcium/magnesium content. Well suited for cotton, jowar, sugarcane, soybean, and chickpea.'
  },
  brown: {
    name: 'Brown Soil',
    color: '#7b5438',
    description: 'Moderately deep, well-drained soil with organic matter in forest and transitional zones. Supports coffee, pepper, maize, and mixed dryland crops.'
  },
  yellow: {
    name: 'Yellow Soil',
    color: '#d4a843',
    description: 'Formed under humid conditions where iron oxides are hydrated. Typically acidic to neutral; suitable for rice, pulses, and plantation crops with liming.'
  },
  red_laterite: {
    name: 'Red Laterite Soil',
    color: '#a13d2d',
    description: 'Heavily leached, porous, iron- and aluminium-rich soil common in high-rainfall coastal and Malnad belts. Good for arecanut, cashew, rubber, coconut, and coffee.'
  },
  alluvial: {
    name: 'Alluvial Soil',
    color: '#a89474',
    description: 'Fertile, fine-textured soil deposited along river valleys and coastal plains. Rich in potash; excellent for rice, sugarcane, banana, and vegetables.'
  }
};

// Keys match the 31 districts in index.html's DISTRICTS object.
const DISTRICT_SOIL_COLORS = {
  'Bagalkote': ['black', 'red'],
  'Ballari': ['red', 'black', 'alluvial'],
  'Belagavi': ['black', 'red', 'red_laterite'],
  'Bengaluru North': ['red', 'red_loamy'],
  'Bengaluru South': ['red', 'red_loamy', 'brown'],
  'Bengaluru Urban': ['red', 'red_loamy'],
  'Bidar': ['black', 'red_laterite'],
  'Chamarajanagar': ['red', 'black', 'brown'],
  'Chikkaballapura': ['red', 'red_loamy'],
  'Chikkamagaluru': ['red_laterite', 'red', 'brown'],
  'Chitradurga': ['red', 'black'],
  'Dakshina Kannada': ['red_laterite', 'alluvial', 'yellow'],
  'Davanagere': ['red', 'black', 'alluvial'],
  'Dharwad': ['black', 'red'],
  'Gadag': ['black', 'red'],
  'Hassan': ['red', 'red_loamy', 'red_laterite'],
  'Haveri': ['black', 'red'],
  'Kalaburagi': ['black', 'red'],
  'Kodagu': ['red_laterite', 'brown', 'yellow'],
  'Kolar': ['red', 'red_loamy'],
  'Koppal': ['black', 'red', 'alluvial'],
  'Mandya': ['red', 'red_loamy', 'alluvial'],
  'Mysuru': ['red', 'black', 'alluvial'],
  'Raichur': ['black', 'red', 'alluvial'],
  'Shivamogga': ['red_laterite', 'red', 'yellow'],
  'Tumakuru': ['red', 'red_loamy', 'black'],
  'Udupi': ['red_laterite', 'alluvial', 'yellow'],
  'Uttara Kannada': ['red_laterite', 'brown', 'alluvial'],
  'Vijayanagara': ['red', 'black', 'alluvial'],
  'Vijayapura': ['black', 'red'],
  'Yadgir': ['black', 'red', 'alluvial']
};


// Soil Colour-Based Crop Recommendation data
// Note: Soil colour alone is not enough to determine crop suitability; pH, nutrients, rainfall, and irrigation also matter.
const SOIL_CROP_RECOMMENDATIONS = {
  black: {
    name: 'Black Soil',
    color: '#2f2d2c',
    suitability: 'Deep, clay-rich regur soil with high moisture retention and calcium/magnesium content. Ideal for deep-rooted and rainfed crops that benefit from stored soil moisture.',
    crops: [
      { name: 'Cotton', emoji: '☁️', season: 'Kharif (June–Oct)', water: 'Moderate (600–800 mm)', ph: '6.0–8.0', nutrients: 'NPK + Zinc & Boron', climate: '21–30°C, warm sunny days', info: 'Thrives in deep black clay-loam with good drainage during boll formation.' },
      { name: 'Soybean', emoji: '🫘', season: 'Kharif (June–Sep)', water: 'Moderate (450–700 mm)', ph: '6.0–7.5', nutrients: 'Phosphorus, Potash & Rhizobium', climate: '20–30°C, moderate rainfall', info: 'Fixes atmospheric nitrogen and performs well in moisture-retentive black soils.' },
      { name: 'Sorghum (Jowar)', emoji: '🌾', season: 'Kharif / Rabi', water: 'Low–Moderate (400–600 mm)', ph: '6.0–8.0', nutrients: 'Moderate Nitrogen & Phosphorus', climate: '25–35°C, drought-tolerant', info: 'Drought-tolerant cereal well suited to black soil moisture conservation.' },
      { name: 'Wheat', emoji: '🌾', season: 'Rabi (Nov–Mar)', water: 'Moderate (450–650 mm)', ph: '6.0–7.5', nutrients: 'Nitrogen, Phosphorus & Potash', climate: '10–25°C, cool winter', info: 'Grows well in cooler rabi months using residual moisture or light irrigation.' },
      { name: 'Pigeon Pea (Tur)', emoji: '🫛', season: 'Kharif (June–Dec)', water: 'Low–Moderate (500–700 mm)', ph: '6.0–7.5', nutrients: 'Phosphorus, Sulphur & Rhizobium', climate: '20–35°C, frost-free', info: 'Deep taproot utilizes subsoil moisture effectively in black cotton soils.' }
    ]
  },
  red: {
    name: 'Red Soil',
    color: '#b84a39',
    suitability: 'Porous, well-drained, iron-rich soil with low to moderate fertility. Responds very well to organic manure, balanced NPK, and timely irrigation.',
    crops: [
      { name: 'Groundnut', emoji: '🥜', season: 'Kharif / Summer', water: 'Moderate (500–700 mm)', ph: '6.0–7.0', nutrients: 'Calcium (Gypsum), Phosphorus & Sulphur', climate: '25–30°C, warm & sunny', info: 'Loose, friable red soil allows easy peg penetration and pod development.' },
      { name: 'Ragi (Finger Millet)', emoji: '🌾', season: 'Kharif (June–Oct)', water: 'Low–Moderate (400–600 mm)', ph: '5.5–7.5', nutrients: 'Organic compost + light NPK', climate: '20–32°C, hardy rainfed', info: 'Hardy millet suited to red loamy soils with minimal external inputs.' },
      { name: 'Millets (Foxtail / Pearl)', emoji: '🌾', season: 'Kharif / Summer', water: 'Low (300–500 mm)', ph: '5.5–7.5', nutrients: 'Low–Moderate NPK + FYM', climate: '25–35°C, dry & warm', info: 'Drought-resilient grains ideal for rainfed red soil regions.' },
      { name: 'Maize', emoji: '🌽', season: 'Kharif / Rabi', water: 'Moderate (500–800 mm)', ph: '5.8–7.2', nutrients: 'High Nitrogen, Phosphorus & Zinc', climate: '20–30°C, well-drained', info: 'Performs well in well-drained red loam with nitrogen and phosphorus support.' },
      { name: 'Pulses (Green / Black Gram)', emoji: '🫛', season: 'Kharif / Rabi', water: 'Low (350–500 mm)', ph: '6.0–7.5', nutrients: 'Phosphorus & Rhizobium', climate: '25–32°C, warm', info: 'Short-duration legumes that enrich red soil nitrogen levels.' }
    ]
  },
  brown: {
    name: 'Brown Soil',
    color: '#7b5438',
    suitability: 'Moderately deep, well-drained transitional soil with fair organic matter. Supports dryland cereals, pulses, oilseeds, and horticultural vegetables.',
    crops: [
      { name: 'Millets', emoji: '🌾', season: 'Kharif (June–Sep)', water: 'Low (350–500 mm)', ph: '5.5–7.5', nutrients: 'Organic manure + light NPK', climate: '24–34°C, dryland', info: 'Reliable yielder in moderately fertile, well-drained brown soils.' },
      { name: 'Pulses', emoji: '🫛', season: 'Kharif / Rabi', water: 'Low–Moderate (350–550 mm)', ph: '6.0–7.5', nutrients: 'Phosphorus & Rhizobium', climate: '22–32°C, warm', info: 'Improves soil structure and fertility while requiring modest moisture.' },
      { name: 'Groundnut', emoji: '🥜', season: 'Kharif (June–Oct)', water: 'Moderate (500–650 mm)', ph: '6.0–7.0', nutrients: 'Gypsum, Phosphorus & Potash', climate: '25–30°C, sunny', info: 'Benefits from good aeration and drainage in brown sandy-loam.' },
      { name: 'Vegetables (Tomato, Brinjal, Chilli)', emoji: '🍅', season: 'All seasons (with irrigation)', water: 'Moderate–High (500–800 mm)', ph: '6.0–7.0', nutrients: 'High Compost + balanced NPK + Boron', climate: '18–30°C, frost-free', info: 'Thrives with organic compost and drip irrigation in friable brown soils.' }
    ]
  },
  yellow: {
    name: 'Yellow Soil',
    color: '#d4a843',
    suitability: 'Formed under humid conditions with hydrated iron oxides; often slightly acidic. Crop success depends strongly on soil fertility, pH management, and drainage.',
    crops: [
      { name: 'Rice', emoji: '🌾', season: 'Kharif (June–Nov)', water: 'High (1000–1400 mm)', ph: '5.5–7.0', nutrients: 'Nitrogen, Phosphorus, Potash & Zinc', climate: '22–32°C, humid', info: 'Suitable in low-lying yellow soils where water can be retained.' },
      { name: 'Maize', emoji: '🌽', season: 'Kharif / Rabi', water: 'Moderate (500–750 mm)', ph: '5.8–7.0', nutrients: 'Nitrogen, Phosphorus & Lime (if acidic)', climate: '20–30°C, well-drained', info: 'Requires well-drained upland yellow soil and balanced fertilization.' },
      { name: 'Groundnut', emoji: '🥜', season: 'Kharif / Summer', water: 'Moderate (500–650 mm)', ph: '6.0–7.0', nutrients: 'Calcium (Gypsum) & Phosphorus', climate: '25–30°C, warm', info: 'Grows well in lighter-textured yellow soils with adequate calcium.' },
      { name: 'Pulses', emoji: '🫛', season: 'Rabi / Kharif', water: 'Low–Moderate (350–500 mm)', ph: '6.0–7.2', nutrients: 'Lime (if pH < 6) + Phosphorus', climate: '20–30°C, good drainage', info: 'Performs best when soil acidity is corrected with liming and drainage is good.' }
    ]
  },
  alluvial: {
    name: 'Alluvial Soil',
    color: '#a89474',
    suitability: 'Fertile, fine-textured river-valley and coastal soil rich in potash and lime. Supports intensive, high-yielding cereal and cash crops.',
    crops: [
      { name: 'Rice', emoji: '🌾', season: 'Kharif / Rabi', water: 'High (1100–1500 mm)', ph: '5.5–7.5', nutrients: 'Nitrogen, Phosphorus & Zinc', climate: '22–34°C, humid', info: 'Ideal in level alluvial plains with good water availability.' },
      { name: 'Sugarcane', emoji: '🎋', season: 'Annual (10–12 months)', water: 'High (1500–2200 mm)', ph: '6.0–7.5', nutrients: 'High Nitrogen, Potash & Organic Manure', climate: '25–35°C, sunny', info: 'Deep, fertile alluvial loam supports heavy vegetative growth and sugar yield.' },
      { name: 'Wheat', emoji: '🌾', season: 'Rabi (Nov–Mar)', water: 'Moderate (450–650 mm)', ph: '6.0–7.5', nutrients: 'Nitrogen, Phosphorus & Potash', climate: '10–25°C, cool rabi', info: 'High productivity in cool, irrigated alluvial tracts.' },
      { name: 'Maize', emoji: '🌽', season: 'Kharif / Rabi', water: 'Moderate (500–800 mm)', ph: '6.0–7.5', nutrients: 'Nitrogen, Phosphorus & Potash', climate: '20–30°C, well-drained', info: 'Fast-growing cereal that responds strongly to alluvial soil fertility.' },
      { name: 'Pulses', emoji: '🫛', season: 'Rabi / Summer', water: 'Low–Moderate (350–500 mm)', ph: '6.0–7.5', nutrients: 'Phosphorus & Rhizobium', climate: '20–30°C, mild', info: 'Excellent rotation crop after rice or wheat to maintain soil health.' }
    ]
  },
  laterite: {
    name: 'Laterite Soil',
    color: '#a13d2d',
    suitability: 'Porous, heavily leached, iron- and aluminium-rich acidic soil common in high-rainfall coastal and Malnad belts. Best suited for plantation and tree crops where climate is favourable.',
    crops: [
      { name: 'Cashew', emoji: '🌰', season: 'Perennial (Harvest Feb–May)', water: 'Low–Moderate (rainfed)', ph: '5.0–6.5', nutrients: 'NPK + Organic Mulch', climate: '24–34°C, coastal/warm', info: 'Hardy plantation crop that thrives on well-drained lateritic slopes.' },
      { name: 'Coconut', emoji: '🥥', season: 'Perennial', water: 'Moderate–High (1200–1500 mm)', ph: '5.5–7.0', nutrients: 'Potash, Boron, Magnesium & Mulch', climate: '24–32°C, humid coastal', info: 'Performs well in deep, porous laterite with organic mulching and summer irrigation.' },
      { name: 'Tea', emoji: '🍵', season: 'Perennial', water: 'High (1500–2500 mm)', ph: '4.5–5.5', nutrients: 'Nitrogen, Potash & Organic Matter', climate: '15–25°C, cool & misty', info: 'Prefers acidic, well-drained lateritic hill slopes in cool, humid climates.' },
      { name: 'Coffee', emoji: '☕', season: 'Perennial', water: 'High (1500–2000 mm)', ph: '5.5–6.5', nutrients: 'NPK, Lime (if very acidic) & Shade leaf litter', climate: '18–26°C, shaded hills', info: 'Thrives under shade in acidic, humus-rich Malnad laterite soils.' },
      { name: 'Rubber', emoji: '🌳', season: 'Perennial', water: 'High (2000+ mm)', ph: '4.5–6.0', nutrients: 'NPK + Magnesium', climate: '25–32°C, high rainfall', info: 'Suitable in warm, humid, high-rainfall lateritic belts with good drainage.' }
    ]
  }
};
