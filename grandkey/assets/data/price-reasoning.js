// ============================================
// PRICE REASONING DATA
// ============================================
// This file is the single source of truth for the "Why is this priced
// this way?" feature. Every property card's title is used as a lookup
// key into PRICE_REASONING_DATA below.
//
// HOW TO UPDATE WITH REAL DATA LATER:
//   1. comps        -> replace with 3 real comparable listings (name,
//                       price, distance, and the one-line differentiator)
//   2. trend         -> replace the 7 monthly index points with real
//                       locality price-index numbers from your source
//                       (RERA filings, broker MLS exports, your own
//                       sales records, etc.)
//   3. drivers       -> keep the same {label, weight, detail} shape,
//                       just swap in the real factors for that locality
//   4. verdict        -> one sentence, auto-generated below from trend +
//                       comps, can be hand-written instead if preferred
//
// Nothing in script.js or the HTML needs to change when you edit this
// file — the modal reads it dynamically by property title.
// ============================================

const PRICE_REASONING_DATA = {

  // ---------------- FLATS ----------------

  'Modern Penthouse': {
    locality: 'Downtown - Premium Tower',
    comps: [
      { name: 'Skyline Residences, Downtown', price: 1150000, sqft: 3050, distanceKm: 0.4, note: 'Similar tower, one floor lower, no private terrace' },
      { name: 'The Carrington, Downtown', price: 1280000, sqft: 3300, distanceKm: 0.6, note: 'Larger unit, older building (2014), no smart automation' },
      { name: 'Premium Tower B-Wing', price: 1175000, sqft: 3150, distanceKm: 0.1, note: 'Same building, lower floor, partial city view' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.5 },
      { month: 'Feb', index: 103 },
      { month: 'Mar', index: 104.8 },
      { month: 'Apr', index: 106.5 },
      { month: 'May', index: 108.2 },
      { month: 'Jun', index: 109.6 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 34, detail: '6-minute walk to Downtown Central metro interchange, the busiest transfer point in the city' },
      { label: 'Builder Reputation', weight: 28, detail: 'Built by Premium Tower Group, known for on-time delivery and low post-handover defect rates' },
      { label: 'School Zone', weight: 18, detail: 'Zoned for Downtown International School, ranked top-5 in the metro area' },
      { label: 'Floor & View Premium', weight: 20, detail: 'Top-floor unit with unobstructed skyline views adds a measurable premium over identical mid-floor units' }
    ]
  },

  'Contemporary Apartment': {
    locality: 'Midtown - Riverside Complex',
    comps: [
      { name: 'Riverside Complex Tower C', price: 625000, sqft: 1750, distanceKm: 0.1, note: 'Same complex, smaller balcony, river-facing' },
      { name: 'Midtown Gardens', price: 680000, sqft: 1850, distanceKm: 0.9, note: 'Newer building, no riverside walking trail access' },
      { name: 'The Embankment', price: 615000, sqft: 1700, distanceKm: 1.2, note: 'Slightly smaller, further from metro, similar finishes' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.8 },
      { month: 'Feb', index: 101.6 },
      { month: 'Mar', index: 102.1 },
      { month: 'Apr', index: 103.4 },
      { month: 'May', index: 104.0 },
      { month: 'Jun', index: 104.9 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 26, detail: '12-minute walk to Midtown station; a planned 2027 extension would bring it to 5 minutes' },
      { label: 'Builder Reputation', weight: 22, detail: 'Riverside Developers Ltd. — mid-tier reputation, average resale liquidity' },
      { label: 'School Zone', weight: 16, detail: 'Zoned for Midtown Public, average citywide ranking' },
      { label: 'Lifestyle & Amenities', weight: 36, detail: 'Riverside walking trail and open-plan layout are the primary price drivers here, more than location alone' }
    ]
  },

  'Luxury 1BHK Apartment': {
    locality: 'Central Business District',
    comps: [
      { name: 'CBD One Residences', price: 410000, sqft: 680, distanceKm: 0.3, note: 'Smaller unit, no balcony' },
      { name: 'The Exchange Tower', price: 395000, sqft: 650, distanceKm: 0.5, note: 'Older fittings, similar floor level' },
      { name: 'Central Plaza Suites', price: 425000, sqft: 700, distanceKm: 0.2, note: 'Same sqft, lacks gym access' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.2 },
      { month: 'Feb', index: 104.5 },
      { month: 'Mar', index: 106.0 },
      { month: 'Apr', index: 108.8 },
      { month: 'May', index: 111.0 },
      { month: 'Jun', index: 113.4 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 38, detail: 'Directly above CBD Central metro station — a rare zero-walk-time location' },
      { label: 'Builder Reputation', weight: 20, detail: 'Tier-1 builder with strong commercial-grade construction standards' },
      { label: 'School Zone', weight: 8, detail: 'Limited family-school relevance; this micro-market is driven by young professionals, not school zoning' },
      { label: 'Commercial Proximity', weight: 34, detail: 'Walking distance to 3 major office towers drives strong rental demand and price resilience' }
    ]
  },

  'Spacious 3BHK Apartment': {
    locality: 'Premium Enclave - North Wing',
    comps: [
      { name: 'North Wing Residency', price: 720000, sqft: 2350, distanceKm: 0.5, note: 'Similar layout, one less balcony' },
      { name: 'Enclave Gardens', price: 695000, sqft: 2280, distanceKm: 0.8, note: 'Slightly older, smaller clubhouse' },
      { name: 'Premium Court Phase 2', price: 745000, sqft: 2400, distanceKm: 0.3, note: 'Newer phase, marginally higher price per sqft' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.6 },
      { month: 'Feb', index: 101.3 },
      { month: 'Mar', index: 102.0 },
      { month: 'Apr', index: 102.9 },
      { month: 'May', index: 103.5 },
      { month: 'Jun', index: 104.2 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 18, detail: '20-minute drive to nearest metro; this locality is car-dependent, which caps the connectivity premium' },
      { label: 'Builder Reputation', weight: 24, detail: 'Established regional builder, consistent quality across multiple phases' },
      { label: 'School Zone', weight: 32, detail: 'Zoned for two highly-rated schools, the single biggest reason family buyers pay a premium here' },
      { label: 'Space & Layout', weight: 26, detail: '3BHK with dedicated study room is uncommon in this size bracket locally' }
    ]
  },

  'Executive Apartment': {
    locality: 'Business District - Marina View',
    comps: [
      { name: 'Marina View Heights', price: 540000, sqft: 1320, distanceKm: 0.4, note: 'No marina view, lower floor' },
      { name: 'Business Square Residences', price: 565000, sqft: 1350, distanceKm: 0.7, note: 'Marina-facing, similar finish quality' },
      { name: 'The Waterline', price: 520000, sqft: 1280, distanceKm: 0.9, note: 'Smaller unit, partial marina view' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.1 },
      { month: 'Feb', index: 102.0 },
      { month: 'Mar', index: 102.6 },
      { month: 'Apr', index: 103.7 },
      { month: 'May', index: 104.3 },
      { month: 'Jun', index: 105.1 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 22, detail: '15-minute walk to Business District station via a covered walkway' },
      { label: 'Builder Reputation', weight: 25, detail: 'Reliable mid-market builder with a 10-year track record in this district' },
      { label: 'School Zone', weight: 10, detail: 'Limited school inventory nearby; not a primary driver for this buyer segment' },
      { label: 'View Premium', weight: 43, detail: 'Direct marina view is the dominant price factor — units without it sell for 8-12% less' }
    ]
  },

  'Modern Studio': {
    locality: 'Central - Tech Hub',
    comps: [
      { name: 'Tech Hub Lofts', price: 285000, sqft: 470, distanceKm: 0.2, note: 'Slightly smaller, identical amenities' },
      { name: 'Innovation Square Studios', price: 298000, sqft: 480, distanceKm: 0.3, note: 'Newer building, marginal premium' },
      { name: 'Central Micro-Suites', price: 270000, sqft: 450, distanceKm: 0.5, note: 'Older building, basic finishes' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.5 },
      { month: 'Feb', index: 105.1 },
      { month: 'Mar', index: 107.8 },
      { month: 'Apr', index: 110.2 },
      { month: 'May', index: 112.9 },
      { month: 'Jun', index: 115.6 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 30, detail: '4-minute walk to Tech Hub interchange, one of the fastest-growing transit nodes in the city' },
      { label: 'Builder Reputation', weight: 18, detail: 'Newer builder, limited track record but no reported delivery issues so far' },
      { label: 'School Zone', weight: 4, detail: 'Negligible factor — studio units in this micro-market rarely attract family buyers' },
      { label: 'Tech-Employer Density', weight: 48, detail: 'Three major tech campuses within 1.5km is the single biggest driver of demand and rental yield here' }
    ]
  },

  'Luxury Residence': {
    locality: 'Waterfront - Marina District',
    comps: [
      { name: 'Marina District Residences', price: 870000, sqft: 2380, distanceKm: 0.3, note: 'Similar finish, one floor lower' },
      { name: 'Waterfront Crescent', price: 905000, sqft: 2450, distanceKm: 0.6, note: 'Slightly larger, comparable view quality' },
      { name: 'The Anchorage', price: 845000, sqft: 2300, distanceKm: 0.8, note: 'Smaller terrace, otherwise comparable' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.9 },
      { month: 'Feb', index: 101.7 },
      { month: 'Mar', index: 102.3 },
      { month: 'Apr', index: 103.0 },
      { month: 'May', index: 103.6 },
      { month: 'Jun', index: 104.1 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 16, detail: '25-minute walk; this waterfront pocket trades connectivity for view and lifestyle' },
      { label: 'Builder Reputation', weight: 26, detail: 'Premium builder known for waterfront developments specifically' },
      { label: 'School Zone', weight: 12, detail: 'Average zoning; not a meaningful price lever in this segment' },
      { label: 'Waterfront Premium', weight: 46, detail: 'Direct water views and marina access account for the largest share of price versus inland comps' }
    ]
  },

  'Grand Penthouse': {
    locality: 'Skyline - Premium Tower',
    comps: [
      { name: 'Premium Tower Penthouse Collection', price: 1980000, sqft: 4150, distanceKm: 0.0, note: 'Same building, different wing, comparable specification' },
      { name: 'Skyline Pinnacle', price: 2150000, sqft: 4400, distanceKm: 0.4, note: 'Newer build, marginally higher floor' },
      { name: 'The Apex Residences', price: 1890000, sqft: 4000, distanceKm: 0.7, note: 'Slightly smaller, no private elevator' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.2 },
      { month: 'Feb', index: 102.5 },
      { month: 'Mar', index: 104.0 },
      { month: 'Apr', index: 105.8 },
      { month: 'May', index: 107.1 },
      { month: 'Jun', index: 108.6 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 20, detail: '8-minute walk to Skyline station; ultra-luxury buyers in this segment weight this lower than amenities' },
      { label: 'Builder Reputation', weight: 24, detail: 'Flagship development from a builder with a strong luxury-segment track record' },
      { label: 'School Zone', weight: 6, detail: 'Minimal influence — this buyer segment is largely non-family or uses private tutoring' },
      { label: 'Exclusivity & Floor Premium', weight: 50, detail: 'Private elevator access and top-3-floor positioning is the dominant price factor in this tower' }
    ]
  },

  // ---------------- VILLAS ----------------

  'Classical Villa': {
    locality: 'Heritage District',
    comps: [
      { name: 'Heritage Court Villa 4', price: 2350000, sqft: 5200, distanceKm: 0.3, note: 'Same architectural style, smaller garden' },
      { name: 'Old Heritage Lane Estate', price: 2650000, sqft: 5500, distanceKm: 0.5, note: 'Larger plot, similar period detailing' },
      { name: 'Heritage District Manor 7', price: 2420000, sqft: 5300, distanceKm: 0.2, note: 'Comparable size, slightly less renovated' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.4 },
      { month: 'Feb', index: 100.9 },
      { month: 'Mar', index: 101.5 },
      { month: 'Apr', index: 102.0 },
      { month: 'May', index: 102.4 },
      { month: 'Jun', index: 102.9 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 10, detail: 'Heritage District is intentionally low-density with limited transit; buyers here prioritize privacy over connectivity' },
      { label: 'Builder Reputation', weight: 16, detail: 'Original heritage construction, restoration carried out by a specialist conservation firm' },
      { label: 'School Zone', weight: 14, detail: 'Zoned for a well-regarded but not top-tier school' },
      { label: 'Heritage Premium', weight: 60, detail: 'Protected heritage status and architectural rarity are the dominant value driver — these plots rarely come to market' }
    ]
  },

  'Modern Luxury Villa': {
    locality: 'Contemporary Heights',
    comps: [
      { name: 'Contemporary Heights Villa 12', price: 3300000, sqft: 5800, distanceKm: 0.2, note: 'Similar smart-home spec, smaller pool' },
      { name: 'The Heights Collection B4', price: 3650000, sqft: 6100, distanceKm: 0.6, note: 'Slightly larger, comparable automation' },
      { name: 'Skyview Villas Phase 1', price: 3250000, sqft: 5700, distanceKm: 0.9, note: 'Older automation system, similar size' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.6 },
      { month: 'Feb', index: 103.2 },
      { month: 'Mar', index: 105.0 },
      { month: 'Apr', index: 107.1 },
      { month: 'May', index: 109.0 },
      { month: 'Jun', index: 110.8 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 14, detail: '30-minute drive to nearest metro; this is a car-first, low-density luxury suburb' },
      { label: 'Builder Reputation', weight: 22, detail: 'Builder specializes in smart-home villas with strong after-sales support' },
      { label: 'School Zone', weight: 18, detail: 'Zoned for a newer international school gaining reputation quickly' },
      { label: 'Technology & Amenities', weight: 46, detail: 'Full IoT integration, home theater, and wine cellar are uncommon at this price point and are the main driver of recent appreciation' }
    ]
  },

  'Contemporary Estate': {
    locality: 'Prestige Enclave',
    comps: [
      { name: 'Prestige Enclave Estate 9', price: 2700000, sqft: 5400, distanceKm: 0.1, note: 'Same enclave, comparable finish level' },
      { name: 'Enclave Residences West', price: 2950000, sqft: 5650, distanceKm: 0.4, note: 'Slightly larger plot' },
      { name: 'Prestige Court 3', price: 2650000, sqft: 5300, distanceKm: 0.3, note: 'Marginally smaller, similar amenities' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.7 },
      { month: 'Feb', index: 101.6 },
      { month: 'Mar', index: 102.4 },
      { month: 'Apr', index: 103.3 },
      { month: 'May', index: 104.1 },
      { month: 'Jun', index: 105.0 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 16, detail: '22-minute drive to the nearest station; secondary to gated-community appeal here' },
      { label: 'Builder Reputation', weight: 24, detail: 'Well-established developer with multiple successful enclaves citywide' },
      { label: 'School Zone', weight: 26, detail: 'Strong school zoning is a significant factor pulling family buyers to this enclave' },
      { label: 'Gated Community & Security', weight: 34, detail: '24/7 security and a tight-knit gated community consistently commands a premium over comparable open-plot estates' }
    ]
  },

  'Beachfront Villa': {
    locality: 'Coastal Paradise',
    comps: [
      { name: 'Coastal Paradise Villa 6', price: 4000000, sqft: 6200, distanceKm: 0.1, note: 'Direct beach access, comparable spec' },
      { name: 'Paradise Cove Estate', price: 4450000, sqft: 6500, distanceKm: 0.5, note: 'Larger plot, similar beach frontage' },
      { name: 'The Shoreline Villas', price: 3850000, sqft: 6000, distanceKm: 0.8, note: 'Slightly set back from beach, otherwise comparable' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.0 },
      { month: 'Feb', index: 104.3 },
      { month: 'Mar', index: 106.9 },
      { month: 'Apr', index: 109.8 },
      { month: 'May', index: 112.5 },
      { month: 'Jun', index: 115.4 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 6, detail: 'No metro access; this is a destination/lifestyle market, not a commuter one' },
      { label: 'Builder Reputation', weight: 14, detail: 'Coastal specialist builder with strong storm-resilience engineering' },
      { label: 'School Zone', weight: 4, detail: 'Negligible — this locality is dominated by second-home and vacation buyers' },
      { label: 'Beachfront Access', weight: 76, detail: 'Direct, private beach access is by far the dominant price factor; non-beachfront villas just 500m inland sell for 25-30% less' }
    ]
  },

  'Heritage Manor': {
    locality: 'Old Town - Historic Area',
    comps: [
      { name: 'Old Town Manor House 3', price: 2100000, sqft: 4900, distanceKm: 0.2, note: 'Similar period, slightly smaller garden' },
      { name: 'Historic Quarter Estate', price: 2300000, sqft: 5100, distanceKm: 0.4, note: 'Larger, comparable restoration quality' },
      { name: 'Old Town Residence 11', price: 2050000, sqft: 4800, distanceKm: 0.1, note: 'Same street, comparable specification' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.3 },
      { month: 'Feb', index: 100.8 },
      { month: 'Mar', index: 101.2 },
      { month: 'Apr', index: 101.7 },
      { month: 'May', index: 102.0 },
      { month: 'Jun', index: 102.5 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 20, detail: '10-minute walk to Old Town station, decent but not exceptional connectivity' },
      { label: 'Builder Reputation', weight: 12, detail: 'Original period construction; no modern builder attribution applies' },
      { label: 'School Zone', weight: 16, detail: 'Average school zoning for the district' },
      { label: 'Historic & Architectural Value', weight: 52, detail: 'Listed historic facade and original architectural detailing make this scarce inventory — the primary driver of price' }
    ]
  },

  'Minimalist Villa': {
    locality: 'Design District',
    comps: [
      { name: 'Design District Villa 5', price: 2500000, sqft: 5000, distanceKm: 0.2, note: 'Similar minimalist design language' },
      { name: 'The Atelier Residences', price: 2750000, sqft: 5250, distanceKm: 0.5, note: 'Slightly larger, comparable architect pedigree' },
      { name: 'Design Quarter Villa 9', price: 2450000, sqft: 4950, distanceKm: 0.3, note: 'Marginally smaller, similar finish quality' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.0 },
      { month: 'Feb', index: 102.1 },
      { month: 'Mar', index: 103.4 },
      { month: 'Apr', index: 104.9 },
      { month: 'May', index: 106.2 },
      { month: 'Jun', index: 107.6 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 18, detail: '15-minute walk to the nearest station, average for this villa segment' },
      { label: 'Builder Reputation', weight: 20, detail: 'Boutique builder known for architect-led minimalist design' },
      { label: 'School Zone', weight: 14, detail: 'Reasonable zoning, not a primary draw for this buyer profile' },
      { label: 'Design Pedigree', weight: 48, detail: 'Named-architect design and material specification drive a clear premium over generic villas of similar size' }
    ]
  },

  'Luxury Estate': {
    locality: 'Prestige Enclave',
    comps: [
      { name: 'Prestige Enclave Grand Estate', price: 3050000, sqft: 5900, distanceKm: 0.2, note: 'Comparable size, similar amenity set' },
      { name: 'Enclave Crown Residences', price: 3350000, sqft: 6150, distanceKm: 0.5, note: 'Larger plot, marginally higher specification' },
      { name: 'Prestige Court Estate 2', price: 2950000, sqft: 5800, distanceKm: 0.3, note: 'Slightly smaller, comparable security setup' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.8 },
      { month: 'Feb', index: 101.7 },
      { month: 'Mar', index: 102.7 },
      { month: 'Apr', index: 103.8 },
      { month: 'May', index: 104.7 },
      { month: 'Jun', index: 105.7 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 16, detail: '20-minute drive to the nearest station; secondary consideration for this enclave' },
      { label: 'Builder Reputation', weight: 22, detail: 'Same established developer behind multiple Prestige Enclave phases' },
      { label: 'School Zone', weight: 24, detail: 'Strong school zoning continues to be a meaningful driver for family buyers' },
      { label: 'Plot Size & Privacy', weight: 38, detail: 'Larger-than-typical plot size with mature landscaping commands a clear premium within the enclave' }
    ]
  },

  'Oceanfront Villa': {
    locality: 'Exclusive Beachfront',
    comps: [
      { name: 'Exclusive Beachfront Villa 2', price: 4350000, sqft: 6500, distanceKm: 0.1, note: 'Direct ocean frontage, comparable specification' },
      { name: 'Oceanview Estates Phase 2', price: 4700000, sqft: 6800, distanceKm: 0.4, note: 'Larger plot, similar frontage quality' },
      { name: 'The Beachfront Collection 4', price: 4150000, sqft: 6300, distanceKm: 0.6, note: 'Slightly smaller, comparable access' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.4 },
      { month: 'Feb', index: 105.0 },
      { month: 'Mar', index: 107.9 },
      { month: 'Apr', index: 111.2 },
      { month: 'May', index: 114.3 },
      { month: 'Jun', index: 117.8 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 4, detail: 'No transit access; entirely a destination market priced on lifestyle, not commute' },
      { label: 'Builder Reputation', weight: 12, detail: 'Specialist coastal builder with strong engineering for ocean exposure' },
      { label: 'School Zone', weight: 4, detail: 'Negligible — buyer profile here is overwhelmingly second-home or investment' },
      { label: 'Ocean Frontage', weight: 80, detail: 'Unobstructed direct ocean frontage is the single dominant price factor in this micro-market, more than any other variable combined' }
    ]
  },

  // ---------------- NEW LAUNCHES ----------------
  // Pre-launch / under-construction inventory: "Starting" prices, so the
  // comps and trend reflect launch-phase pricing dynamics rather than a
  // resale market (early-bird pricing tends to rise as construction
  // progresses, which is reflected in the upward trend lines below).

  'Skyline Towers': {
    locality: 'Downtown - Financial District',
    comps: [
      { name: 'Financial District Heights (2025 launch)', price: 480000, sqft: null, distanceKm: 0.3, note: 'Comparable launch-phase pricing, similar tower height' },
      { name: 'Downtown Vista Towers (under construction)', price: 510000, sqft: null, distanceKm: 0.5, note: 'Slightly higher starting price, fewer total units' },
      { name: 'Central Sky Residences (pre-launch)', price: 465000, sqft: null, distanceKm: 0.7, note: 'Marginally lower starting price, smaller floor plates' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.0 },
      { month: 'Feb', index: 104.5 },
      { month: 'Mar', index: 107.0 },
      { month: 'Apr', index: 109.8 },
      { month: 'May', index: 112.0 },
      { month: 'Jun', index: 114.5 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 32, detail: 'Direct connection planned to Downtown Central interchange upon completion' },
      { label: 'Builder Reputation', weight: 26, detail: 'Premium Tower Group track record supports strong early-bird absorption rates' },
      { label: 'School Zone', weight: 10, detail: 'Limited relevance — financial district draws mostly young professionals and investors' },
      { label: 'Pre-Launch Pricing Curve', weight: 32, detail: 'Early-phase pricing typically rises 12-18% by possession; current price reflects an early-stage entry point' }
    ]
  },

  'Marina Residences': {
    locality: 'Waterfront - Marina District',
    comps: [
      { name: 'Marina Bay Launch Phase 1', price: 395000, sqft: null, distanceKm: 0.2, note: 'Similar waterfront positioning, comparable unit mix' },
      { name: 'Waterfront Crescent (pre-launch)', price: 420000, sqft: null, distanceKm: 0.6, note: 'Slightly higher entry price, larger units on average' },
      { name: 'Anchor Point Residences', price: 380000, sqft: null, distanceKm: 0.9, note: 'Lower entry price, marginally further from the marina' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.5 },
      { month: 'Feb', index: 103.2 },
      { month: 'Mar', index: 105.4 },
      { month: 'Apr', index: 107.6 },
      { month: 'May', index: 109.5 },
      { month: 'Jun', index: 111.8 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 20, detail: '18-minute walk to nearest station; waterfront lifestyle outweighs transit convenience here' },
      { label: 'Builder Reputation', weight: 24, detail: 'Solid mid-tier developer with prior waterfront delivery experience' },
      { label: 'School Zone', weight: 12, detail: 'Average zoning, secondary factor for this buyer segment' },
      { label: 'Waterfront Pre-Launch Premium', weight: 44, detail: 'Marina-facing pre-launch units in this district have historically appreciated faster than inland counterparts' }
    ]
  },

  'Green Valley Villas': {
    locality: 'Suburban - Nature Reserve',
    comps: [
      { name: 'Nature Reserve Villas Phase 1', price: 610000, sqft: null, distanceKm: 0.4, note: 'Similar eco-positioning, comparable plot sizes' },
      { name: 'Valley View Estates (pre-launch)', price: 650000, sqft: null, distanceKm: 0.8, note: 'Slightly higher price, larger average plot' },
      { name: 'Greenwood Launch Collection', price: 590000, sqft: null, distanceKm: 1.1, note: 'Lower entry price, further from reserve boundary' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.9 },
      { month: 'Feb', index: 101.9 },
      { month: 'Mar', index: 103.0 },
      { month: 'Apr', index: 104.2 },
      { month: 'May', index: 105.3 },
      { month: 'Jun', index: 106.6 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 8, detail: 'Car-dependent suburban location by design; not a connectivity-led market' },
      { label: 'Builder Reputation', weight: 22, detail: 'Builder has prior experience with eco-focused suburban developments' },
      { label: 'School Zone', weight: 28, detail: 'Strong family-school zoning is a major driver for this villa segment' },
      { label: 'Nature Reserve Adjacency', weight: 42, detail: 'Direct boundary access to the nature reserve is the standout differentiator versus other suburban launches' }
    ]
  },

  'Tech Park Apartments': {
    locality: 'Innovation Hub - Tech Zone',
    comps: [
      { name: 'Innovation Hub Residences (launch)', price: 330000, sqft: null, distanceKm: 0.2, note: 'Comparable pricing, similar proximity to tech campuses' },
      { name: 'Tech Zone Heights (pre-launch)', price: 345000, sqft: null, distanceKm: 0.4, note: 'Slightly higher price, newer building specification' },
      { name: 'Campus View Apartments', price: 315000, sqft: null, distanceKm: 0.6, note: 'Lower entry price, marginally further from campuses' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 103.0 },
      { month: 'Feb', index: 106.2 },
      { month: 'Mar', index: 109.8 },
      { month: 'Apr', index: 113.0 },
      { month: 'May', index: 116.5 },
      { month: 'Jun', index: 120.1 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 24, detail: 'New transit line under construction directly serving the Tech Zone, expected to boost connectivity sharply on completion' },
      { label: 'Builder Reputation', weight: 18, detail: 'Newer entrant builder, limited but clean track record so far' },
      { label: 'School Zone', weight: 6, detail: 'Minimal relevance — buyer base is dominated by tech employees, not families' },
      { label: 'Tech-Employer Density', weight: 52, detail: 'Highest concentration of tech campuses in the city is driving the fastest price appreciation of any locality tracked here' }
    ]
  },

  'Luxury Penthouses': {
    locality: 'Elite Tower - Premium Location',
    comps: [
      { name: 'Elite Tower Penthouse Reserve', price: 920000, sqft: null, distanceKm: 0.1, note: 'Same tower, different floor band, comparable specification' },
      { name: 'Premium Location Sky Collection', price: 985000, sqft: null, distanceKm: 0.5, note: 'Slightly higher price, marginally larger units' },
      { name: 'The Pinnacle (pre-launch)', price: 875000, sqft: null, distanceKm: 0.8, note: 'Lower entry price, fewer premium finishes included' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.8 },
      { month: 'Feb', index: 103.9 },
      { month: 'Mar', index: 106.3 },
      { month: 'Apr', index: 108.9 },
      { month: 'May', index: 111.2 },
      { month: 'Jun', index: 113.7 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 18, detail: '12-minute walk to nearest station; secondary to exclusivity for this buyer segment' },
      { label: 'Builder Reputation', weight: 26, detail: 'Flagship luxury developer with a strong delivery record on prior penthouse collections' },
      { label: 'School Zone', weight: 6, detail: 'Minimal influence on this ultra-premium segment' },
      { label: 'Exclusivity & Pre-Launch Allocation', weight: 50, detail: 'Limited penthouse inventory and early-allocation pricing is the dominant factor, with strong appreciation expected by completion' }
    ]
  },

  'Heritage Mansions': {
    locality: 'Historic Quarter - Premium Location',
    comps: [
      { name: 'Historic Quarter Estate Collection', price: 1450000, sqft: null, distanceKm: 0.3, note: 'Similar heritage-inspired design, comparable launch pricing' },
      { name: 'Premium Location Manor Launch', price: 1580000, sqft: null, distanceKm: 0.6, note: 'Higher price, larger average plot size' },
      { name: 'Quarter View Residences', price: 1380000, sqft: null, distanceKm: 0.9, note: 'Lower entry price, less heritage detailing' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 100.7 },
      { month: 'Feb', index: 101.5 },
      { month: 'Mar', index: 102.4 },
      { month: 'Apr', index: 103.4 },
      { month: 'May', index: 104.3 },
      { month: 'Jun', index: 105.3 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 14, detail: '20-minute walk to nearest station; this quarter prioritizes character over convenience' },
      { label: 'Builder Reputation', weight: 20, detail: 'Builder specializes in heritage-style new construction with strong craftsmanship reviews' },
      { label: 'School Zone', weight: 18, detail: 'Reasonably strong zoning supports steady family-buyer interest' },
      { label: 'Heritage-Style Design', weight: 48, detail: 'Period-inspired architecture in a new-build format is rare in this city and is the primary price driver' }
    ]
  },

  'Urban Lofts': {
    locality: 'Downtown - Creative Hub',
    comps: [
      { name: 'Creative Hub Loft Collection', price: 365000, sqft: null, distanceKm: 0.2, note: 'Comparable industrial-style finish, similar launch pricing' },
      { name: 'Downtown Artist Lofts (pre-launch)', price: 390000, sqft: null, distanceKm: 0.5, note: 'Slightly higher price, larger average unit size' },
      { name: 'The Foundry Residences', price: 345000, sqft: null, distanceKm: 0.7, note: 'Lower entry price, fewer creative-studio amenities' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 102.3 },
      { month: 'Feb', index: 104.9 },
      { month: 'Mar', index: 107.8 },
      { month: 'Apr', index: 110.5 },
      { month: 'May', index: 113.1 },
      { month: 'Jun', index: 116.0 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 28, detail: '7-minute walk to a major downtown interchange' },
      { label: 'Builder Reputation', weight: 18, detail: 'Boutique builder focused on adaptive industrial-to-residential conversions' },
      { label: 'School Zone', weight: 8, detail: 'Minimal relevance for this creative-professional buyer profile' },
      { label: 'Creative District Demand', weight: 46, detail: 'Rapid gentrification of the surrounding creative hub is the main driver of the steep recent price trend' }
    ]
  },

  'Wellness Retreat': {
    locality: 'Mountain View - Health & Wellness',
    comps: [
      { name: 'Health & Wellness Retreat Phase 1', price: 540000, sqft: null, distanceKm: 0.5, note: 'Comparable wellness-focused amenities, similar launch pricing' },
      { name: 'Mountain View Sanctuary (pre-launch)', price: 575000, sqft: null, distanceKm: 0.9, note: 'Higher price, larger spa and wellness facilities' },
      { name: 'Serenity Heights Launch', price: 510000, sqft: null, distanceKm: 1.3, note: 'Lower entry price, fewer wellness amenities included' }
    ],
    trend: [
      { month: 'Dec', index: 100 },
      { month: 'Jan', index: 101.0 },
      { month: 'Feb', index: 102.1 },
      { month: 'Mar', index: 103.4 },
      { month: 'Apr', index: 104.8 },
      { month: 'May', index: 106.0 },
      { month: 'Jun', index: 107.4 }
    ],
    drivers: [
      { label: 'Metro Connectivity', weight: 6, detail: 'No meaningful transit access; this is a destination wellness market, not a commuter one' },
      { label: 'Builder Reputation', weight: 16, detail: 'Builder has a niche but well-regarded portfolio of wellness-focused developments' },
      { label: 'School Zone', weight: 4, detail: 'Negligible — buyer base is largely retirees and wellness-focused second-home buyers' },
      { label: 'Wellness Amenity Set', weight: 74, detail: 'Scale and quality of on-site wellness facilities (spa, mountain trails, clinical wellness staff) is overwhelmingly the main price driver' }
    ]
  }
};

// ============================================
// HELPERS
// ============================================

// Parses "$1,200,000" or "Starting $450,000" into a number
function parsePriceToNumber(priceText) {
  const match = priceText.replace(/,/g, '').match(/(\d+(\.\d+)?)/);
  return match ? parseFloat(match[1]) : null;
}

function formatCurrency(num) {
  if (num === null || num === undefined) return 'N/A';
  return '$' + Math.round(num).toLocaleString('en-US');
}

// Computes overall % change from the first to last point in a trend array
function computeTrendChangePct(trend) {
  if (!trend || trend.length < 2) return 0;
  const first = trend[0].index;
  const last = trend[trend.length - 1].index;
  return ((last - first) / first) * 100;
}

// Builds a one-line verdict sentence from trend + comps automatically
function buildVerdict(propertyPrice, comps, trendChangePct, locality) {
  const compPrices = comps.map(c => c.price).filter(p => typeof p === 'number');
  const avgComp = compPrices.length ? compPrices.reduce((a, b) => a + b, 0) / compPrices.length : null;

  let positionPhrase = 'in line with';
  if (avgComp) {
    const diffPct = ((propertyPrice - avgComp) / avgComp) * 100;
    if (diffPct > 4) positionPhrase = `about ${Math.round(diffPct)}% above`;
    else if (diffPct < -4) positionPhrase = `about ${Math.abs(Math.round(diffPct))}% below`;
    else positionPhrase = 'in line with';
  }

  const trendPhrase = trendChangePct > 0.5
    ? `prices in ${locality} have risen ${trendChangePct.toFixed(1)}% over the past 6 months`
    : trendChangePct < -0.5
      ? `prices in ${locality} have fallen ${Math.abs(trendChangePct).toFixed(1)}% over the past 6 months`
      : `prices in ${locality} have stayed roughly flat over the past 6 months`;

  return `This property is priced ${positionPhrase} comparable listings nearby, and ${trendPhrase}.`;
}

// Main entry point used by script.js — returns a fully-built reasoning
// object for a given property title + price text, or null if no data
// exists for that property.
function getPriceReasoning(title, priceText) {
  const data = PRICE_REASONING_DATA[title];
  if (!data) return null;

  const propertyPrice = parsePriceToNumber(priceText);
  const trendChangePct = computeTrendChangePct(data.trend);
  const verdict = buildVerdict(propertyPrice, data.comps, trendChangePct, data.locality);

  return {
    locality: data.locality,
    propertyPrice,
    comps: data.comps,
    trend: data.trend,
    trendChangePct,
    drivers: data.drivers,
    verdict
  };
}
