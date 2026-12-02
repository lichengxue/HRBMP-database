
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const DATA_VERSION = '1.2.8';
const DATA_REQUEST_VERSION = `${DATA_VERSION}-${Date.now()}`;
const DEMO_SUPABASE_URL = window.HRBMP_CONFIG?.supabaseUrl || 'https://vnqulddrlhkftcqpekpl.supabase.co';
const DEMO_SUPABASE_KEY_STORAGE = 'hrbmp_demo_supabase_publishable_key';
const DEMO_ADMIN_EMAIL = 'chengxue.li@stonybrook.edu';
const DEMO_ARCHIVE_SELECT = [
  'sample_id',
  'program',
  'sample_date',
  'river_mile',
  'river_region_number',
  'river_region_name',
  'taxon_code',
  'common_name',
  'scientific_name',
  'young_of_year_count_corrected',
  'yearling_count_corrected',
  'older_count_corrected',
  'yearling_and_older_count_corrected',
  'total_count_corrected',
  'asset_kind',
  'storage_bucket',
  'storage_object_path',
  'original_file_name',
  'mime_type',
  'file_size_bytes',
  'image_view',
  'sheet_code',
  'effective_access_level'
].join(',');
const ADMIN_REQUEST_SELECT = [
  'request_id',
  'created_at',
  'request_status',
  'requester_name',
  'requester_email',
  'requester_affiliation',
  'intended_use',
  'request_notes',
  'selected_program',
  'selected_species',
  'selected_region',
  'selected_sample_id',
  'year_start',
  'year_end',
  'requested_data_types',
  'matching_row_count',
  'public_row_count',
  'request_summary',
  'request_payload'
].join(',');

const DEMO_REGION_CODE_LABELS = {
  BT: 'BT - Battery',
  YK: 'YK - Yonkers',
  TZ: 'TZ - Tappan Zee',
  CH: 'CH - Croton-Haverstraw',
  IP: 'IP - Indian Point',
  WP: 'WP - West Point',
  CW: 'CW - Cornwall',
  PK: 'PK - Poughkeepsie',
  HP: 'HP - Hyde Park',
  KG: 'KG - Kingston',
  SG: 'SG - Saugerties',
  CS: 'CS - Catskill',
  AL: 'AL - Albany'
};


const BIOLOGICAL_MONITORING_PROGRAMS = [
  'Long River Survey',
  'Fall Juvenile Survey',
  'Beach Seine Survey'
];

const HUDSON_BOUNDS = [
  [40.45, -74.35],
  [42.95, -73.35]
];

const DEFAULT_BASEMAP = 'street';
const MAP_BASEMAPS = {
  street: {
    label: 'Streets',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }
  },
  light: {
    label: 'Light Gray Canvas',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    options: {
      maxZoom: 16,
      attribution: 'Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community'
    }
  },
  topographic: {
    label: 'Topographic',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 17,
      attribution: '&copy; OpenStreetMap contributors, SRTM | OpenTopoMap'
    }
  },
  satellite: {
    label: 'Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri'
    }
  }
};

const HRBMP_REGIONS = [
  { number: 0, name: 'Battery', code: 'BT', river_mile_range: '0–11', min_river_mile: 0, max_river_mile: 11, latitude: 40.62, longitude: -74.03 },
  { number: 1, name: 'Yonkers', code: 'YK', river_mile_range: '12–23', min_river_mile: 12, max_river_mile: 23, latitude: 40.9, longitude: -73.9 },
  { number: 2, name: 'Tappan Zee', code: 'TZ', river_mile_range: '24–33', min_river_mile: 24, max_river_mile: 33, latitude: 41.06, longitude: -73.9 },
  { number: 3, name: 'Croton-Haverstraw', code: 'CH', river_mile_range: '34–38', min_river_mile: 34, max_river_mile: 38, latitude: 41.2, longitude: -73.91 },
  { number: 4, name: 'Indian Point', code: 'IP', river_mile_range: '39–46', min_river_mile: 39, max_river_mile: 46, latitude: 41.3, longitude: -73.95 },
  { number: 5, name: 'West Point', code: 'WP', river_mile_range: '47–55', min_river_mile: 47, max_river_mile: 55, latitude: 41.4, longitude: -73.96 },
  { number: 6, name: 'Cornwall', code: 'CW', river_mile_range: '56–61', min_river_mile: 56, max_river_mile: 61, latitude: 41.47, longitude: -74.0 },
  { number: 7, name: 'Poughkeepsie', code: 'PK', river_mile_range: '62–76', min_river_mile: 62, max_river_mile: 76, latitude: 41.67, longitude: -73.94 },
  { number: 8, name: 'Hyde Park', code: 'HP', river_mile_range: '77–85', min_river_mile: 77, max_river_mile: 85, latitude: 41.82, longitude: -73.95 },
  { number: 9, name: 'Kingston', code: 'KG', river_mile_range: '86–93', min_river_mile: 86, max_river_mile: 93, latitude: 41.93, longitude: -73.96 },
  { number: 10, name: 'Saugerties', code: 'SG', river_mile_range: '94–106', min_river_mile: 94, max_river_mile: 106, latitude: 42.07, longitude: -73.93 },
  { number: 11, name: 'Catskill', code: 'CS', river_mile_range: '107–124', min_river_mile: 107, max_river_mile: 124, latitude: 42.22, longitude: -73.86 },
  { number: 12, name: 'Albany', code: 'AL', river_mile_range: '125–152', min_river_mile: 125, max_river_mile: 152, latitude: 42.58, longitude: -73.75 }
];

const HRBMP_REGIONS_BY_NAME = new Map(HRBMP_REGIONS.map((region) => [region.name.toLowerCase(), region]));

const EMPTY_METADATA = {
  datasets: [], variables: [], programs: [], regions: [], sources: [],
  access_levels: [], roles: [], dataset_access_policy: [], dataset_role_permissions: []
};

// Approximate reference points for region labels/dividers, not a river geometry.
const HUDSON_REGION_REFERENCE_POINTS = [
  { river_mile: 0, latitude: 40.55, longitude: -74.03 },
  { river_mile: 11, latitude: 40.72, longitude: -74.00 },
  { river_mile: 23, latitude: 40.94, longitude: -73.90 },
  { river_mile: 33, latitude: 41.10, longitude: -73.87 },
  { river_mile: 38, latitude: 41.20, longitude: -73.91 },
  { river_mile: 46, latitude: 41.31, longitude: -73.95 },
  { river_mile: 55, latitude: 41.41, longitude: -73.96 },
  { river_mile: 61, latitude: 41.47, longitude: -74.01 },
  { river_mile: 76, latitude: 41.70, longitude: -73.94 },
  { river_mile: 85, latitude: 41.84, longitude: -73.95 },
  { river_mile: 93, latitude: 41.93, longitude: -73.96 },
  { river_mile: 106, latitude: 42.08, longitude: -73.93 },
  { river_mile: 124, latitude: 42.26, longitude: -73.80 },
  { river_mile: 152, latitude: 42.65, longitude: -73.75 }
];


const ENV_SOURCES = {
  hrbmp: {
    label: 'HRBMP Database',
    variables: [
      'mean_temperature_c', 'mean_dissolved_oxygen_mg_l', 'mean_conductivity_us_cm',
      'sampling_depth_m', 'mean_ph', 'mean_turbidity_ntu'
    ]
  }
};

const ENV_VARIABLES = {
  mean_ph: { source: 'hrbmp', label: 'pH', unit: '', colors: ['#1e8f84', '#2f6f9f', '#bd7a1e'] },
  mean_turbidity_ntu: { source: 'hrbmp', label: 'Turbidity', unit: 'NTU', colors: ['#2f6f9f', '#1e8f84', '#bd7a1e'] },
  mean_temperature_c: {
    source: 'hrbmp',
    label: 'Water temperature',
    unit: '°C',
    colors: ['#2f6f9f', '#1e8f84', '#bd7a1e']
  },
  mean_dissolved_oxygen_mg_l: {
    source: 'hrbmp',
    label: 'Dissolved oxygen',
    unit: 'mg/L',
    colors: ['#c85b4f', '#bd7a1e', '#1e8f84']
  },
  mean_conductivity_us_cm: {
    source: 'hrbmp',
    label: 'Conductivity',
    unit: 'µS/cm',
    colors: ['#1e8f84', '#2f6f9f', '#6f61a8']
  },
  sampling_depth_m: {
    source: 'hrbmp',
    label: 'Sampling depth',
    unit: 'm',
    colors: ['#bd7a1e', '#2f6f9f', '#173330']
  }
};

function environmentalVariableLabel(key) {
  const variable = ENV_VARIABLES[key];
  return variable ? `${variable.label}${variable.unit ? ` (${variable.unit})` : ''}` : key;
}

const KEY_SPECIES_NAMES = [
  'Atlantic tomcod',
  'American shad',
  'Striped bass',
  'White perch',
  'Bay anchovy',
  'Alewife',
  'Blueback herring',
  'Rainbow smelt',
  'Yellow perch',
  'Spottail shiner',
  'Bluefish',
  'Hogchoker',
  'Atlantic menhaden'
];

const HIGHLIGHT_SPECIES_ORDER = KEY_SPECIES_NAMES;

const ALL_SPECIES_NAMES = [
  'Silver lamprey',
  'American brook lamprey',
  'Sea lamprey',
  'Smooth dogfish',
  'Spiny dogfish',
  'Little skate',
  'Barndoor skate',
  'Bluntnose stingray',
  'Shortnose sturgeon',
  'Lake sturgeon',
  'Atlantic sturgeon',
  'Longnose gar',
  'Bowfin',
  'American eel',
  'Blueback herring',
  'Hickory shad',
  'Alewife',
  'American shad',
  'Atlantic menhaden',
  'Atlantic herring',
  'Gizzard shad',
  'Bay anchovy',
  'Central stoneroller',
  'Goldfish',
  'Redside dace',
  'Grass carp',
  'Satinfin shiner',
  'Spotfin shiner',
  'Common carp',
  'Cutlips minnow',
  'Brassy minnow',
  'Eastern silvery minnow',
  'Bridle shiner',
  'Ironcolor shiner',
  'Common shiner',
  'Pearl dace',
  'Hornyhead chub',
  'Golden shiner',
  'Emerald shiner',
  'Blackchin shiner',
  'Blacknose shiner',
  'Spottail shiner',
  'Bluntnose minnow',
  'Fathead minnow',
  'Longnose dace',
  'Creek chub',
  'Fallfish',
  'White sucker',
  'Northern hog sucker',
  'Shorthead redhorse',
  'White catfish',
  'Yellow bullhead',
  'Brown bullhead',
  'Channel catfish',
  'Stonecat',
  'Tadpole madtom',
  'Margined madtom',
  'Redfin pickerel',
  'Northern pike',
  'Chain pickerel',
  'Eastern mudminnow',
  'Rainbow smelt',
  'Lake whitefish',
  'Rainbow trout',
  'Atlantic salmon',
  'Brown trout',
  'Brook trout',
  'Lake trout',
  'Trout-perch',
  'Atlantic tomcod',
  'Oyster toadfish',
  'Atlantic needlefish',
  'Banded killifish',
  'Mummichog',
  'Striped killifish',
  'Brook silverside',
  'Atlantic silverside',
  'Fourspine stickleback',
  'Threespine stickleback',
  'Lined seahorse',
  'Northern pipefish',
  'Northern sea robin',
  'Striped sea robin',
  'Longhorn sculpin',
  'White perch',
  'Striped bass',
  'Black sea bass',
  'Mud sunfish',
  'Rock bass',
  'Redbreast sunfish',
  'Pumpkinseed',
  'Bluegill',
  'Smallmouth bass',
  'Largemouth bass',
  'Black crappie',
  'Tessellated darter',
  'Yellow perch',
  'Walleye',
  'Bluefish',
  'Weakfish',
  'Spot',
  'Atlantic croaker',
  'Black drum',
  'Striped mullet',
  'Tautog',
  'Cunner',
  'Naked goby',
  'Atlantic mackerel',
  'Butterfish',
  'Summer flounder',
  'Winter flounder',
  'Windowpane',
  'Hogchoker',
  'Northern puffer'
];

const SCIENTIFIC_NAME_LOOKUP = {
  'Atlantic tomcod': 'Microgadus tomcod',
  'American shad': 'Alosa sapidissima',
  'Striped bass': 'Morone saxatilis',
  'White perch': 'Morone americana',
  'Bay anchovy': 'Anchoa mitchilli',
  Alewife: 'Alosa pseudoharengus',
  'Blueback herring': 'Alosa aestivalis',
  'Rainbow smelt': 'Osmerus mordax',
  'Yellow perch': 'Perca flavescens',
  'Spottail shiner': 'Notropis hudsonius',
  Bluefish: 'Pomatomus saltatrix',
  Hogchoker: 'Trinectes maculatus',
  'Atlantic menhaden': 'Brevoortia tyrannus',
  'Atlantic sturgeon': 'Acipenser oxyrinchus oxyrinchus',
  'American eel': 'Anguilla rostrata'
};

const LEGACY_SPECIES_HIGHLIGHT_CATALOG = [
  {
    catalog_id: 'IMG-AE-2024-0610-01',
    highlight_rank: 1,
    species_common: 'American eel',
    species_scientific: 'Anguilla rostrata',
    image_type: 'Specimen photo',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-CH-04',
    station_name: 'Croton-Haverstraw Nearshore Prototype',
    region: 'Croton-Haverstraw',
    river_mile: 38.6,
    sample_date: '2024-06-10',
    year: 2024,
    month: 6,
    day: 10,
    gear_type: 'Beach seine',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo specimen image metadata for a highlighted HRBMP species.'
  },
  {
    catalog_id: 'IMG-AE-2025-0722-02',
    highlight_rank: 1,
    species_common: 'American eel',
    species_scientific: 'Anguilla rostrata',
    image_type: 'Habitat photo',
    image_count: 1,
    life_stage: 'Glass eel / elver',
    station_id: 'HRBMP-TZ-02',
    station_name: 'Tappan Zee Tributary Mouth Prototype',
    region: 'Tappan Zee',
    river_mile: 25.4,
    sample_date: '2025-07-22',
    year: 2025,
    month: 7,
    day: 22,
    gear_type: 'Fyke net',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Prototype habitat image record connected to eel sampling metadata.'
  },
  {
    catalog_id: 'IMG-AE-2026-0812-03',
    highlight_rank: 1,
    species_common: 'American eel',
    species_scientific: 'Anguilla rostrata',
    image_type: 'Voucher close-up',
    image_count: 1,
    life_stage: 'Adult',
    station_id: 'HRBMP-KG-03',
    station_name: 'Kingston Channel Prototype',
    region: 'Kingston',
    river_mile: 91.1,
    sample_date: '2026-08-12',
    year: 2026,
    month: 8,
    day: 12,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo voucher image record for future verified specimen photos.'
  },
  {
    catalog_id: 'IMG-AS-2024-0508-01',
    highlight_rank: 2,
    species_common: 'Atlantic sturgeon',
    species_scientific: 'Acipenser oxyrinchus oxyrinchus',
    image_type: 'Specimen photo',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-WP-01',
    station_name: 'West Point Deepwater Prototype',
    region: 'West Point',
    river_mile: 52.8,
    sample_date: '2024-05-08',
    year: 2024,
    month: 5,
    day: 8,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo protected-species image metadata for catalog layout testing.'
  },
  {
    catalog_id: 'IMG-AS-2025-0618-02',
    highlight_rank: 2,
    species_common: 'Atlantic sturgeon',
    species_scientific: 'Acipenser oxyrinchus oxyrinchus',
    image_type: 'Gear photo',
    image_count: 1,
    life_stage: 'Subadult',
    station_id: 'HRBMP-IP-02',
    station_name: 'Indian Point Mid-channel Prototype',
    region: 'Indian Point',
    river_mile: 42.7,
    sample_date: '2025-06-18',
    year: 2025,
    month: 6,
    day: 18,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Prototype gear-context record for associating photos with survey events.'
  },
  {
    catalog_id: 'IMG-AS-2026-0924-03',
    highlight_rank: 2,
    species_common: 'Atlantic sturgeon',
    species_scientific: 'Acipenser oxyrinchus oxyrinchus',
    image_type: 'Voucher close-up',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-AL-01',
    station_name: 'Albany Reach Prototype',
    region: 'Albany',
    river_mile: 145.2,
    sample_date: '2026-09-24',
    year: 2026,
    month: 9,
    day: 24,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo close-up record for future morphology or QA review images.'
  },
  {
    catalog_id: 'IMG-AT-2024-0118-01',
    highlight_rank: 3,
    species_common: 'Atlantic tomcod',
    species_scientific: 'Microgadus tomcod',
    image_type: 'Specimen photo',
    image_count: 1,
    life_stage: 'Adult',
    station_id: 'HRBMP-CS-02',
    station_name: 'Catskill Winter Survey Prototype',
    region: 'Catskill',
    river_mile: 113.6,
    sample_date: '2024-01-18',
    year: 2024,
    month: 1,
    day: 18,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo winter specimen image metadata for a highlighted species.'
  },
  {
    catalog_id: 'IMG-AT-2025-0212-02',
    highlight_rank: 3,
    species_common: 'Atlantic tomcod',
    species_scientific: 'Microgadus tomcod',
    image_type: 'Habitat photo',
    image_count: 1,
    life_stage: 'Larval / Early Life Stage',
    station_id: 'HRBMP-SG-03',
    station_name: 'Saugerties Shoal Prototype',
    region: 'Saugerties',
    river_mile: 103.2,
    sample_date: '2025-02-12',
    year: 2025,
    month: 2,
    day: 12,
    gear_type: 'Plankton net',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Prototype habitat record for linking photos to early-season sampling.'
  },
  {
    catalog_id: 'IMG-AT-2026-0315-03',
    highlight_rank: 3,
    species_common: 'Atlantic tomcod',
    species_scientific: 'Microgadus tomcod',
    image_type: 'Voucher close-up',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-PK-01',
    station_name: 'Poughkeepsie Channel Prototype',
    region: 'Poughkeepsie',
    river_mile: 76.9,
    sample_date: '2026-03-15',
    year: 2026,
    month: 3,
    day: 15,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo close-up record for specimen image review workflows.'
  },
  {
    catalog_id: 'IMG-SB-2024-0524-01',
    highlight_rank: 4,
    species_common: 'Striped Bass',
    species_scientific: 'Morone saxatilis',
    image_type: 'Specimen photo',
    image_count: 1,
    life_stage: 'Young-of-year',
    station_id: 'HRBMP-YK-02',
    station_name: 'Yonkers Nearshore Prototype',
    region: 'Yonkers',
    river_mile: 18.7,
    sample_date: '2024-05-24',
    year: 2024,
    month: 5,
    day: 24,
    gear_type: 'Beach seine',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo specimen image metadata for a focal HRBMP fish species.'
  },
  {
    catalog_id: 'IMG-SB-2025-0710-02',
    highlight_rank: 4,
    species_common: 'Striped Bass',
    species_scientific: 'Morone saxatilis',
    image_type: 'Gear photo',
    image_count: 1,
    life_stage: 'Adult',
    station_id: 'HRBMP-BT-01',
    station_name: 'Battery Reach Prototype',
    region: 'Battery',
    river_mile: 2.4,
    sample_date: '2025-07-10',
    year: 2025,
    month: 7,
    day: 10,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Prototype gear image record for event-linked catalog testing.'
  },
  {
    catalog_id: 'IMG-SB-2026-0830-03',
    highlight_rank: 4,
    species_common: 'Striped Bass',
    species_scientific: 'Morone saxatilis',
    image_type: 'Voucher close-up',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-CH-02',
    station_name: 'Croton-Haverstraw Shoreline Prototype',
    region: 'Croton-Haverstraw',
    river_mile: 36.1,
    sample_date: '2026-08-30',
    year: 2026,
    month: 8,
    day: 30,
    gear_type: 'Beach seine',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo close-up metadata for future specimen image QA.'
  },
  {
    catalog_id: 'IMG-WP-2024-0616-01',
    highlight_rank: 5,
    species_common: 'White Perch',
    species_scientific: 'Morone americana',
    image_type: 'Specimen photo',
    image_count: 1,
    life_stage: 'Adult',
    station_id: 'HRBMP-TZ-03',
    station_name: 'Tappan Zee Open-water Prototype',
    region: 'Tappan Zee',
    river_mile: 27.8,
    sample_date: '2024-06-16',
    year: 2024,
    month: 6,
    day: 16,
    gear_type: 'Trawl',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo specimen image record for a common estuarine species.'
  },
  {
    catalog_id: 'IMG-WP-2025-0826-02',
    highlight_rank: 5,
    species_common: 'White Perch',
    species_scientific: 'Morone americana',
    image_type: 'Habitat photo',
    image_count: 1,
    life_stage: 'Juvenile',
    station_id: 'HRBMP-HP-01',
    station_name: 'Hyde Park Nearshore Prototype',
    region: 'Hyde Park',
    river_mile: 82.4,
    sample_date: '2025-08-26',
    year: 2025,
    month: 8,
    day: 26,
    gear_type: 'Beach seine',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Prototype habitat image record for station-linked catalog browsing.'
  },
  {
    catalog_id: 'IMG-WP-2026-0918-03',
    highlight_rank: 5,
    species_common: 'White Perch',
    species_scientific: 'Morone americana',
    image_type: 'Voucher close-up',
    image_count: 1,
    life_stage: 'Young-of-year',
    station_id: 'HRBMP-CW-02',
    station_name: 'Cornwall Backwater Prototype',
    region: 'Cornwall',
    river_mile: 58.3,
    sample_date: '2026-09-18',
    year: 2026,
    month: 9,
    day: 18,
    gear_type: 'Beach seine',
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: 'Pseudo close-up record for future verified catalog images.'
  }
];

const HIGHLIGHT_SPECIES = ALL_SPECIES_NAMES.map((speciesName, index) => {
  const rank = highlightRank(speciesName);
  return {
    prefix: speciesCode(speciesName),
    highlight_rank: rank === 999 ? 1000 + index : rank,
    is_key_species: rank !== 999,
    species_common: speciesName,
    species_scientific: SCIENTIFIC_NAME_LOOKUP[speciesName] || 'Scientific name pending'
  };
});

const CATALOG_LIFE_STAGE_DISTRIBUTION = [
  {
    stage_code: 'EGG',
    life_stage: 'Egg',
    image_type: 'Egg Image',
    station_id: 'HRBMP-AL-01',
    station_name: 'Albany Spawning Reach Prototype',
    region: 'Albany',
    river_mile: 145.2,
    sample_date: '2026-04-28',
    year: 2026,
    month: 4,
    day: 28,
    gear_type: 'Ichthyoplankton net'
  },
  {
    stage_code: 'YSL',
    life_stage: 'Yolk-Sac Larvae',
    image_type: 'Yolk-Sac Larvae Image',
    station_id: 'HRBMP-CS-02',
    station_name: 'Catskill Larval Drift Prototype',
    region: 'Catskill',
    river_mile: 113.6,
    sample_date: '2026-05-12',
    year: 2026,
    month: 5,
    day: 12,
    gear_type: 'Ichthyoplankton net'
  },
  {
    stage_code: 'PYSL',
    life_stage: 'Post-Yolk-Sac Larvae',
    image_type: 'Post-Yolk-Sac Larvae Image',
    station_id: 'HRBMP-PK-01',
    station_name: 'Poughkeepsie Nursery Drift Prototype',
    region: 'Poughkeepsie',
    river_mile: 76.9,
    sample_date: '2026-06-02',
    year: 2026,
    month: 6,
    day: 2,
    gear_type: 'Ichthyoplankton net'
  },
  {
    stage_code: 'YOY',
    life_stage: 'Young Of The Year',
    image_type: 'Young-Of-The-Year Image',
    station_id: 'HRBMP-CH-02',
    station_name: 'Croton-Haverstraw Nearshore Nursery Prototype',
    region: 'Croton-Haverstraw',
    river_mile: 36.1,
    sample_date: '2026-07-21',
    year: 2026,
    month: 7,
    day: 21,
    gear_type: 'Beach seine'
  },
  {
    stage_code: 'YRL',
    life_stage: 'Yearling',
    image_type: 'Yearling Image',
    station_id: 'HRBMP-TZ-03',
    station_name: 'Tappan Zee Open-water Yearling Prototype',
    region: 'Tappan Zee',
    river_mile: 27.8,
    sample_date: '2026-09-18',
    year: 2026,
    month: 9,
    day: 18,
    gear_type: 'Trawl'
  },
  {
    stage_code: 'ADULT',
    life_stage: 'Adult',
    image_type: 'Adult Image',
    station_id: 'HRBMP-BT-01',
    station_name: 'Battery Adult Survey Prototype',
    region: 'Battery',
    river_mile: 2.4,
    sample_date: '2026-10-06',
    year: 2026,
    month: 10,
    day: 6,
    gear_type: 'Trawl'
  }
];

const SPECIES_HIGHLIGHT_CATALOG = HIGHLIGHT_SPECIES.flatMap((species) =>
  CATALOG_LIFE_STAGE_DISTRIBUTION.map((stage, index) => ({
    catalog_id: `IMG-${species.prefix}-${stage.stage_code}-2026-${String(index + 1).padStart(2, '0')}`,
    highlight_rank: species.highlight_rank,
    species_common: species.species_common,
    species_scientific: species.species_scientific,
    is_key_species: species.is_key_species,
    image_type: stage.image_type,
    image_count: 1,
    life_stage: stage.life_stage,
    station_id: stage.station_id,
    station_name: stage.station_name,
    region: stage.region,
    river_mile: stage.river_mile,
    sample_date: stage.sample_date,
    year: stage.year,
    month: stage.month,
    day: stage.day,
    gear_type: stage.gear_type,
    image_url: '',
    source_url: 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: `${stage.life_stage} placeholder image metadata and prototype distribution point for ${species.species_common}.`
  }))
);

const FIELD_SAMPLING_PHOTO_GROUPS = [
  {
    key: 'people',
    heading: 'People With Fish',
    patterns: [
      /holding/i,
      /with channel catfish/i,
      /recording (?:surgeon|sturgeon) data/i,
      /counting hogchoker/i
    ]
  },
  {
    key: 'fish',
    heading: 'Fish',
    patterns: [
      /alewife|anchov|bass|butterfish|catfish|crab|eel|fish|flounder|goby|hake|hogchoker|img 3914|moonfish|perch|sturgeon|sucker|toadfish|tomcod|weakfish/i
    ]
  },
  {
    key: 'cruise',
    heading: 'Cruise And Vessel Photos',
    patterns: [
      /deckhand|nyc|stern|stormy|sunset|waterquality|woody/i
    ]
  }
];

const LAB_SAMPLE_PROCESSING_PHOTO_GROUPS = [
  {
    key: 'sample-processing',
    heading: 'Sample Processing',
    patterns: [
      /doing lab work|processing [12]|rinsing fish/i
    ]
  },
  {
    key: 'digital-archive',
    heading: 'Digital Archive',
    patterns: [
      /fish photography|focusing|high resolution|specimen/i
    ]
  },
  {
    key: 'sample-handling',
    heading: 'Sample Handling And Safety',
    patterns: [
      /exposure|formalin|labels|warehouse/i
    ]
  }
];

const state = {
  ready: false,
  data: null,
  metadata: EMPTY_METADATA,
  biologicalRows: [],
  environmentalRows: [],
  maps: {
    biological: null,
    environmental: null,
    catalog: null
  },
  layers: {
    biological: [],
    environmental: [],
    catalog: []
  },
  baseLayers: {
    biological: null,
    environmental: null,
    catalog: null
  },
  legends: {
    biological: null,
    environmental: null,
    catalog: null
  },
  selectedEnvSource: 'hrbmp',
  selectedCatalogSpecies: null,
  selectedCatalogLifeStage: null,
  demoRows: [],
  demoRowsSource: 'supabase',
  demoLastFilteredRows: [],
  demoApiLoaded: false,
  archiveLoading: false,
  archiveFromCache: false,
  archiveError: '',
  savedSnapshot: null,
  archiveRefreshVersion: 0,
  archivePage: 0,
  catalogPage: 0,
  archiveSelectedIds: null,
  archiveSubmitting: new Set(),
  databasePages: { biological: 0, environmental: 0, catalog: 0 },
  databaseSelections: { biological: null, environmental: null, catalog: null },
  adminClient: null,
  adminClientKey: '',
  adminAuthSubscription: null,
  adminAuthorized: false,
  adminLoadVersion: 0,
  adminRequests: [],
  adminRequestView: 'submitted',
  adminDeliveryInFlight: new Set(),
  adminDeletionInFlight: new Set(),
  adminReviewedRequestIds: new Set(),
  adminSessionEmail: ''
};

document.addEventListener('DOMContentLoaded', () => {
  organizeFieldSamplingGallery();
  organizeLabSampleProcessingGallery();
  initTabs();
  initNavigationMenus();
  bindFishTalesSearch();
  state.data = emptyLiveData();
  state.ready = true;
  renderAll();
  bindControls();
  refreshActiveMap();
  initializeArchive();
  window.lucide?.createIcons();
});

function initNavigationMenus() {
  const navigation = document.querySelector('.tab-nav');
  if (!navigation) return;
  const menus = new Map();
  navigation.querySelectorAll('.nav-dropdown, .nav-subitem').forEach((node, index) => {
    const trigger = node.querySelector(':scope > a');
    const panel = node.querySelector(':scope > .nav-submenu, :scope > .nav-nested-submenu');
    if (!trigger || !panel) return;
    panel.id ||= `navigation-submenu-${index + 1}`;
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');
    menus.set(node, { node, trigger, panel, pinned: false, timer: null });
  });

  function close(menu) {
    clearTimeout(menu.timer);
    menu.pinned = false;
    menu.node.classList.remove('menu-open');
    menu.trigger.setAttribute('aria-expanded', 'false');
    menus.forEach((child) => { if (child !== menu && menu.node.contains(child.node)) close(child); });
  }

  function position(menu) {
    if (menu.node.classList.contains('nav-dropdown')) {
      menu.panel.style.setProperty('--nav-menu-shift', '0px');
      const bounds = menu.panel.getBoundingClientRect();
      const shift = Math.max(12 - bounds.left, Math.min(0, window.innerWidth - 12 - bounds.right));
      menu.panel.style.setProperty('--nav-menu-shift', `${shift}px`);
      menu.panel.style.maxHeight = window.innerWidth <= 1060 ? `${Math.max(120, window.innerHeight - bounds.top - 12)}px` : '';
    } else {
      menu.node.classList.remove('menu-opens-left');
      menu.panel.style.maxHeight = '';
      if (window.innerWidth > 1060 && menu.panel.getBoundingClientRect().right > window.innerWidth - 12) {
        menu.node.classList.add('menu-opens-left');
      }
      if (window.innerWidth > 1060) {
        menu.panel.style.maxHeight = `${Math.max(100, window.innerHeight - menu.panel.getBoundingClientRect().top - 12)}px`;
      }
    }
  }

  function open(menu) {
    clearTimeout(menu.timer);
    menus.forEach((sibling) => {
      if (sibling !== menu && sibling.node.parentElement === menu.node.parentElement) close(sibling);
    });
    menu.node.classList.add('menu-open');
    menu.trigger.setAttribute('aria-expanded', 'true');
    position(menu);
  }

  function scheduleClose(menu) {
    clearTimeout(menu.timer);
    if (menu.pinned || menu.node.contains(document.activeElement)) return;
    menu.timer = setTimeout(() => close(menu), 350);
  }

  menus.forEach((menu) => {
    menu.node.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      const pinnedSibling = [...menus.values()].some((sibling) => sibling !== menu && sibling.pinned && sibling.node.parentElement === menu.node.parentElement);
      if (!pinnedSibling) open(menu);
    });
    menu.node.addEventListener('pointerleave', () => scheduleClose(menu));
    menu.node.addEventListener('focusout', (event) => {
      if (!menu.node.contains(event.relatedTarget)) scheduleClose(menu);
    });
    menu.trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || (event.key === 'ArrowRight' && menu.node.classList.contains('nav-subitem'))) {
        event.preventDefault();
        open(menu);
        const links = menu.panel.querySelectorAll(':scope > a, :scope > .nav-subitem > a');
        (event.key === 'ArrowUp' ? links[links.length - 1] : links[0])?.focus();
      } else if (event.key === ' ') {
        event.preventDefault();
        menu.trigger.click();
      }
    });
  });

  navigation.addEventListener('click', (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a');
    if (!link) return;
    const menu = menus.get(link.parentElement);
    if (menu?.trigger === link) {
      if (menu.pinned) close(menu);
      else {
        open(menu);
        menus.forEach((ancestor) => {
          if (ancestor.node.contains(menu.node)) { clearTimeout(ancestor.timer); ancestor.pinned = true; }
        });
      }
    } else menus.forEach(close);
  });

  document.addEventListener('pointerdown', (event) => {
    if (!navigation.contains(event.target)) menus.forEach(close);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const active = [...menus.values()].find((menu) => menu.node.classList.contains('menu-open'));
    if (!active) return;
    event.preventDefault();
    menus.forEach(close);
    active.trigger.focus({ preventScroll: true });
  });
  window.addEventListener('resize', () => {
    menus.forEach((menu) => { if (menu.node.classList.contains('menu-open')) position(menu); });
  });
}

function initTabs() {
  const links = document.querySelectorAll('[data-tab-link]');
  const pages = document.querySelectorAll('[data-tab-page]');
  const pageIds = new Set(Array.from(pages).map((page) => page.dataset.tabPage));
  const parentByTab = new Map();

  document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
    const parentLink = Array.from(dropdown.children).find((child) => child.matches('[data-tab-link]'));
    if (!parentLink) return;
    dropdown.querySelectorAll('.nav-submenu [data-tab-link]').forEach((childLink) => {
      parentByTab.set(childLink.dataset.tabLink, parentLink.dataset.tabLink);
    });
  });

  function showTab(tabId, updateHash = true, focusHeading = true) {
    if (tabId === 'research-ongoing-projects' || tabId === 'current-projects' || tabId === 'previous-projects') {
      tabId = tabId === 'previous-projects' ? 'research-previous' : 'education-current-research';
      window.history.replaceState(null, '', `#${tabId}`);
    }
    if (tabId === 'demo' || tabId === 'data-archive') {
      tabId = 'biological-database';
      window.history.replaceState(null, '', `#${tabId}`);
    }
    const nextId = pageIds.has(tabId) ? tabId : 'home';
    const parentId = parentByTab.get(nextId);

    pages.forEach((page) => {
      page.classList.toggle('active', page.dataset.tabPage === nextId);
    });
    document.body.classList.toggle('education-reading-page', nextId === 'educational-materials' || nextId === 'education-fish-tales' || nextId === 'education-classroom' || nextId === 'education-supplementary' || nextId.startsWith('fish-tale-') || nextId.startsWith('activity-'));

    links.forEach((link) => {
      const isMenuParent = link.parentElement?.classList.contains('nav-dropdown');
      const isFishTalesParent = link.dataset.tabLink === 'education-fish-tales' && nextId.startsWith('fish-tale-');
      const isActivitiesParent = link.dataset.tabLink === 'education-classroom' && nextId.startsWith('activity-');
      link.classList.toggle('active', link.dataset.tabLink === nextId || isFishTalesParent || isActivitiesParent || (isMenuParent && link.dataset.tabLink === parentId));
    });

    if (updateHash && window.location.hash !== `#${nextId}`) {
      window.history.pushState(null, '', `#${nextId}`);
    }

    window.dispatchEvent(new CustomEvent('hrbmp-tab-change', { detail: { tabId: nextId } }));

    window.requestAnimationFrame(() => {
      const heading = document.getElementById(nextId)?.querySelector('h1');
      if (heading && focusHeading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }

  const siteSearchForm = document.getElementById('site-search-form');
  const siteSearchInput = document.getElementById('site-search-input');
  const siteSearchOptions = document.getElementById('site-search-options');
  const siteSearchItems = [];
  const siteSearchSeen = new Set();

  function normalizeSiteSearchText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function navSearchLabel(link) {
    const label = link.textContent.trim().replace(/\s+/g, ' ');
    const nestedParent = link.closest('.nav-nested-submenu')
      ?.closest('.nav-subitem')
      ?.querySelector(':scope > a');
    const dropdownParent = link.closest('.nav-submenu')
      ?.closest('.nav-dropdown')
      ?.querySelector(':scope > a');
    const parentLabel = nestedParent && nestedParent !== link
      ? nestedParent.textContent.trim().replace(/\s+/g, ' ')
      : dropdownParent && dropdownParent !== link
        ? dropdownParent.textContent.trim().replace(/\s+/g, ' ')
        : '';

    return parentLabel && parentLabel !== label ? `${parentLabel} - ${label}` : label;
  }

  function addSiteSearchItem(label, action, keywords = '') {
    const cleanLabel = String(label || '').trim().replace(/\s+/g, ' ');
    if (!cleanLabel) return;

    const searchText = normalizeSiteSearchText(`${cleanLabel} ${keywords}`);
    const key = `${cleanLabel.toLowerCase()}|${searchText}`;
    if (siteSearchSeen.has(key)) return;

    siteSearchSeen.add(key);
    siteSearchItems.push({
      label: cleanLabel,
      normalizedLabel: normalizeSiteSearchText(cleanLabel),
      normalizedShortLabel: normalizeSiteSearchText(cleanLabel.split(' - ').at(-1)),
      searchText,
      action
    });

    if (siteSearchOptions) {
      const option = document.createElement('option');
      option.value = cleanLabel;
      siteSearchOptions.append(option);
    }
  }

  function navigateSiteSearchItem(item) {
    item.action();
    if (siteSearchInput) {
      siteSearchInput.value = item.label;
      siteSearchInput.setCustomValidity('');
      siteSearchInput.blur();
    }
  }

  function runSiteSearch(query) {
    const normalizedQuery = normalizeSiteSearchText(query);
    if (!normalizedQuery) return;

    const match = matchSiteSearchItem(siteSearchItems, normalizedQuery);

    if (match) {
      navigateSiteSearchItem(match);
      return;
    }

    if (siteSearchInput) {
      siteSearchInput.setCustomValidity('No matching portal section found.');
      siteSearchInput.reportValidity();
      window.setTimeout(() => siteSearchInput.setCustomValidity(''), 1800);
    }
  }

  if (siteSearchOptions) {
    siteSearchOptions.innerHTML = '';
  }

  document.querySelectorAll('.site-nav [data-tab-link]').forEach((link) => {
    const tabId = link.dataset.tabLink;
    addSiteSearchItem(
      navSearchLabel(link),
      () => showTab(tabId),
      `${tabId.replace(/-/g, ' ')} ${link.textContent}`
    );
  });

  [
    ['Data Sharing Policy - Biological Request', 'biological-data-request', 'biological-data-sharing-policy', 'biological data request must read consent'],
    ['Data Sharing Policy - Environmental Request', 'environmental-data-request', 'environmental-data-sharing-policy', 'environmental data request must read consent'],
  ].forEach(([label, pageId, targetId, keywords]) => {
    addSiteSearchItem(label, () => {
      showTab(pageId);
      const target = document.getElementById(targetId);
      if (!target) return;

      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      });
    }, keywords);
  });

  [
    {
      selector: '[data-curriculum-focus]',
      pageId: 'education-k12-curriculum',
      datasetKey: 'curriculumFocus',
      keywords: 'k 12 curriculum education classroom',
      focus: (sectionId) => focusCurriculumSection(sectionId)
    },
    {
      selector: '[data-fish-tale-focus]',
      pageId: 'education-fish-tales',
      datasetKey: 'fishTaleFocus',
      keywords: 'fish tales species key species',
      focus: (sectionId) => focusEducationTopic('education-fish-tales', 'fish-tale', sectionId)
    },
    {
      selector: '[data-history-focus]',
      pageId: 'education-history',
      datasetKey: 'historyFocus',
      keywords: 'history hrbmp storymap',
      focus: (sectionId) => focusHistorySection(sectionId)
    },
    {
      selector: '[data-interview-focus]',
      pageId: 'education-interviews',
      datasetKey: 'interviewFocus',
      keywords: 'oral interviews video watch',
      focus: (sectionId) => focusInterviewSection(sectionId)
    },
    {
      selector: '[data-classroom-focus]',
      pageId: 'education-classroom',
      datasetKey: 'classroomFocus',
      keywords: 'classroom materials lessons worksheets slides',
      focus: (sectionId) => focusEducationTopic('education-classroom', 'classroom', sectionId)
    },
    {
      selector: '[data-outreach-focus]',
      pageId: 'education-outreach',
      datasetKey: 'outreachFocus',
      keywords: 'outreach activities public community',
      focus: (sectionId) => focusEducationTopic('education-outreach', 'outreach', sectionId)
    }
  ].forEach((config) => {
    document.querySelectorAll(`.site-nav ${config.selector}`).forEach((link) => {
      const sectionId = link.dataset[config.datasetKey] || '';
      addSiteSearchItem(
        navSearchLabel(link),
        () => {
          showTab(config.pageId);
          config.focus(sectionId);
        },
        `${sectionId.replace(/-/g, ' ')} ${config.keywords} ${link.textContent}`
      );
    });
  });

  if (siteSearchForm && siteSearchInput) {
    siteSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runSiteSearch(siteSearchInput.value);
    });

    siteSearchInput.addEventListener('change', () => {
      const selected = siteSearchItems.find((item) => item.label === siteSearchInput.value);
      if (selected) navigateSiteSearchItem(selected);
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showTab(link.dataset.tabLink, true, !link.matches('.nav-dropdown > a, .nav-subitem > a'));
    });
  });

  document.querySelectorAll('[data-curriculum-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-k12-curriculum');
      focusCurriculumSection(link.dataset.curriculumFocus);
    });
  });

  document.querySelectorAll('[data-fish-tale-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-fish-tales');
      focusEducationTopic('education-fish-tales', 'fish-tale', link.dataset.fishTaleFocus);
    });
  });

  document.querySelectorAll('[data-history-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-history');
      focusHistorySection(link.dataset.historyFocus);
    });
  });

  document.querySelectorAll('[data-interview-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-interviews');
      focusInterviewSection(link.dataset.interviewFocus);
    });
  });

  document.querySelectorAll('[data-classroom-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-classroom');
      focusEducationTopic('education-classroom', 'classroom', link.dataset.classroomFocus);
    });
  });

  document.querySelectorAll('[data-outreach-focus]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showTab('education-outreach');
      focusEducationTopic('education-outreach', 'outreach', link.dataset.outreachFocus);
    });
  });

  window.addEventListener('hashchange', () => {
    showTab(window.location.hash.replace('#', ''), false);
  });

  window.addEventListener('hrbmp-tab-change', () => {
    refreshActiveMap();
  });
  window.addEventListener('resize', refreshActiveMap);

  showTab(window.location.hash.replace('#', '') || 'home', false);
}

function bindFishTalesSearch() {
  const input = document.getElementById('fish-tales-search');
  if (!input) return;
  const cards = Array.from(document.querySelectorAll('[data-fish-tale-search]'));
  const clear = document.getElementById('fish-tales-clear');
  const empty = document.getElementById('fish-tales-empty');
  const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const filter = () => {
    const words = normalize(input.value).split(' ').filter(Boolean);
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = !words.every((word) => normalize(card.dataset.fishTaleSearch).includes(word));
      if (!card.hidden) visible += 1;
    });
    clear.hidden = input.value.length === 0;
    empty.hidden = visible > 0;
  };
  input.addEventListener('input', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  filter();
}

function focusCurriculumSection(sectionId) {
  const sections = document.querySelectorAll('#education-k12-curriculum [data-curriculum-section]');
  const target = document.querySelector(`#education-k12-curriculum [data-curriculum-section="${sectionId}"]`);
  if (!target) return;

  sections.forEach((section) => {
    section.open = section === target;
  });

  window.requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function focusHistorySection(sectionId) {
  const cards = document.querySelectorAll('#education-history [data-history-section]');
  const target = document.querySelector(`#education-history [data-history-section="${sectionId}"]`);
  if (!target) return;
  let story = document.getElementById('history-storymap');
  if (story && target.dataset.storymapNode) {
    // A hash change during StoryMaps startup can lose the requested heading.
    // A fresh frame lets the story read the deep link when it initializes.
    const selectedStory = story.cloneNode(false);
    selectedStory.src = `${story.dataset.storymapUrl}#ref-${target.dataset.storymapNode}`;
    story.replaceWith(selectedStory);
    story = selectedStory;
    document.getElementById('history-storymap-title').textContent = target.querySelector('h2').textContent;
  }

  cards.forEach((card) => {
    card.classList.toggle('is-focused', card === target);
  });

  window.requestAnimationFrame(() => {
    (story || target).scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function focusEducationTopic(pageId, topicType, sectionId) {
  const cards = document.querySelectorAll(`#${pageId} [data-${topicType}-section]`);
  const target = document.querySelector(`#${pageId} [data-${topicType}-section="${sectionId}"]`);
  if (!target) return;

  cards.forEach((card) => {
    card.classList.toggle('is-focused', card === target);
  });

  window.requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function focusInterviewSection(sectionId) {
  const cards = document.querySelectorAll('#education-interviews [data-interview-section]');
  const target = document.querySelector(`#education-interviews [data-interview-section="${sectionId}"]`);
  if (!target) return;

  cards.forEach((card) => {
    card.classList.toggle('is-focused', card === target);
  });

  window.requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function organizeFieldSamplingGallery() {
  organizePhotoGallery('field-sampling-gallery', FIELD_SAMPLING_PHOTO_GROUPS, 'fish');
}

function organizeLabSampleProcessingGallery() {
  organizePhotoGallery('lab-sample-processing-gallery', LAB_SAMPLE_PROCESSING_PHOTO_GROUPS, 'sample-processing');
}

function organizePhotoGallery(containerId, photoGroups, defaultGroupKey) {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.organized === 'true') return;

  const cards = Array.from(container.querySelectorAll('.gallery-card'));
  if (!cards.length) return;

  const groups = photoGroups.map((group) => ({
    ...group,
    cards: []
  }));
  const defaultGroup = groups.find((group) => group.key === defaultGroupKey) || groups[0];
  const headingPrefix = containerId.replace(/-gallery$/, '');

  cards.forEach((card) => {
    const title = card.querySelector('.gallery-copy h2')?.textContent || card.querySelector('img')?.alt || '';
    const group = groups.find((candidate) => candidate.patterns.some((pattern) => pattern.test(title))) || defaultGroup;
    group.cards.push(card);
  });

  container.dataset.organized = 'true';
  container.className = 'field-gallery';
  container.replaceChildren();

  groups
    .filter((group) => group.cards.length > 0)
    .forEach((group) => {
      const section = document.createElement('section');
      section.className = 'field-gallery-section';
      section.setAttribute('aria-labelledby', `${headingPrefix}-${group.key}`);

      const header = document.createElement('div');
      header.className = 'gallery-section-header';

      const heading = document.createElement('h2');
      heading.id = `${headingPrefix}-${group.key}`;
      heading.textContent = group.heading;

      const count = document.createElement('span');
      count.textContent = `${group.cards.length} photo${group.cards.length === 1 ? '' : 's'}`;

      const grid = document.createElement('div');
      grid.className = 'field-gallery-grid';
      group.cards.forEach((card) => grid.appendChild(card));

      header.append(heading, count);
      section.append(header, grid);
      container.appendChild(section);
    });
}

function emptyLiveData() {
  return {
    counts: { stations: 0, sampling_events: 0, taxa: 0, observations: 0 },
    stations: [], sampling_events: [], biological_availability: [],
    environmental_availability: [], sampling_image_catalog: [],
    annual_total_abundance: [], taxa_totals: [], environmental_summary: [],
    generated_at_utc: '', using_fallback: false
  };
}

function renderAll() {
  fillCounts();
  populateFilters();
  renderRiverRegionReferences();
  renderBiologicalMap();
  renderDatabaseAvailability('biological');
  updateDataRequestSummary();
  renderEnvironmental();
  renderCatalog();
  renderAccessControl();
}

function matchSiteSearchItem(items, normalizedQuery) {
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  return items.find((item) => item.normalizedLabel === normalizedQuery)
    || items.find((item) => item.normalizedShortLabel === normalizedQuery)
    || items.find((item) => item.searchText.startsWith(normalizedQuery))
    || items.find((item) => item.searchText.includes(normalizedQuery))
    || items.find((item) => tokens.every((token) => item.searchText.includes(token)));
}

function buildIssueReportDraft(values) {
  const read = (key) => String(values[key] || '').trim();
  const subject = read('subject').replace(/[\r\n]+/g, ' ');
  const message = read('message');
  if (!subject || !message) throw new Error('Enter a subject and message to prepare your report.');
  const email = read('email');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Enter a valid email address, or leave the email field blank.');
  const title = `[HRBMP ${read('type') || 'Feedback'}] ${subject}`;
  const body = [
    `Report type: ${read('type') || 'Feedback'}`, `Related page: ${read('page') || 'Not specified'}`,
    `Name: ${read('name') || 'Not provided'}`, `Email: ${email || 'Not provided'}`, '', message
  ].join('\n');
  return {
    href: `mailto:${DEMO_ADMIN_EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`,
    text: `To: ${DEMO_ADMIN_EMAIL}\nSubject: ${title}\n\n${body}\n`
  };
}

function prepareIssueReport() {
  const status = document.getElementById('issue-status');
  const actions = document.getElementById('issue-draft-actions');
  actions.hidden = true;
  try {
    const values = Object.fromEntries(['type', 'page', 'name', 'email', 'subject', 'message']
      .map((key) => [key, document.getElementById(`issue-${key}`).value]));
    const draft = buildIssueReportDraft(values);
    document.getElementById('issue-email-draft').href = draft.href;
    const download = document.getElementById('issue-download-report');
    const previous = download.getAttribute('href');
    if (previous?.startsWith('blob:')) URL.revokeObjectURL(previous);
    download.href = makeDownloadUrl(draft.text, 'text/plain;charset=utf-8');
    actions.hidden = false;
    status.className = 'demo-request-status';
    status.textContent = 'Your draft is ready. Open it in your email app and send it, or download the report and email it to chengxue.li@stonybrook.edu.';
  } catch (error) {
    status.className = 'demo-request-status error';
    status.textContent = error.message;
  }
}

function bindControls() {
  bindPolicyAcknowledgments();
  document.getElementById('issue-prepare-report')?.addEventListener('click', prepareIssueReport);

  [
    'bio-species',
    'bio-life-stage',
    'bio-program',
    'bio-region',
    'bio-river-mile-start', 'bio-river-mile-end',
    'bio-sample',
    'bio-data-type',
    'bio-availability',
    'bio-year-start',
    'bio-year-end',
    'bio-month-start',
    'bio-month-end',
    'bio-day-start',
    'bio-day-end',
    'bio-basemap',
    'layer-records',
    'layer-regional-totals',
    'layer-region-reference',
  ].forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    const eventName = element.tagName === 'INPUT' && element.type === 'search' ? 'input' : 'change';
    element.addEventListener(eventName, () => {
      if (id === 'bio-basemap') applyBasemap('biological', valueOf('bio-basemap'));
      if (!id.startsWith('layer-') && id !== 'bio-basemap') resetDatabaseSelection('biological');
      renderDatabaseAvailability('biological');
      renderBiologicalMap();
      updateDataRequestSummary();
    });
  });

  [
    'env-year-start',
    'env-year-end',
    'env-month-start',
    'env-month-end',
    'env-day-start',
    'env-day-end',
    'env-variable',
    'env-program',
    'env-region',
    'env-river-mile-start', 'env-river-mile-end',
    'env-sample',
    'env-basemap',
    'env-layer-values',
    'env-layer-regional-totals',
    'env-layer-region-reference',
  ].forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener('change', () => {
      if (id === 'env-variable') renderEnvironmentalSourcePanel();
      if (id === 'env-basemap') applyBasemap('environmental', valueOf('env-basemap'));
      if (!id.startsWith('env-layer-') && id !== 'env-basemap') resetDatabaseSelection('environmental');
      renderDatabaseAvailability('environmental');
      renderEnvironmentalMap();
    });
  });

  [
    'catalog-species', 'catalog-life-stage',
    'catalog-type', 'catalog-program', 'catalog-region', 'catalog-sample',
    'catalog-river-mile-start', 'catalog-river-mile-end',
    'catalog-availability', 'catalog-year-start', 'catalog-year-end',
    'catalog-basemap', 'catalog-layer-images', 'catalog-layer-regional-totals',
    'catalog-layer-region-reference'
  ].forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener('change', () => {
      if (id === 'catalog-species') {
        state.selectedCatalogSpecies = element.value === 'all' ? null : element.value;
        state.selectedCatalogLifeStage = null;
      }
      if (id === 'catalog-type') {
        state.selectedCatalogLifeStage = null;
      }
      if (id === 'catalog-basemap') applyBasemap('catalog', valueOf(id));
      if (!id.startsWith('catalog-layer-') && id !== 'catalog-basemap') resetDatabaseSelection('catalog');
      renderCatalog();
    });
  });

  [
    'demo-program',
    'demo-species',
    'demo-year-start',
    'demo-year-end',
    'demo-region',
    'demo-sample',
    'demo-type-counts',
    'demo-type-images',
    'demo-type-documents',
    'demo-type-environmental',
    'demo-type-other'
  ].forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener('change', () => {
      state.archivePage = 0;
      state.archiveSelectedIds = null;
      renderDemoResults();
    });
  });

  const demoKeyInput = document.getElementById('demo-supabase-key');
  if (demoKeyInput) {
    demoKeyInput.value = demoSupabaseKey() ? 'saved in this browser' : '';
  }

  const demoSaveKey = document.getElementById('demo-save-key');
  if (demoSaveKey) {
    demoSaveKey.addEventListener('click', () => {
      const rawKey = document.getElementById('demo-supabase-key')?.value || '';
      if (!rawKey || rawKey === 'saved in this browser') {
        setDemoStatus('Paste the Supabase publishable key before saving.', 'warning');
        return;
      }
      saveDemoSupabaseKey(rawKey);
      const keyInput = document.getElementById('demo-supabase-key');
      if (keyInput) keyInput.value = 'saved in this browser';
      refreshDemoArchive();
    });
  }

  const demoRefresh = document.getElementById('demo-refresh-results');
  if (demoRefresh) {
    demoRefresh.addEventListener('click', () => refreshDemoArchive());
  }

  const demoClearFilters = document.getElementById('demo-clear-filters');
  if (demoClearFilters) {
    demoClearFilters.addEventListener('click', () => {
      [
        'demo-program',
        'demo-species',
        'demo-year-start',
        'demo-year-end',
        'demo-region',
        'demo-sample'
      ].forEach((id) => {
        const element = document.getElementById(id);
        if (element) element.value = 'all';
      });
      ['demo-type-counts', 'demo-type-images', 'demo-type-documents', 'demo-type-environmental', 'demo-type-other'].forEach((id) => {
        const element = document.getElementById(id);
        if (element) element.checked = true;
      });
      state.archivePage = 0;
      state.archiveSelectedIds = null;
      renderDemoResults();
    });
  }

  const demoSubmit = document.getElementById('demo-data-request-submit');
  if (demoSubmit) {
    demoSubmit.addEventListener('click', () => submitDemoDataRequest());
  }

  document.getElementById('archive-select-all')?.addEventListener('change', (event) => {
    state.archiveSelectedIds = event.target.checked ? null : new Set();
    renderDemoResults();
  });
  document.getElementById('archive-page-previous')?.addEventListener('click', () => {
    state.archivePage = Math.max(0, state.archivePage - 1);
    renderDemoResults();
  });
  document.getElementById('archive-page-next')?.addEventListener('click', () => {
    state.archivePage += 1;
    renderDemoResults();
  });
  document.getElementById('data-request-submit')?.addEventListener('click', () => submitMainDataRequest('biological'));
  document.getElementById('env-data-request-submit')?.addEventListener('click', () => submitMainDataRequest('environmental'));

  ['biological', 'environmental', 'catalog'].forEach((scope) => {
    const prefix = databasePrefix(scope);
    document.getElementById(`${prefix}-data-categories`)?.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      const id = tabs[next].id;
      tabs[next].click();
      document.getElementById(id)?.focus();
    });
    let searchTimer;
    document.getElementById(`${prefix}-result-search`)?.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        resetDatabaseSelection(scope);
        renderDatabaseAvailability(scope);
        if (scope === 'biological') renderBiologicalMap();
        else if (scope === 'environmental') renderEnvironmentalMap();
        else renderImageCatalogMap();
      }, 200);
    });
    document.getElementById(`${prefix}-page-size`)?.addEventListener('change', () => {
      state.databasePages[scope] = 0;
      renderDatabaseAvailability(scope);
    });
    document.getElementById(`${prefix}-page-jump-form`)?.addEventListener('submit', (event) => {
      event.preventDefault();
      state.databasePages[scope] = Number(document.getElementById(`${prefix}-page-jump`).value) - 1;
      renderDatabaseAvailability(scope);
    });
    document.getElementById(`${prefix}-select-page`)?.addEventListener('click', () => {
      state.databaseSelections[scope] = new Set(databasePageItems(scope).filter((row) => row.available).map((row) => row.catalog_id));
      renderDatabaseAvailability(scope);
    });
    document.getElementById(`${prefix}-clear-selection`)?.addEventListener('click', () => {
      state.databaseSelections[scope] = new Set();
      renderDatabaseAvailability(scope);
    });
    document.getElementById(`${prefix}-select-all`)?.addEventListener('click', () => {
      state.databaseSelections[scope] = null;
      renderDatabaseAvailability(scope);
    });
    ['previous', 'next'].forEach((direction) => {
      document.getElementById(`${prefix}-page-${direction}`)?.addEventListener('click', () => {
        state.databasePages[scope] += direction === 'next' ? 1 : -1;
        renderDatabaseAvailability(scope);
      });
    });
  });
  document.querySelectorAll('[data-refresh-archive]').forEach((button) => button.addEventListener('click', () => refreshDemoArchive()));
  document.querySelectorAll('[data-clear-database]').forEach((button) => button.addEventListener('click', () => {
    const scope = button.dataset.clearDatabase;
    const pageId = scope === 'catalog' ? 'sampling-image-catalog' : `${scope}-database`;
    document.querySelectorAll(`#${pageId} .control-row select`).forEach((select) => { select.value = 'all'; });
    const search = document.getElementById(`${databasePrefix(scope)}-result-search`);
    if (search) search.value = '';
    resetDatabaseSelection(scope);
    renderDatabaseAvailability(scope);
    if (scope === 'biological') renderBiologicalMap();
    else if (scope === 'environmental') renderEnvironmentalMap();
    else renderImageCatalogMap();
  }));
  document.querySelectorAll('[data-request-selection]').forEach((button) => button.addEventListener('click', () => {
    if (!button.disabled) {
      const scope = button.dataset.requestSelection;
      if (scope === 'catalog') transferCatalogImageSelection();
      window.location.hash = `${scope === 'catalog' ? 'biological' : scope}-data-request`;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }));

  bindAdminLoginControls();

  window.addEventListener('hrbmp-tab-change', (event) => {
    if (archivePageNeedsData(event.detail?.tabId) && !state.demoApiLoaded && !state.archiveLoading) {
      refreshDemoArchive();
    }
    if (event.detail?.tabId === 'user-login') {
      refreshAdminSession();
    }
  });
}

function bindPolicyAcknowledgments() {
  [
    ['data-request-policy-acknowledgment', 'data-request-submit'],
    ['env-data-request-policy-acknowledgment', 'env-data-request-submit'],
    ['demo-data-request-policy-acknowledgment', 'demo-data-request-submit']
  ].forEach(([checkboxId, buttonId]) => {
    const checkbox = document.getElementById(checkboxId);
    const button = document.getElementById(buttonId);
    if (!checkbox || !button) return;

    const updateButtonState = () => {
      const scope = buttonId === 'demo-data-request-submit' ? 'archive' : buttonId === 'data-request-submit' ? 'biological' : 'environmental';
      const hasItems = scope === 'archive' ? selectedArchiveRows().length > 0 : mainRequestItems(scope).length > 0;
      button.disabled = !checkbox.checked || !state.demoApiLoaded || state.archiveLoading || !hasItems || state.archiveSubmitting.has(scope);
      button.setAttribute('aria-disabled', String(button.disabled));
    };

    checkbox.addEventListener('change', updateButtonState);
    window.addEventListener('hrbmp-archive-state', updateButtonState);
    updateButtonState();
  });
}

function fillCounts() {
  const counts = state.demoApiLoaded ? state.data.counts : state.savedSnapshot?.counts;
  for (const [id, key] of [['stations', 'stations'], ['events', 'sampling_events'], ['taxa', 'taxa'], ['observations', 'observations']]) {
    setText(`count-${id}`, counts ? formatNumber(counts[key]) : '—');
  }
  const checkedAt = state.data.generated_at_utc || state.savedSnapshot?.fetchedAt;
  setText('snapshot-date', checkedAt ? `Last checked ${formatTimestamp(checkedAt)}` : 'Loading archive totals…');
  const snapshotStatus = document.getElementById('snapshot-status');
  if (snapshotStatus) {
    snapshotStatus.textContent = state.archiveLoading ? 'Updating totals…'
      : state.archiveError ? 'Update unavailable. Showing the last saved totals.' : '';
    snapshotStatus.hidden = !snapshotStatus.textContent;
  }
  updateRefreshControls();
}

function updateRefreshControls() {
  document.querySelectorAll('[data-refresh-archive]').forEach((button) => {
    button.disabled = state.archiveLoading;
    button.setAttribute('aria-busy', String(state.archiveLoading));
  });
}

function populateFilters() {
  const bioYears = uniqueSorted(state.biologicalRows.map((row) => row.year), true);
  const bioMonths = uniqueSorted(state.biologicalRows.map((row) => row.month), true);
  const bioDays = uniqueSorted(state.biologicalRows.map((row) => row.day), true);
  const bioSpecies = biologicalSpeciesOptions(state.biologicalRows);
  const bioLifeStages = window.HRBMPArchive
    ? sortLifeStages(uniqueSorted(state.biologicalRows.flatMap((row) => row.available_life_stages || [])))
    : sortLifeStages(CATALOG_LIFE_STAGE_DISTRIBUTION.map((stage) => stage.life_stage));
  const envYears = uniqueSorted(state.environmentalRows.map((row) => row.year), true);
  const envMonths = uniqueSorted(state.environmentalRows.map((row) => row.month), true);
  const envDays = uniqueSorted(state.environmentalRows.map((row) => row.day), true);
  const envSource = state.selectedEnvSource || 'hrbmp';
  const envVariableOptions = variablesForSource(envSource).map((key) => ({
    value: key,
    label: environmentalVariableLabel(key)
  }));
  const catalogRows = state.data.sampling_image_catalog || [];
  const catalogSpecies = sortHighlightSpecies(uniqueSorted(catalogRows.map((row) => window.HRBMPArchive ? row.common_name : row.species_common)));
  const catalogTypes = uniqueSorted(catalogRows.map((row) => window.HRBMPArchive ? row.asset_kind : row.image_type));

  populateSelect('bio-species', bioSpecies, 'All Species');
  populateSelect('bio-life-stage', bioLifeStages, 'All Life Stages');
  populateSelect('bio-program', window.HRBMPArchive ? uniqueSorted(state.biologicalRows.map((row) => row.monitoring_program)) : BIOLOGICAL_MONITORING_PROGRAMS, 'All Surveys');
  populateSelect('bio-year-start', bioYears, 'Any Year');
  populateSelect('bio-year-end', bioYears, 'Any Year');
  populateSelect('bio-month-start', bioMonths.map(monthOption), 'Any Month');
  populateSelect('bio-month-end', bioMonths.map(monthOption), 'Any Month');
  populateSelect('bio-day-start', bioDays, 'Any Day');
  populateSelect('bio-day-end', bioDays, 'Any Day');
  populateSelect('env-year-start', envYears, 'Any Year');
  populateSelect('env-year-end', envYears, 'Any Year');
  populateSelect('env-month-start', envMonths.map(monthOption), 'Any Month');
  populateSelect('env-month-end', envMonths.map(monthOption), 'Any Month');
  populateSelect('env-day-start', envDays, 'Any Day');
  populateSelect('env-day-end', envDays, 'Any Day');
  populateSelect('env-variable', envVariableOptions, 'All Variables');
  ['bio', 'env'].forEach((prefix) => {
    const rows = state.demoRows.filter((row) => (row.asset_kind === 'environmental_data') === (prefix === 'env'));
    populateSelect(`${prefix}-region`, regionFilterOptions(rows), 'All Regions');
    populateSelect(`${prefix}-river-mile-start`, riverDistanceOptions(rows), 'Any Distance');
    populateSelect(`${prefix}-river-mile-end`, riverDistanceOptions(rows), 'Any Distance');
    populateSelect(`${prefix}-sample`, uniqueSorted(rows.map((row) => row.sample_id).filter(Boolean)), 'All Samples');
    populateSelect(`${prefix}-program`, uniqueSorted(rows.map((row) => row.monitoring_program)), 'All Surveys');
  });
  populateSelect('bio-data-type', uniqueSorted(state.demoRows.filter((row) => row.asset_kind !== 'environmental_data').map((row) => row.asset_kind)).map((value) => ({ value, label: window.HRBMPArchive.DATA_TYPES[value] || value })), 'All Data Types');
  populateSelect('catalog-species', catalogSpecies, 'All Species');
  populateSelect('catalog-life-stage', sortLifeStages(catalogRows.flatMap((row) => row.available_life_stages || [])), 'All Life Stages');
  populateSelect('catalog-type', window.HRBMPArchive ? catalogTypes.map((value) => ({ value, label: window.HRBMPArchive.DATA_TYPES[value] || value })) : catalogTypes, 'All Image Types');
  populateSelect('catalog-program', uniqueSorted(catalogRows.map((row) => row.monitoring_program)), 'All Surveys');
  populateSelect('catalog-region', regionFilterOptions(catalogRows), 'All Regions');
  populateSelect('catalog-river-mile-start', riverDistanceOptions(catalogRows), 'Any Distance');
  populateSelect('catalog-river-mile-end', riverDistanceOptions(catalogRows), 'Any Distance');
  populateSelect('catalog-sample', uniqueSorted(catalogRows.map((row) => row.sample_id).filter(Boolean)), 'All Samples');
  const catalogYears = uniqueSorted(catalogRows.map((row) => row.year).filter(Boolean), true);
  populateSelect('catalog-year-start', catalogYears, 'Any Year');
  populateSelect('catalog-year-end', catalogYears, 'Any Year');

}

function regionFilterOptions(rows) {
  const options = new Map();
  for (const row of rows) {
    const value = row.river_region_name;
    if (!value) continue;
    const region = HRBMP_REGIONS.find((candidate) => candidate.code === canonicalRegionCode(row));
    options.set(value, { value, label: region ? `Region ${region.number}: ${region.name} (${region.code})` : value,
      rank: region?.number ?? Number.MAX_SAFE_INTEGER });
  }
  return [...options.values()].sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label));
}

function riverDistanceLabel(miles) {
  const display = (number) => number.toLocaleString(undefined, { maximumFractionDigits: 3 });
  return `${display(miles)} mi / ${display(miles * 1.609344)} km`;
}

function riverDistanceOptions(rows) {
  return [...new Set(rows.map((row) => row.river_mile).filter(Number.isFinite))].sort((a, b) => a - b)
    .map((miles) => ({ value: String(miles), label: riverDistanceLabel(miles) }));
}

function riverDistanceSummary(prefix) {
  return ['start', 'end'].map((end) => {
    const value = valueOf(`${prefix}-river-mile-${end}`);
    return value === 'all' ? 'Any distance' : riverDistanceLabel(Number(value));
  }).join(' to ');
}

function populateSelect(id, options, allLabel) {
  const select = document.getElementById(id);
  if (!select) return;

  const currentValue = select.value;
  select.replaceChildren();
  select.appendChild(new Option(allLabel, 'all'));

  options.forEach((option) => {
    if (typeof option === 'object') {
      select.appendChild(new Option(option.label, option.value));
    } else {
      select.appendChild(new Option(String(option), String(option)));
    }
  });

  if (Array.from(select.options).some((option) => option.value === currentValue)) {
    select.value = currentValue;
  }
}

function biologicalSpeciesOptions(rows) {
  const names = [];
  const seen = new Set();

  function addName(name) {
    const label = String(name || '').trim();
    const key = label.toLowerCase();
    if (!label || seen.has(key) || label === 'Unspecified') return;
    seen.add(key);
    names.push(label);
  }

  if (!window.HRBMPArchive) {
    KEY_SPECIES_NAMES.forEach(addName);
    ALL_SPECIES_NAMES.forEach(addName);
  }
  uniqueSorted(rows.map((row) => row.common_name || row.scientific_name)).forEach(addName);
  return names;
}

function renderBiologicalMap() {
  const rows = window.HRBMPArchive.buildMapRows(databaseMatchingItems('biological')).biological;
  const mappedRows = rows.filter(hasCoordinates);

  renderMapStats('bio-map-stats', [
    ['Biological Records', sumRecordCounts(rows, 'biological')],
    ['Species', valueOf('bio-species') === 'all' ? 'All Species' : valueOf('bio-species')],
    ['Life Stage', valueOf('bio-life-stage') === 'all' ? 'All Stages' : valueOf('bio-life-stage')],
    ['Survey', valueOf('bio-program') === 'all' ? 'All Surveys' : valueOf('bio-program')]
  ]);
  updateDataRequestSummary(rows);

  if (!isActiveTab('biological-database')) return;

  const map = ensureLeafletMap('bio-map', 'biological');
  if (!map) return;

  clearMapLayers('biological');

  if (checked('layer-region-reference')) {
    addRegionReferenceLayer(map, 'biological', rows);
  }

  if (checked('layer-records')) {
    addBiologicalRecordDotLayer(map, mappedRows);
  }

  if (checked('layer-regional-totals')) {
    addRegionTotalCircleLayer(map, 'biological', rows);
  }

  setText('bio-selected', rows.length ? 'Use the map to inspect biological record availability by HRBMP region.' : 'No records match the selected filters.');
  updateLegend('biological', legendHtml('Biological Map', [
    checked('layer-records') && { color: '#1e8f84', label: 'Biological Records' },
    checked('layer-regional-totals') && { color: '#1b8d86', label: 'Regional Record Totals' },
    checked('layer-region-reference') && { color: '#172e3a', label: 'Region Reference Lines' },
  ].filter(Boolean)));
  fitRows(map, mappedRows);
}

function currentBiologicalFilterSummary(rows = null) {
  const filteredRows = mainRequestItems('biological');

  const lines = [
    `Species: ${valueOf('bio-species') === 'all' ? 'All Species' : valueOf('bio-species')}`,
    `Life Stage: ${valueOf('bio-life-stage') === 'all' ? 'All Stages' : valueOf('bio-life-stage')}`,
    `Survey: ${valueOf('bio-program') === 'all' ? 'All Surveys' : valueOf('bio-program')}`,
    `Year Range: ${valueOf('bio-year-start') === 'all' ? 'Any Year' : valueOf('bio-year-start')} to ${valueOf('bio-year-end') === 'all' ? 'Any Year' : valueOf('bio-year-end')}`,
    `Month Range: ${valueOf('bio-month-start') === 'all' ? 'Any Month' : valueOf('bio-month-start')} to ${valueOf('bio-month-end') === 'all' ? 'Any Month' : valueOf('bio-month-end')}`,
    `Day Range: ${valueOf('bio-day-start') === 'all' ? 'Any Day' : valueOf('bio-day-start')} to ${valueOf('bio-day-end') === 'all' ? 'Any Day' : valueOf('bio-day-end')}`,
    `Region: ${valueOf('bio-region') === 'all' ? 'All Regions' : valueOf('bio-region')}`,
    `River distance: ${riverDistanceSummary('bio')}`,
    `Sample: ${valueOf('bio-sample') === 'all' ? 'All Samples' : valueOf('bio-sample')}`,
    `Data Type: ${window.HRBMPArchive.DATA_TYPES[valueOf('bio-data-type')] || 'All Data Types'}`,
    `Selected Available Items: ${formatNumber(filteredRows.length)}`
  ];

  return lines.join('\n');
}

function updateDataRequestSummary(rows = null) {
  const summary = document.getElementById('data-request-summary');
  if (!summary || !state.ready) return;
  summary.value = currentBiologicalFilterSummary(rows);
  window.dispatchEvent(new Event('hrbmp-archive-state'));
}

function renderDemo() {
  populateDemoFilters();
  renderDemoResults();
}

function demoSupabaseKey() {
  for (const configured of [window.HRBMP_CONFIG?.publishableKey, window.HRBMP_SUPABASE_PUBLISHABLE_KEY]) {
    if (configured && window.HRBMPArchive.isPublishableKey(String(configured).trim())) return String(configured).trim();
  }
  try {
    const saved = window.localStorage.getItem(DEMO_SUPABASE_KEY_STORAGE) || '';
    return window.HRBMPArchive.isPublishableKey(saved) ? saved : '';
  } catch (error) {
    return '';
  }
}

function saveDemoSupabaseKey(key) {
  const cleanKey = String(key || '').trim();
  if (!cleanKey || cleanKey === 'saved in this browser') return;
  if (!window.HRBMPArchive.isPublishableKey(cleanKey)) {
    setLoginStatus('Use a publishable key. Secret/service-role keys cannot be used in this browser.', 'error');
    return;
  }
  try {
    window.localStorage.setItem(DEMO_SUPABASE_KEY_STORAGE, cleanKey);
  } catch (error) {
    setDemoStatus('Browser storage is unavailable. The key can still be used for this page session.', 'warning');
    window.HRBMP_SUPABASE_PUBLISHABLE_KEY = cleanKey;
  }
  return true;
}

function createHrbmpSupabaseClient() {
  const key = demoSupabaseKey();
  if (!key) return null;
  if (!window.supabase || typeof window.supabase.createClient !== 'function') return null;
  if (state.adminClient && state.adminClientKey === key) return state.adminClient;

  state.adminAuthSubscription?.unsubscribe();
  clearAdminReview();
  state.adminClient = window.supabase.createClient(DEMO_SUPABASE_URL, key);
  state.adminClientKey = key;
  const client = state.adminClient;
  const listener = client.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') return;
    clearAdminReview();
    state.adminSessionEmail = session?.user?.email || '';
    if (!session) {
      setLoginStatus('Signed out. Sign in to review requests.', 'warning');
      return;
    }
    // Auth callbacks must finish before calling Supabase session methods again.
    setTimeout(() => {
      if (state.adminClient === client) refreshAdminSession();
    }, 0);
  });
  state.adminAuthSubscription = listener.data.subscription;
  return state.adminClient;
}

function bindAdminLoginControls() {
  const keyInput = document.getElementById('login-supabase-key');
  if (keyInput) keyInput.value = demoSupabaseKey() ? 'saved in this browser' : '';

  const loginButton = document.getElementById('login-submit');
  if (loginButton) {
    loginButton.addEventListener('click', () => signInAdminUser());
  }

  const signOutButton = document.getElementById('login-signout');
  if (signOutButton) {
    signOutButton.addEventListener('click', () => signOutAdminUser());
  }

  const refreshButton = document.getElementById('admin-refresh-requests');
  if (refreshButton) {
    refreshButton.addEventListener('click', () => loadAdminRequests());
  }

  document.querySelectorAll('[data-admin-request-view]').forEach((button) => {
    button.addEventListener('click', () => {
      state.adminRequestView = button.dataset.adminRequestView || 'submitted';
      renderAdminRequestRows(state.adminRequests);
    });
  });

  refreshAdminSession();
}

async function refreshAdminSession() {
  const keyInput = document.getElementById('login-supabase-key');
  if (keyInput && demoSupabaseKey()) keyInput.value = 'saved in this browser';
  await loadAdminRequests();
}

async function signInAdminUser() {
  const rawKey = document.getElementById('login-supabase-key')?.value || '';
  if (rawKey && rawKey !== 'saved in this browser') {
    if (!saveDemoSupabaseKey(rawKey)) return;
    refreshDemoArchive();
    const demoKeyInput = document.getElementById('demo-supabase-key');
    if (demoKeyInput) demoKeyInput.value = 'saved in this browser';
  }

  const client = createHrbmpSupabaseClient();
  if (!client) {
    setLoginStatus('Paste and save the Supabase publishable key before signing in.', 'warning');
    return;
  }

  const email = document.getElementById('login-username')?.value.trim() || '';
  const password = document.getElementById('login-password')?.value || '';
  if (!email || !password) {
    setLoginStatus('Enter your Supabase Auth email and password.', 'warning');
    return;
  }

  setLoginStatus('Signing in...', 'warning');
  clearAdminReview();
  try {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    state.adminSessionEmail = data.user?.email || email;
    const passwordInput = document.getElementById('login-password');
    if (passwordInput) passwordInput.value = '';
    setLoginStatus(`Signed in as ${state.adminSessionEmail}. Loading request queue...`, 'success');
    await loadAdminRequests();
  } catch (error) {
    console.error(error);
    setLoginStatus(`Login failed: ${error.message}`, 'error');
  }
}

async function signOutAdminUser() {
  const client = createHrbmpSupabaseClient();
  clearAdminReview();
  state.adminSessionEmail = '';
  setLoginStatus('Signed out. Sign in to review requests.', 'warning');
  if (!client) return;

  try {
    const { error } = await client.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error(error);
    setLoginStatus(`Could not finish signing out: ${error.message}. Please try again.`, 'error');
  }
}

function clearAdminReview() {
  state.adminLoadVersion += 1;
  state.adminAuthorized = false;
  const panel = document.getElementById('admin-request-panel');
  if (panel) panel.hidden = true;
  state.adminRequests = [];
  state.adminReviewedRequestIds.clear();
  resetAdminRequestReport();
  renderAdminRequestRows([]);
  return state.adminLoadVersion;
}

async function loadAdminRequests() {
  const client = createHrbmpSupabaseClient();
  const version = clearAdminReview();
  if (!client) {
    setLoginStatus('Login service is unavailable. Try refreshing the page.', 'warning');
    return;
  }

  setLoginStatus('Checking request-review access...', 'warning');
  try {
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (version !== state.adminLoadVersion) return;
    if (sessionError) throw sessionError;
    state.adminSessionEmail = sessionData.session?.user?.email || '';
    if (!sessionData.session) {
      setLoginStatus('Sign in with your Supabase admin account to load requests.', 'warning');
      return;
    }

    const { data: authorized, error: authorizationError } = await client.rpc('is_hrbmp_request_admin');
    if (version !== state.adminLoadVersion) return;
    if (authorizationError) throw authorizationError;
    if (authorized !== true) {
      setLoginStatus('This account does not have request-review access.', 'warning');
      return;
    }

    const { data, error } = await client
      .from('hrbmp_data_requests')
      .select(ADMIN_REQUEST_SELECT)
      .order('created_at', { ascending: false })
      .limit(100);
    if (version !== state.adminLoadVersion) return;
    if (error) throw error;

    state.adminAuthorized = true;
    state.adminRequests = data || [];
    renderAdminRequestRows(state.adminRequests);
    const panel = document.getElementById('admin-request-panel');
    if (panel) panel.hidden = false;
    setLoginStatus(`Loaded ${formatNumber(state.adminRequests.length)} request(s).`, 'success');
  } catch (error) {
    if (version !== state.adminLoadVersion) return;
    console.error(error);
    clearAdminReview();
    setLoginStatus(`Could not load requests: ${error.message}`, 'error');
  }
}

function renderAdminRequestRows(rows) {
  const body = document.getElementById('admin-request-rows');
  if (!body) return;
  body.replaceChildren();

  const allRows = Array.isArray(rows) ? rows : [];
  updateAdminRequestTabs(allRows);
  const visibleRows = allRows.filter((row) => adminRequestViewForStatus(row.request_status) === state.adminRequestView);

  if (!visibleRows.length) {
    const tr = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 6;
    cell.textContent = state.adminSessionEmail
      ? `No ${adminRequestViewLabel(state.adminRequestView).toLowerCase()} are visible for this login.`
      : 'Sign in to load submitted requests.';
    tr.appendChild(cell);
    body.appendChild(tr);
    return;
  }

  visibleRows.forEach((row) => {
    const tr = document.createElement('tr');
    appendCell(tr, formatTimestamp(row.created_at));
    appendCell(tr, formatAccessLevel(row.request_status));
    appendCell(tr, `${row.requester_name || 'Name pending'}\n${row.requester_email || ''}`);
    appendCell(tr, row.request_notes || row.intended_use || 'No notes');
    appendCell(tr, adminRequestDeliveryStatus(row));

    const actions = document.createElement('td');
    actions.className = 'admin-request-actions';
    [
      adminReviewReportButton(row),
      adminStatusButton(row, 'reviewing', 'Reviewing'),
      adminStatusButton(row, 'approved', 'Approve & Email'),
      adminStatusButton(row, 'declined', 'Decline'),
      adminEmailButton(row),
      adminDeleteButton(row)
    ].filter(Boolean).forEach((button) => actions.appendChild(button));
    tr.appendChild(actions);
    body.appendChild(tr);
  });
}

function updateAdminRequestTabs(rows) {
  const counts = {
    submitted: 0,
    in_progress: 0,
    approved: 0,
    declined: 0
  };

  rows.forEach((row) => {
    const view = adminRequestViewForStatus(row.request_status);
    if (Object.prototype.hasOwnProperty.call(counts, view)) counts[view] += 1;
  });

  document.querySelectorAll('[data-admin-request-view]').forEach((button) => {
    const view = button.dataset.adminRequestView || 'submitted';
    button.classList.toggle('active', view === state.adminRequestView);
    const count = button.querySelector('span');
    if (count) count.textContent = formatNumber(counts[view] || 0);
  });

  const summary = document.getElementById('admin-request-view-summary');
  if (summary) summary.textContent = adminRequestViewDescription(state.adminRequestView);
}

function adminRequestViewForStatus(status) {
  switch (status) {
    case 'submitted':
      return 'submitted';
    case 'reviewing':
    case 'packaging':
      return 'in_progress';
    case 'approved':
    case 'delivered':
      return 'approved';
    case 'declined':
      return 'declined';
    default:
      return 'in_progress';
  }
}

function adminRequestViewLabel(view) {
  switch (view) {
    case 'submitted':
      return 'new requests';
    case 'in_progress':
      return 'in-review requests';
    case 'approved':
      return 'approved and sent requests';
    case 'declined':
      return 'declined requests';
    default:
      return 'requests';
  }
}

function adminRequestViewDescription(view) {
  switch (view) {
    case 'submitted':
      return 'New Requests shows rows waiting for admin review.';
    case 'in_progress':
      return 'In Review shows requests being checked or packaged.';
    case 'approved':
      return 'Approved & Sent keeps approved and delivered request history.';
    case 'declined':
      return 'Declined keeps requests that were not approved for release.';
    default:
      return 'Choose a request status tab to review the queue.';
  }
}

function adminStatusButton(row, status, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = status === 'approved' ? 'primary-button compact-button' : 'secondary-button compact-button';
  button.textContent = label;
  const needsReportReview = ['approved', 'declined'].includes(status)
    && !state.adminReviewedRequestIds.has(row.request_id)
    && !adminRequestActionsLocked(row);
  button.disabled = adminRequestActionsLocked(row) || row.request_status === status || needsReportReview;
  if (needsReportReview) {
    button.title = 'Open and review the request report first.';
  } else if (state.adminDeletionInFlight.has(row.request_id)) {
    button.title = 'This request is being deleted.';
  } else if (button.disabled && adminRequestActionsLocked(row)) {
    button.title = 'This request has already been completed.';
  }
  button.addEventListener('click', () => updateAdminRequestStatus(row.request_id, status));
  return button;
}

function adminReviewReportButton(row) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary-button compact-button';
  button.textContent = state.adminReviewedRequestIds.has(row.request_id) ? 'Report Reviewed' : 'Review Report';
  button.disabled = state.adminDeletionInFlight.has(row.request_id);
  button.addEventListener('click', () => showAdminRequestReport(row.request_id));
  return button;
}

function adminEmailButton(row) {
  if (row.request_status !== 'approved') return null;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'primary-button compact-button';
  const isSending = state.adminDeliveryInFlight.has(row.request_id);
  button.textContent = isSending ? 'Sending...' : adminRequestDeliveryError(row) ? 'Retry Email' : 'Send Email';
  button.disabled = isSending || state.adminDeletionInFlight.has(row.request_id);
  button.addEventListener('click', () => deliverApprovedAdminRequest(row.request_id));
  return button;
}

function adminDeleteButton(row) {
  const button = document.createElement('button');
  const deleting = state.adminDeletionInFlight.has(row.request_id);
  button.type = 'button';
  button.className = 'secondary-button compact-button delete-request-button';
  button.textContent = deleting ? 'Deleting...' : 'Delete';
  button.disabled = !state.adminAuthorized || deleting
    || state.adminDeliveryInFlight.has(row.request_id) || row.request_status === 'packaging';
  button.setAttribute('aria-label', `Delete request from ${row.requester_name || row.requester_email || 'this requester'}`);
  if (row.request_status === 'packaging' || state.adminDeliveryInFlight.has(row.request_id)) {
    button.title = 'Wait for email delivery to finish before deleting this request.';
  }
  button.addEventListener('click', () => deleteAdminRequest(row.request_id));
  return button;
}

function adminRequestActionsLocked(row) {
  return state.adminDeletionInFlight.has(row.request_id)
    || ['approved', 'delivered', 'declined', 'packaging'].includes(row.request_status);
}

function adminRequestDeliveryStatus(row) {
  if (state.adminDeliveryInFlight.has(row.request_id)) {
    return 'Sending email...\nWaiting for Supabase Edge Function response.';
  }

  const payload = adminRequestPayload(row);
  const delivery = payload.delivery;
  const deliveryError = payload.delivery_error;

  if (row.request_status === 'delivered' && delivery) {
    const deliveredAt = delivery.delivered_at ? formatTimestamp(delivery.delivered_at) : 'time pending';
    const links = formatNumber(delivery.asset_link_count || 0);
    const counts = formatNumber(delivery.count_row_count || 0);
    return `Email sent\n${deliveredAt}\n${links} file link(s), ${counts} count row(s)`;
  }

  if (deliveryError) {
    return `Email failed\n${deliveryError.error || 'Check Edge Function logs.'}`;
  }

  if (row.request_status === 'approved') return 'Approved; email not delivered yet.';
  if (row.request_status === 'packaging') return 'Preparing email and download links...';
  if (row.request_status === 'declined') return 'No email delivery.';
  return 'Pending approval.';
}

function adminRequestDeliveryError(row) {
  return Boolean(adminRequestPayload(row).delivery_error);
}

function adminRequestPayload(row) {
  if (!row?.request_payload) return {};
  if (typeof row.request_payload === 'object') return row.request_payload;
  try {
    return JSON.parse(row.request_payload);
  } catch {
    return {};
  }
}

function showAdminRequestReport(requestId) {
  const row = state.adminRequests.find((request) => request.request_id === requestId);
  const report = document.getElementById('admin-request-report');
  if (!row || !report) return;

  state.adminReviewedRequestIds.add(requestId);
  renderAdminRequestRows(state.adminRequests);

  const payload = adminRequestPayload(row);
  const form = payload.request_form || {};
  const filterRows = [
    ['Survey', row.selected_program || 'All Surveys'],
    ['Species', row.selected_species || 'All Species'],
    ['HRBMP Region', row.selected_region || 'All Regions'],
    ['Sample', row.selected_sample_id || 'All Samples'],
    ['Year Range', row.year_start || row.year_end ? `${row.year_start || 'Any Start'} to ${row.year_end || 'Any End'}` : 'All Years'],
    ['Data Types', Array.isArray(row.requested_data_types) && row.requested_data_types.length ? row.requested_data_types.map(formatAccessLevel).join(', ') : 'All Data Types'],
    ['Matching Request Items', formatNumber(row.matching_row_count || 0)],
    ['Public Request Items', formatNumber(row.public_row_count || 0)]
  ];
  const requesterRows = [
    ['Name', row.requester_name || 'Name pending'],
    ['Title', form.requester_title || 'Not provided'],
    ['Email', row.requester_email || 'Email pending'],
    ['Phone', form.requester_phone || 'Not provided'],
    ['Affiliation', row.requester_affiliation || 'Not provided'],
    ['Intended Use', row.intended_use || 'Not provided']
  ];
  const narrativeRows = [
    ['Project Abstract', form.project_abstract || 'Not provided'],
    ['Specific Data Requested', form.specific_data_requested || row.request_notes || 'Not provided'],
    ['Data Use Plan', form.data_use_plan || 'Not provided'],
    ['Other Project Members With Data Access', form.collaborators_with_data_access || 'Not provided']
  ];

  report.hidden = false;
  report.innerHTML = `
    <div class="admin-request-report-header">
      <div>
        <h3>Request Review Report</h3>
        <p>${escapeHtml(row.request_id)} | ${escapeHtml(formatTimestamp(row.created_at))}</p>
      </div>
      <span>${escapeHtml(formatAccessLevel(row.request_status))}</span>
    </div>
    <div class="admin-request-report-grid">
      <section>
        <h4>Requester</h4>
        ${adminReportDefinitionList(requesterRows)}
      </section>
      <section>
        <h4>Selected Filters</h4>
        ${adminReportDefinitionList(filterRows)}
      </section>
    </div>
    <section class="admin-request-report-section">
      <h4>Requester Narrative</h4>
      ${adminReportDefinitionList(narrativeRows, true)}
    </section>
    <section class="admin-request-report-section">
      <h4>Current Screening Summary</h4>
      <pre>${escapeHtml(row.request_summary || adminRequestFilters(row))}</pre>
    </section>
  `;
  report.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function adminReportDefinitionList(rows, multiline = false) {
  return `
    <dl class="${multiline ? 'multiline' : ''}">
      ${rows.map(([label, value]) => `
        <div>
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `).join('')}
    </dl>
  `;
}

function resetAdminRequestReport() {
  const report = document.getElementById('admin-request-report');
  if (!report) return;
  report.hidden = true;
  report.innerHTML = `
    <div class="admin-request-report-empty">
      Open a request report to review the full requester form and selected filters before approval.
    </div>
  `;
}

async function deleteAdminRequest(requestId) {
  if (!state.adminAuthorized) {
    setLoginStatus('Sign in with a request-review admin account to delete requests.', 'warning');
    return;
  }
  const row = state.adminRequests.find(request => request.request_id === requestId);
  if (!row || state.adminDeletionInFlight.has(requestId)) return;
  if (row.request_status === 'packaging' || state.adminDeliveryInFlight.has(requestId)) {
    setLoginStatus('Wait for email delivery to finish before deleting this request.', 'warning');
    return;
  }
  const requester = row.requester_email || row.requester_name || 'this requester';
  if (!window.confirm(`Delete the request from ${requester}?\n\nThis permanently removes the request from the list. Archived data and files are kept.`)) return;
  const client = createHrbmpSupabaseClient();
  if (!client) {
    setLoginStatus('The request service is unavailable. Refresh and sign in again.', 'warning');
    return;
  }
  const sessionEmail = state.adminSessionEmail;
  state.adminDeletionInFlight.add(requestId);
  renderAdminRequestRows(state.adminRequests);
  setLoginStatus('Deleting request...', 'warning');
  try {
    const { data, error } = await client
      .from('hrbmp_data_requests')
      .delete()
      .eq('request_id', requestId)
      .select('request_id');
    if (error) throw error;
    if (!Array.isArray(data) || data.length !== 1 || data[0].request_id !== requestId) {
      throw new Error('No request was deleted. Refresh the list and check your access.');
    }
    if (state.adminSessionEmail !== sessionEmail) return;
    if (state.adminAuthorized) {
      state.adminRequests = state.adminRequests.filter(request => request.request_id !== requestId);
      state.adminReviewedRequestIds.delete(requestId);
      resetAdminRequestReport();
      renderAdminRequestRows(state.adminRequests);
    }
    await loadAdminRequests();
    if (state.adminAuthorized && state.adminSessionEmail === sessionEmail) {
      setLoginStatus('Request deleted.', 'success');
    }
  } catch (error) {
    if (state.adminAuthorized && state.adminSessionEmail === sessionEmail) {
      console.error(error);
      setLoginStatus(`Could not delete request: ${error.message}`, 'error');
    }
  } finally {
    state.adminDeletionInFlight.delete(requestId);
    if (state.adminAuthorized && state.adminSessionEmail === sessionEmail) {
      renderAdminRequestRows(state.adminRequests);
    }
  }
}

async function updateAdminRequestStatus(requestId, status) {
  const client = createHrbmpSupabaseClient();
  if (!client) {
    setLoginStatus('Save the Supabase publishable key first.', 'warning');
    return;
  }

  if (status === 'approved') {
    await approveAndDeliverAdminRequest(requestId);
    return;
  }

  setLoginStatus(`Updating request to ${formatAccessLevel(status)}...`, 'warning');
  try {
    const { error } = await client
      .from('hrbmp_data_requests')
      .update({ request_status: status })
      .eq('request_id', requestId);
    if (error) throw error;

    state.adminRequestView = adminRequestViewForStatus(status);
    setLoginStatus(`Request marked ${formatAccessLevel(status)}.`, 'success');
    await loadAdminRequests();
  } catch (error) {
    console.error(error);
    setLoginStatus(`Could not update request: ${error.message}`, 'error');
  }
}

async function approveAndDeliverAdminRequest(requestId) {
  const client = createHrbmpSupabaseClient();
  if (!client) {
    setLoginStatus('Save the Supabase publishable key first.', 'warning');
    return;
  }

  setLoginStatus('Approving request...', 'warning');
  try {
    const { error: approvalError } = await client
      .from('hrbmp_data_requests')
      .update({ request_status: 'approved' })
      .eq('request_id', requestId);
    if (approvalError) throw approvalError;

    state.adminRequests = state.adminRequests.map((row) =>
      row.request_id === requestId ? { ...row, request_status: 'approved' } : row
    );
    state.adminRequestView = 'approved';
    renderAdminRequestRows(state.adminRequests);
  } catch (error) {
    console.error(error);
    state.adminRequestView = 'approved';
    setLoginStatus(`Could not approve request: ${error.message}`, 'error');
    await loadAdminRequests();
    return;
  }

  await deliverApprovedAdminRequest(requestId);
}

async function deliverApprovedAdminRequest(requestId) {
  const client = createHrbmpSupabaseClient();
  if (!client) {
    setLoginStatus('Save the Supabase publishable key first.', 'warning');
    return;
  }

  setLoginStatus('Preparing download links and sending email...', 'warning');
  state.adminDeliveryInFlight.add(requestId);
  renderAdminRequestRows(state.adminRequests);

  try {
    const { data, error } = await invokeAdminDeliveryFunction(client, requestId);

    if (error) {
      const detail = await functionErrorDetail(error);
      throw new Error(detail);
    }
    if (data?.error) throw new Error(data.error);
    if (data?.status !== 'delivered' && !data?.already_delivered) {
      throw new Error(`Supabase Edge Function returned without delivering email: ${JSON.stringify(data || {})}`);
    }

    state.adminRequestView = 'approved';
    state.adminDeliveryInFlight.delete(requestId);
    setLoginStatus(
      `Request delivered. Email sent to ${data?.requester_email || 'the requester'} with ${formatNumber(data?.asset_link_count || 0)} archive file link(s) and ${formatNumber(data?.count_row_count || 0)} count row(s).`,
      'success'
    );
    await loadAdminRequests();
  } catch (error) {
    console.error(error);
    state.adminRequestView = 'approved';
    state.adminDeliveryInFlight.delete(requestId);
    await recordAdminDeliveryFailure(client, requestId, error.message);
    setLoginStatus(`Could not deliver request: ${error.message}`, 'error');
    await loadAdminRequests();
  } finally {
    state.adminDeliveryInFlight.delete(requestId);
  }
}

function invokeAdminDeliveryFunction(client, requestId) {
  return Promise.race([
    client.functions.invoke('deliver-approved-request', {
      body: { request_id: requestId }
    }),
    new Promise((resolve) => {
      window.setTimeout(() => {
        resolve({
          data: null,
          error: new Error('Supabase Edge Function did not return within 45 seconds. Check whether deliver-approved-request is deployed and whether the Gmail Apps Script webhook is reachable.')
        });
      }, 45000);
    })
  ]);
}

async function recordAdminDeliveryFailure(client, requestId, message) {
  const existingRow = state.adminRequests.find((row) => row.request_id === requestId);
  const requestPayload = {
    ...adminRequestPayload(existingRow),
    delivery_error: {
      delivery_source: 'admin_gui_client',
      failed_at: new Date().toISOString(),
      error: message || 'Email delivery failed before Supabase recorded a server-side error.'
    }
  };

  state.adminRequests = state.adminRequests.map((row) =>
    row.request_id === requestId ? { ...row, request_payload: requestPayload } : row
  );
  renderAdminRequestRows(state.adminRequests);

  try {
    const { error } = await client
      .from('hrbmp_data_requests')
      .update({ request_payload: requestPayload })
      .eq('request_id', requestId);
    if (error) throw error;
  } catch (error) {
    console.error('Could not record delivery failure:', error);
  }
}

async function functionErrorDetail(error) {
  if (error?.context && typeof error.context.json === 'function') {
    try {
      const body = await error.context.json();
      if (body?.error) return body.error;
      return JSON.stringify(body);
    } catch {
      // Fall back to the generic error message below.
    }
  }
  return error?.message || String(error);
}

function adminRequestFilters(row) {
  const yearRange = row.year_start || row.year_end
    ? `${row.year_start || 'Any'}-${row.year_end || 'Any'}`
    : 'All Years';
  const dataTypes = Array.isArray(row.requested_data_types) && row.requested_data_types.length
    ? row.requested_data_types.map(formatAccessLevel).join(', ')
    : 'All Data Types';

  return [
    row.selected_program || 'All Surveys',
    row.selected_species || 'All Species',
    row.selected_region || 'All Regions',
    row.selected_sample_id || 'All Samples',
    yearRange,
    dataTypes
  ].join('\n');
}

function setLoginStatus(message, level = '') {
  const status = document.getElementById('login-status');
  if (!status) return;
  status.textContent = message;
  status.className = level ? `demo-request-status ${level}` : 'demo-request-status';
}

function archivePageNeedsData(page) {
  return ['biological-database', 'environmental-database', 'sampling-image-catalog',
    'biological-data-request', 'environmental-data-request', 'data-archive'].includes(page);
}

async function initializeArchive() {
  const cache = window.HRBMPArchiveCache;
  state.savedSnapshot = cache?.readSnapshot(DEMO_SUPABASE_URL) || null;
  fillCounts();
  const version = state.archiveRefreshVersion;
  const saved = await cache?.readCatalog(DEMO_SUPABASE_URL);
  if (version !== state.archiveRefreshVersion) return;
  if (saved) {
    state.demoRows = saved.items.filter(window.HRBMPArchive.isPublicCatalogItem).map(window.HRBMPArchive.normalizeItem);
    state.demoApiLoaded = true;
    state.archiveFromCache = true;
    state.data.generated_at_utc = saved.fetchedAt;
    syncLiveArchivePages();
    setArchiveStatus('Saved availability loaded.', 'success');
    if (cache.isFresh(saved)) return;
  }
  if (saved || !state.savedSnapshot || !cache.isFresh(state.savedSnapshot)
      || archivePageNeedsData(window.location.hash.slice(1))) await refreshDemoArchive();
}

async function refreshDemoArchive() {
  if (state.archiveLoading) return;
  let key = demoSupabaseKey();
  const version = ++state.archiveRefreshVersion;
  state.archiveLoading = true;
  state.archiveError = '';
  fillCounts();
  window.dispatchEvent(new Event('hrbmp-archive-state'));
  setArchiveStatus(state.demoApiLoaded ? 'Checking for updates. Saved results remain available.' : 'Loading archive...', 'warning');
  try {
    if (!key) {
      key = await window.HRBMPArchive.fetchPublishableKey(DEMO_SUPABASE_URL);
      if (version !== state.archiveRefreshVersion) return;
      window.HRBMP_SUPABASE_PUBLISHABLE_KEY = key;
    }
    refreshAdminSession();
    const rows = await fetchDemoArchiveRows(key);
    if (version !== state.archiveRefreshVersion) return;
    state.demoRows = rows;
    state.demoRowsSource = 'supabase';
    state.demoApiLoaded = true;
    state.archiveFromCache = false;
    state.data.generated_at_utc = new Date().toISOString();
    syncLiveArchivePages();
    const cache = window.HRBMPArchiveCache;
    state.savedSnapshot = cache?.writeSnapshot(DEMO_SUPABASE_URL, state.data.counts, state.data.generated_at_utc)
      || { counts: { ...state.data.counts }, fetchedAt: state.data.generated_at_utc };
    cache?.writeCatalog(DEMO_SUPABASE_URL, rows, state.data.generated_at_utc);
    setArchiveStatus('Availability updated.', 'success');
  } catch (error) {
    if (version !== state.archiveRefreshVersion) return;
    state.archiveError = error.message;
    setArchiveStatus(`${state.demoApiLoaded ? 'Update unavailable; showing saved availability.' : 'Archive unavailable.'} ${error.message}`, 'error');
  } finally {
    if (version === state.archiveRefreshVersion) {
      state.archiveLoading = false;
      fillCounts();
      renderDatabaseAvailability('biological');
      renderDatabaseAvailability('environmental');
      renderDatabaseAvailability('catalog');
      window.dispatchEvent(new Event('hrbmp-archive-state'));
    }
  }
}

async function fetchDemoArchiveRows(key) {
  return window.HRBMPArchive.fetchAvailability(DEMO_SUPABASE_URL, key);
}

function setArchiveStatus(message, level) {
  setDemoStatus(message, level);
  document.querySelectorAll('[data-archive-status]').forEach((element) => {
    element.hidden = level === 'success';
    element.textContent = level === 'success' ? '' : message;
  });
}

function selectedArchiveRows() {
  return window.HRBMPArchive.requestItems(state.demoLastFilteredRows).filter((row) =>
    state.archiveSelectedIds === null || state.archiveSelectedIds.has(row.catalog_id)
  );
}

function createLiveArchiveTable(rows, selectable = false) {
  const table = document.createElement('table');
  table.innerHTML = `<thead><tr>${selectable ? '<th scope="col">Select</th>' : ''}<th scope="col">File / Record</th><th scope="col">Sample</th><th scope="col">Date</th><th scope="col">Species</th><th scope="col">Region</th><th scope="col">Type</th><th scope="col">Availability</th></tr></thead>`;
  const body = document.createElement('tbody');
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    if (selectable) {
      const cell = document.createElement('td');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.disabled = !row.available;
      input.checked = row.available && (state.archiveSelectedIds === null || state.archiveSelectedIds.has(row.catalog_id));
      input.setAttribute('aria-label', `Request ${row.original_file_name || row.catalog_id}, sample ${row.sample_id || 'unassigned'}`);
      input.addEventListener('change', () => {
        if (state.archiveSelectedIds === null) {
          state.archiveSelectedIds = new Set(window.HRBMPArchive.requestItems(state.demoLastFilteredRows).map((item) => item.catalog_id));
        }
        if (input.checked) state.archiveSelectedIds.add(row.catalog_id);
        else state.archiveSelectedIds.delete(row.catalog_id);
        renderDemoResults();
      });
      cell.appendChild(input);
      tr.appendChild(cell);
    }
    appendCell(tr, row.original_file_name || window.HRBMPArchive.DATA_TYPES[row.asset_kind]);
    tr.lastElementChild.className = 'archive-file-name';
    appendCell(tr, row.sample_id || 'Unassigned');
    appendCell(tr, row.sample_date || 'Unassigned');
    appendCell(tr, row.common_name || 'Unassigned');
    appendCell(tr, row.river_region_name || 'Unassigned');
    appendCell(tr, window.HRBMPArchive.DATA_TYPES[row.asset_kind] || row.asset_kind);
    appendCell(tr, !row.available ? 'Awaiting upload' : !row.metadata_linked ? 'Uploaded; metadata pending' : 'Available on request');
    tr.lastElementChild.className = `archive-item-status${!row.available || !row.metadata_linked ? ' pending' : ''}`;
    body.appendChild(tr);
  });
  if (!rows.length) {
    const tr = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = selectable ? 8 : 7;
    cell.textContent = state.demoApiLoaded ? 'No items match these filters.' : 'Archive unavailable.';
    tr.appendChild(cell);
    body.appendChild(tr);
  }
  table.appendChild(body);
  return table;
}

function renderLiveArchiveTable(rows) {
  const container = document.getElementById('archive-table');
  if (!container) return;
  const pages = Math.max(1, Math.ceil(rows.length / 50));
  state.archivePage = Math.min(state.archivePage, pages - 1);
  container.replaceChildren(createLiveArchiveTable(rows.slice(state.archivePage * 50, (state.archivePage + 1) * 50), true));
  setText('archive-page-status', `Page ${state.archivePage + 1} of ${pages}`);
  document.getElementById('archive-page-previous').disabled = state.archivePage === 0;
  document.getElementById('archive-page-next').disabled = state.archivePage >= pages - 1;
  const all = document.getElementById('archive-select-all');
  const availableCount = window.HRBMPArchive.requestItems(rows).length;
  const selectedCount = selectedArchiveRows().length;
  all.checked = availableCount > 0 && selectedCount === availableCount;
  all.indeterminate = selectedCount > 0 && selectedCount < availableCount;
  all.disabled = availableCount === 0;
}

function renderLiveImageCatalog() {
  renderDatabaseAvailability('catalog');
  renderImageCatalogMap();
}

function databasePrefix(scope) {
  return scope === 'catalog' ? 'catalog' : scope === 'biological' ? 'bio' : 'env';
}

function transferCatalogImageSelection() {
  const selected = mainRequestItems('catalog');
  const search = document.getElementById('bio-result-search');
  if (search) search.value = '';
  document.querySelectorAll('#biological-database .control-row select').forEach((select) => { select.value = 'all'; });
  for (const [catalogField, bioField] of [['species', 'species'], ['life-stage', 'life-stage'], ['type', 'data-type'],
    ['program', 'program'], ['region', 'region'], ['sample', 'sample'],
    ['year-start', 'year-start'], ['year-end', 'year-end'], ['availability', 'availability'],
    ['river-mile-start', 'river-mile-start'], ['river-mile-end', 'river-mile-end']]) {
    const select = document.getElementById(`bio-${bioField}`);
    const value = valueOf(`catalog-${catalogField}`);
    if (Array.from(select.options).some((option) => option.value === value)) select.value = value;
  }
  state.databaseSelections.biological = new Set(selected.map((row) => row.catalog_id));
  state.databasePages.biological = 0;
  renderDatabaseAvailability('biological');
}

function databaseMatchingItems(scope, { allTypes = false } = {}) {
  const prefix = databasePrefix(scope);
  const filters = {
    species: valueOf(`${prefix}-species`), lifeStage: valueOf(`${prefix}-life-stage`),
    dataType: allTypes ? 'all' : valueOf(scope === 'catalog' ? 'catalog-type' : 'bio-data-type'),
    availability: valueOf(`${prefix}-availability`), variable: valueOf('env-variable'),
    program: valueOf(`${prefix}-program`), region: valueOf(`${prefix}-region`), sample: valueOf(`${prefix}-sample`),
    yearStart: valueOf(`${prefix}-year-start`), yearEnd: valueOf(`${prefix}-year-end`),
    monthStart: valueOf(`${prefix}-month-start`), monthEnd: valueOf(`${prefix}-month-end`),
    dayStart: valueOf(`${prefix}-day-start`), dayEnd: valueOf(`${prefix}-day-end`),
    riverMileStart: valueOf(`${prefix}-river-mile-start`), riverMileEnd: valueOf(`${prefix}-river-mile-end`)
  };
  const rows = scope === 'catalog' ? window.HRBMPArchive.filterImageItems(state.demoRows, filters)
    : window.HRBMPArchive.filterDatabaseItems(state.demoRows, scope, filters);
  return window.HRBMPArchive.searchItems(rows, document.getElementById(`${prefix}-result-search`)?.value || '').sort((a, b) => String(b.sample_date || '').localeCompare(String(a.sample_date || '')) || compareDemoRows(a, b));
}

function databaseResultRows(scope) {
  const matching = databaseMatchingItems(scope);
  const groups = scope === 'environmental' ? [] : window.HRBMPArchive.groupItemsByDataType(matching);
  return { groups, rows: scope === 'environmental' ? matching : groups.flatMap((group) => group.items) };
}
function databasePageItems(scope) {
  const { rows } = databaseResultRows(scope);
  const paging = window.HRBMPArchive.resultPage(rows.length, state.databasePages[scope], valueOf(`${databasePrefix(scope)}-page-size`));
  return rows.slice(paging.start, paging.end);
}

function mainRequestItems(scope) {
  const selection = state.databaseSelections[scope];
  return window.HRBMPArchive.requestItems(databaseMatchingItems(scope)).filter((row) => selection === null || selection.has(row.catalog_id));
}

function resetDatabaseSelection(scope) {
  state.databasePages[scope] = 0;
  state.databaseSelections[scope] = null;
}

function renderDatabaseCategories(scope) {
  const prefix = databasePrefix(scope);
  const container = document.getElementById(`${prefix}-data-categories`);
  if (!container) return;
  const filter = document.getElementById(scope === 'catalog' ? 'catalog-type' : 'bio-data-type');
  const matching = databaseMatchingItems(scope, { allTypes: true });
  const matchingGroups = new Map(window.HRBMPArchive.groupItemsByDataType(matching).map((group) => [group.kind, group]));
  const source = scope === 'catalog' ? state.demoRows.filter(window.HRBMPArchive.isImageItem)
    : state.demoRows.filter((row) => row.asset_kind !== 'environmental_data');
  const groups = [{ kind: 'all', label: 'All Types', availableCount: matching.filter((row) => row.available).length,
    awaitingUploadCount: matching.filter((row) => !row.available).length },
  ...window.HRBMPArchive.groupItemsByDataType(source).map((group) => matchingGroups.get(group.kind)
    || { ...group, items: [], availableCount: 0, awaitingUploadCount: 0 })];
  container.replaceChildren(...groups.map((group) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `${prefix}-category-${group.kind}`;
    button.dataset.dataType = group.kind;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `${prefix}-availability-table`);
    const active = filter.value === group.kind;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    button.title = `${group.label}: ${formatNumber(group.availableCount)} available; ${formatNumber(group.awaitingUploadCount)} awaiting upload`;
    const label = document.createElement('span');
    label.textContent = group.label;
    const count = document.createElement('span');
    count.className = 'database-category-count';
    count.textContent = formatNumber(group.availableCount);
    button.append(label, count);
    if (group.awaitingUploadCount) {
      const pending = document.createElement('span');
      pending.className = 'database-category-pending';
      pending.textContent = `${formatNumber(group.awaitingUploadCount)} awaiting upload`;
      button.append(pending);
    }
    button.addEventListener('click', () => {
      filter.value = group.kind;
      filter.dispatchEvent(new Event('change'));
    });
    return button;
  }));
  document.getElementById(`${prefix}-availability-table`).setAttribute('aria-labelledby', `${prefix}-category-${filter.value}`);
}

function createDatabaseAvailabilityTable(rows, scope) {
  const environmental = scope === 'environmental';
  const columns = environmental
    ? ['Select', 'Sample', 'Date', 'Survey', 'Region', 'Available Variables', 'Availability']
    : ['Select', 'Sample', 'Date', 'Species', 'Region', 'File / Record', 'Availability'];
  const table = document.createElement('table');
  const head = table.createTHead().insertRow();
  columns.forEach((column) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = column;
    head.appendChild(th);
  });
  const body = table.createTBody();
  rows.forEach((row) => {
    const tr = body.insertRow();
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.disabled = !row.available;
    const selection = state.databaseSelections[scope];
    input.checked = row.available && (selection === null || selection.has(row.catalog_id));
    input.setAttribute('aria-label', `Request ${row.original_file_name || 'environmental data'}, sample ${row.sample_id || 'unassigned'}`);
    input.addEventListener('change', () => {
      if (state.databaseSelections[scope] === null) state.databaseSelections[scope] = new Set(mainRequestItems(scope).map((item) => item.catalog_id));
      if (input.checked) state.databaseSelections[scope].add(row.catalog_id);
      else state.databaseSelections[scope].delete(row.catalog_id);
      renderDatabaseAvailability(scope);
    });
    tr.insertCell().appendChild(input);
    [row.sample_id || 'Metadata pending', row.sample_date || 'Unassigned'].forEach((value) => appendCell(tr, value));
    const sampleFile = ['jar_label_image', 'field_sheet_pdf', 'lab_sheet_pdf'].includes(row.asset_kind)
      && (row.taxon_code === null || row.taxon_code === undefined);
    appendCell(tr, environmental ? row.monitoring_program : sampleFile && row.metadata_linked ? 'Sample-level file' : row.common_name);
    appendCell(tr, row.river_region_name || 'Unassigned');
    if (environmental) {
      appendCell(tr, row.available_variables.map((key) => environmentalVariableLabel(key)).join(', '));
      tr.lastElementChild.className = 'database-variable-list';
    } else {
      appendCell(tr, row.asset_kind === 'processed_abundance_count' ? 'Sample-species count record' : row.original_file_name || 'Unnamed file');
      tr.lastElementChild.className = 'archive-file-name';
      if (row.original_file_name) tr.lastElementChild.title = row.original_file_name;

    }
    appendCell(tr, !row.available ? 'Awaiting upload' : !row.metadata_linked ? 'Uploaded; metadata pending' : 'Available on request');
    tr.lastElementChild.className = `archive-item-status${!row.available || !row.metadata_linked ? ' pending' : ''}`;
  });
  if (!rows.length) {
    const cell = body.insertRow().insertCell();
    cell.colSpan = columns.length;
    cell.textContent = state.archiveLoading ? 'Loading availability...' : state.demoApiLoaded ? 'No data match these filters.' : 'Availability could not be loaded.';
  }
  return table;
}

function renderDatabaseAvailability(scope) {
  const prefix = databasePrefix(scope);
  const container = document.getElementById(`${prefix}-availability-table`);
  if (!container) return;
  renderDatabaseCategories(scope);
  const { rows } = databaseResultRows(scope);
  const selected = mainRequestItems(scope);
  const available = window.HRBMPArchive.requestItems(rows);
  const paging = window.HRBMPArchive.resultPage(rows.length, state.databasePages[scope], valueOf(`${prefix}-page-size`));
  const { page, pages } = paging;
  state.databasePages[scope] = page;
  container.replaceChildren(createDatabaseAvailabilityTable(rows.slice(paging.start, paging.end), scope));
  const summary = scope === 'biological' ? [
    ['Matching Items', rows.length], ['Samples', new Set(rows.map((row) => row.sample_id).filter(Boolean)).size],
    ['Count Records', rows.filter((row) => row.asset_kind === 'processed_abundance_count').length],
    ['Available Fish Images', available.filter((row) => row.asset_kind === 'representative_species_image').length]
  ] : scope === 'catalog' ? [
    ['Available Images', available.length], ['Samples', new Set(rows.map((row) => row.sample_id).filter(Boolean)).size],
    ['Species', new Set(rows.map((row) => row.taxon_code).filter((code) => code !== null && code !== undefined)).size]
  ] : [
    ['Matching Samples', rows.length], ['Available Variables', new Set(rows.flatMap((row) => row.available_variables)).size],
    ['Selected Samples', selected.length], ['Source', 'HRBMP']
  ];
  renderSummaryStrip(`${prefix}-availability-summary`, summary);
  setText(`${prefix}-request-selection-status`, `${formatNumber(selected.length)} available item(s) selected for this request.`);
  setText(`${prefix}-page-status`, rows.length ? `${formatNumber(paging.start + 1)}–${formatNumber(paging.end)} of ${formatNumber(rows.length)} · Page ${formatNumber(page + 1)} of ${formatNumber(pages)}` : '0 matches');
  const jump = document.getElementById(`${prefix}-page-jump`);
  if (jump) { jump.max = String(pages); jump.value = String(page + 1); jump.disabled = !rows.length; }
  document.getElementById(`${prefix}-page-previous`).disabled = page === 0;
  document.getElementById(`${prefix}-page-next`).disabled = page >= pages - 1;
  const selectAll = document.getElementById(`${prefix}-select-all`);
  const allSelected = available.length > 0 && selected.length === available.length;
  selectAll.setAttribute('aria-pressed', String(allSelected));
  selectAll.disabled = state.archiveLoading || !available.length || allSelected;
  const requestButton = document.querySelector(`[data-request-selection="${scope}"]`);
  requestButton.disabled = !state.demoApiLoaded || state.archiveLoading || selected.length === 0;
  const requestLabel = requestButton.querySelector('[data-request-selection-label]');
  if (requestLabel) requestLabel.textContent = selected.length === available.length && selected.length
    ? `Request all ${formatNumber(selected.length)} matches` : `Request ${formatNumber(selected.length)} selected`;
  const pageButton = document.getElementById(`${prefix}-select-page`);
  if (pageButton) pageButton.disabled = state.archiveLoading || !available.length;
  const clearButton = document.getElementById(`${prefix}-clear-selection`);
  if (clearButton) clearButton.disabled = state.archiveLoading || !selected.length;
  if (scope === 'biological') updateDataRequestSummary();
  else if (scope === 'environmental') updateEnvironmentalDataRequestSummary();
}

function submitMainDataRequest(scope) {
  const prefix = scope === 'biological' ? 'data-request' : 'env-data-request';
  const summary = scope === 'biological' ? currentBiologicalFilterSummary() : currentEnvironmentalFilterSummary();
  return submitLiveDataRequest(scope, prefix, mainRequestItems(scope), `${scope}_data`, summary, `${prefix}-policy-acknowledgment`, `${prefix}-status`);
}

async function submitLiveDataRequest(scope, prefix, rows, requestScope, summary, consentId, statusId) {
  const status = document.getElementById(statusId);
  const showStatus = (message, level = '') => {
    status.textContent = message;
    status.className = `demo-request-status ${level}`;
  };
  if (state.archiveSubmitting.has(scope)) return;
  if (!state.demoApiLoaded || state.archiveLoading) return showStatus('The live archive must be available before submitting a request.', 'warning');
  if (!document.getElementById(consentId)?.checked) return showStatus('Please acknowledge the Data Sharing Policy.', 'warning');
  const read = (field) => document.getElementById(`${prefix}-${field}`)?.value.trim() || '';
  if (!read('name') || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(read('email'))) return showStatus('Enter your name and a valid email address.', 'warning');
  const selected = window.HRBMPArchive.requestItems(rows);
  if (!selected.length) return showStatus('No available items are selected for this request.', 'warning');
  const filterPrefix = scope === 'archive' ? 'demo' : scope === 'biological' ? 'bio' : 'env';
  const screeningFilters = {
    program: valueOf(`${filterPrefix}-program`),
    species: scope === 'archive' ? valueOf('demo-species') : scope === 'biological' ? valueOf('bio-species') : null,
    life_stage: scope === 'biological' ? valueOf('bio-life-stage') : null,
    year_start: valueOrNull(valueOf(`${filterPrefix}-year-start`)),
    year_end: valueOrNull(valueOf(`${filterPrefix}-year-end`)),
    month_start: scope === 'archive' ? null : valueOrNull(valueOf(`${filterPrefix}-month-start`)),
    month_end: scope === 'archive' ? null : valueOrNull(valueOf(`${filterPrefix}-month-end`)),
    day_start: scope === 'archive' ? null : valueOrNull(valueOf(`${filterPrefix}-day-start`)),
    day_end: scope === 'archive' ? null : valueOrNull(valueOf(`${filterPrefix}-day-end`)),
    region: valueOf(`${filterPrefix}-region`),
    river_mile_start: valueOrNull(valueOf(`${filterPrefix}-river-mile-start`)),
    river_mile_end: valueOrNull(valueOf(`${filterPrefix}-river-mile-end`)),
    sample_id: valueOf(`${filterPrefix}-sample`),
    variable: scope === 'environmental' ? valueOf('env-variable') : null,
    data_type: scope === 'biological' ? valueOf('bio-data-type') : null,
    availability: scope === 'biological' ? valueOf('bio-availability') : null
  };
  const requestId = crypto.randomUUID();
  const payload = {
    request_id: requestId, request_scope: requestScope, request_status: 'submitted', admin_email: DEMO_ADMIN_EMAIL,
    requester_name: read('name'), requester_email: read('email'), requester_affiliation: read('affiliation'),
    intended_use: read('use'), request_notes: read('notes'), request_summary: summary,
    selected_program: valueOrNull(screeningFilters.program),
    selected_species: scope === 'archive' ? valueOrNull(valueOf('demo-species')) : scope === 'biological' ? valueOrNull(valueOf('bio-species')) : null,
    selected_region: valueOrNull(screeningFilters.region),
    selected_sample_id: valueOrNull(screeningFilters.sample_id),
    year_start: screeningFilters.year_start === null ? null : Number(screeningFilters.year_start),
    year_end: screeningFilters.year_end === null ? null : Number(screeningFilters.year_end),
    requested_data_types: [...new Set(selected.map((row) => row.asset_kind))],
    matching_row_count: selected.length, public_row_count: 0,
    request_payload: {
      source: 'supabase_archive', catalog_ids: selected.map((row) => row.catalog_id),
      filters: screeningFilters,
      policy_acknowledged: true, policy_acknowledged_at: new Date().toISOString(),
      request_form: {
        requester_title: read('title'), requester_phone: read('phone'), collaborators_with_data_access: read('collaborators'),
        project_abstract: read('abstract'), specific_data_requested: read('notes'), data_use_plan: read('use-plan')
      },
      manifest_preview: selected.slice(0, 50).map((row) => ({
        catalog_id: row.catalog_id, sample_id: row.sample_id, sample_date: row.sample_date,
        common_name: row.common_name, data_type: row.asset_kind, original_file_name: row.original_file_name
      }))
    }
  };
  state.archiveSubmitting.add(scope);
  window.dispatchEvent(new Event('hrbmp-archive-state'));
  showStatus('Submitting request...', 'warning');
  try {
    await insertDemoDataRequest(demoSupabaseKey(), payload);
    showStatus(`Request submitted for admin review. Reference: ${requestId}`, 'success');
  } catch (error) {
    showStatus(`Request was not submitted. ${error.message}`, 'error');
  } finally {
    state.archiveSubmitting.delete(scope);
    window.dispatchEvent(new Event('hrbmp-archive-state'));
  }
}

function syncLiveArchivePages() {
  const maps = window.HRBMPArchive.buildMapRows(state.demoRows);
  state.biologicalRows = maps.biological;
  state.environmentalRows = maps.environmental;
  state.data.biological_availability = maps.biological;
  state.data.environmental_availability = maps.environmental;
  state.data.sampling_image_catalog = state.demoRows.filter(window.HRBMPArchive.isImageItem);
  state.data.counts = {
    stations: new Set(state.demoRows.filter((row) => hasCoordinates(row)).map((row) => `${row.latitude}|${row.longitude}`)).size,
    sampling_events: new Set(state.demoRows.map((row) => row.sample_id).filter(Boolean)).size,
    taxa: new Set(state.demoRows.map((row) => row.taxon_code).filter((value) => value !== null && value !== undefined)).size,
    observations: state.demoRows.filter((row) => row.asset_kind === 'processed_abundance_count').length
  };
  populateFilters();
  fillCounts();
  renderRiverRegionReferences();
  renderBiologicalMap();
  renderDatabaseAvailability('biological');
  updateDataRequestSummary();
  renderEnvironmental();
  renderCatalog();
}

function normalizeDemoArchiveRow(row) {
  const sampleDate = row.sample_date || '';
  const regionLabel = demoRegionLabel(row.river_region_name, row.river_region_number);
  return {
    ...row,
    program: row.program || 'FJS',
    sample_year: Number(sampleDate.slice(0, 4)) || null,
    common_name: row.common_name || 'Species pending',
    river_region_name: regionLabel || 'Region pending',
    total_count_corrected: asNumberOrNull(row.total_count_corrected),
    young_of_year_count_corrected: asNumberOrNull(row.young_of_year_count_corrected),
    yearling_count_corrected: asNumberOrNull(row.yearling_count_corrected),
    older_count_corrected: asNumberOrNull(row.older_count_corrected),
    yearling_and_older_count_corrected: asNumberOrNull(row.yearling_and_older_count_corrected)
  };
}

function demoRegionLabel(regionName, regionNumber) {
  const raw = String(regionName || '').trim();
  if (DEMO_REGION_CODE_LABELS[raw]) return DEMO_REGION_CODE_LABELS[raw];
  const rawLower = raw.toLowerCase();
  const namedRegion = HRBMP_REGIONS.find((region) => region.name.toLowerCase() === rawLower);
  if (namedRegion) return `${namedRegion.code} - ${namedRegion.name}`;
  if (raw) return raw;

  const numberedRegion = HRBMP_REGIONS.find((region) => String(region.number) === String(regionNumber));
  return numberedRegion ? `${numberedRegion.code} - ${numberedRegion.name}` : '';
}

function populateDemoFilters() {
  const rows = state.demoRows;
  const programs = uniqueSorted(rows.map((row) => row.program || 'FJS'));
  const species = uniqueSorted(rows.map((row) => row.common_name));
  const years = uniqueSorted(rows.map((row) => row.sample_year), true);
  const regions = uniqueSorted(rows.map((row) => row.river_region_name).filter(Boolean));
  const samples = uniqueSorted(rows.map((row) => row.sample_id).filter(Boolean));

  populateSelect('demo-program', programs, 'All Surveys');
  populateSelect('demo-species', species, 'All Species');
  populateSelect('demo-year-start', years, 'Any Year');
  populateSelect('demo-year-end', years, 'Any Year');
  populateSelect('demo-region', regions, 'All Regions');
  populateSelect('demo-sample', samples, 'All Samples');
}

function renderDemoResults() {
  const archiveRows = filteredDemoArchiveRows();
  const displayRows = buildDemoDisplayRows(archiveRows);
  state.demoLastFilteredRows = displayRows;

  renderSummaryStrip('demo-summary', [
    ['Catalog Items', displayRows.length],
    ['Uploaded Files', displayRows.filter((row) => row.available && !['processed_abundance_count', 'environmental_data'].includes(row.asset_kind)).length],
    ['Samples', new Set(displayRows.map((row) => row.sample_id).filter(Boolean)).size],
    ['Awaiting Metadata', displayRows.filter((row) => !row.metadata_linked).length]
  ]);

  setText('demo-result-status', `${formatNumber(displayRows.length)} request item(s) match the current filters.`);
  renderLiveArchiveTable(displayRows);
  const selectedRows = selectedArchiveRows();
  setText('demo-result-summary', `${formatNumber(selectedRows.length)} item(s) selected for review. ${formatNumber(displayRows.filter((row) => !row.available).length)} item(s) awaiting upload.`);
  updateDemoManifestDownload(displayRows);
  updateDemoRequestSummary(selectedRows);
  window.dispatchEvent(new Event('hrbmp-archive-state'));
}

function filteredDemoArchiveRows() {
  const filters = {
    program: valueOf('demo-program'),
    species: valueOf('demo-species'),
    yearStart: valueOf('demo-year-start'),
    yearEnd: valueOf('demo-year-end'),
    region: valueOf('demo-region'),
    sample: valueOf('demo-sample')
  };

  return (state.demoRows || []).filter((row) => {
    if (filters.program !== 'all' && row.program !== filters.program) return false;
    if (filters.species !== 'all' && row.common_name !== filters.species) return false;
    if (filters.region !== 'all' && row.river_region_name !== filters.region) return false;
    if (filters.sample !== 'all' && row.sample_id !== filters.sample) return false;
    if (!withinRange(row.sample_year, filters.yearStart, filters.yearEnd)) return false;
    return true;
  });
}

function selectedDemoDataTypes() {
  const types = [];
  if (checked('demo-type-counts')) types.push('processed_abundance_count');
  if (checked('demo-type-images')) types.push('representative_species_image');
  const documentsInput = document.getElementById('demo-type-documents');
  if (documentsInput && !documentsInput.disabled && documentsInput.checked) {
    types.push('jar_label_image', 'field_sheet_pdf', 'lab_sheet_pdf');
  }
  if (checked('demo-type-environmental')) types.push('environmental_data');
  if (checked('demo-type-other')) types.push('other');
  return types;
}

function buildDemoDisplayRows(rows) {
  const selectedTypes = new Set(selectedDemoDataTypes());
  return rows.filter((row) => selectedTypes.has(row.asset_kind)).sort(compareDemoRows);
}

function compareDemoRows(a, b) {
  return String(a.sample_id).localeCompare(String(b.sample_id))
    || String(a.common_name).localeCompare(String(b.common_name))
    || demoDataTypeRank(a.display_kind) - demoDataTypeRank(b.display_kind)
    || String(a.original_file_name || '').localeCompare(String(b.original_file_name || ''));
}

function demoDataTypeRank(kind) {
  return [
    'processed_abundance_count',
    'jar_label_image',
    'representative_species_image',
    'field_sheet_pdf',
    'lab_sheet_pdf'
  ].indexOf(kind);
}

function renderDemoResultSummary(rows) {
  const container = document.getElementById('demo-result-summary');
  if (!container) return;

  if (!rows.length) {
    container.textContent = 'No public records match the selected filters.';
    return;
  }

  const dataTypes = uniqueSorted(rows.map((row) => formatAccessLevel(row.display_kind))).join(', ');
  const speciesPreview = uniqueSorted(rows.map((row) => row.common_name)).slice(0, 4).join(', ');
  const samplePreview = uniqueSorted(rows.map((row) => row.sample_id)).slice(0, 4).join(', ');

  container.innerHTML = `
    <strong>Manifest ready.</strong>
    <span>${formatNumber(rows.length)} request item(s), ${formatNumber(uniqueCount(rows, 'sample_id'))} sample(s), and ${formatNumber(uniqueCount(rows, 'common_name'))} species match these filters.</span>
    <span><strong>Samples:</strong> ${escapeHtml(samplePreview)}${uniqueCount(rows, 'sample_id') > 4 ? '...' : ''}</span>
    <span><strong>Species:</strong> ${escapeHtml(speciesPreview)}${uniqueCount(rows, 'common_name') > 4 ? '...' : ''}</span>
    <span><strong>Data types:</strong> ${escapeHtml(dataTypes)}</span>
  `;
}

function updateDemoManifestDownload(rows) {
  const link = document.getElementById('demo-manifest-download');
  if (!link) return;
  link.hidden = !state.demoApiLoaded || !rows.length;
  const csv = toCsv(rows.map((row) => ({
    sample_id: row.sample_id,
    sample_date: row.sample_date,
    common_name: row.common_name,
    scientific_name: row.scientific_name,
    river_region_name: row.river_region_name,
    data_type: row.display_kind,
    original_file_name: row.original_file_name,
    available: row.available,
    metadata_linked: row.metadata_linked,
    catalog_id: row.catalog_id
  })));
  if (state.archiveManifestUrl) URL.revokeObjectURL(state.archiveManifestUrl);
  state.archiveManifestUrl = makeDownloadUrl(csv, 'text/csv');
  link.href = state.archiveManifestUrl;
  link.download = `hrbmp_archive_availability_${new Date().toISOString().slice(0, 10)}.csv`;
}

function updateDemoRequestSummary(rows = state.demoLastFilteredRows || []) {
  const summary = document.getElementById('demo-request-summary');
  if (!summary) return;
  summary.value = currentDemoRequestSummary(rows);
}

function currentDemoRequestSummary(rows = state.demoLastFilteredRows || []) {
  const dataTypes = selectedDemoDataTypes().map(formatAccessLevel).join(', ') || 'None selected';
  return [
    `Survey: ${valueOf('demo-program') === 'all' ? 'All Surveys' : valueOf('demo-program')}`,
    `Species: ${valueOf('demo-species') === 'all' ? 'All Species' : valueOf('demo-species')}`,
    `Year Range: ${valueOf('demo-year-start') === 'all' ? 'Any Year' : valueOf('demo-year-start')} to ${valueOf('demo-year-end') === 'all' ? 'Any Year' : valueOf('demo-year-end')}`,
    `HRBMP Region: ${valueOf('demo-region') === 'all' ? 'All Regions' : valueOf('demo-region')}`,
    `Sample: ${valueOf('demo-sample') === 'all' ? 'All Samples' : valueOf('demo-sample')}`,
    `Data Types: ${dataTypes}`,
    `Matching Request Items: ${formatNumber(rows.length)}`,
    `Admin Notification Target: ${DEMO_ADMIN_EMAIL}`
  ].join('\n');
}

async function submitDemoDataRequest() {
  return submitLiveDataRequest('archive', 'demo-request', selectedArchiveRows(), 'all_data', currentDemoRequestSummary(selectedArchiveRows()), 'demo-data-request-policy-acknowledgment', 'demo-request-status');
}

function buildDemoRequestPayload() {
  const rows = state.demoLastFilteredRows || [];
  const dataTypes = selectedDemoDataTypes();
  const requestForm = {
    requester_title: document.getElementById('demo-request-title')?.value.trim() || '',
    requester_phone: document.getElementById('demo-request-phone')?.value.trim() || '',
    collaborators_with_data_access: document.getElementById('demo-request-collaborators')?.value.trim() || '',
    project_abstract: document.getElementById('demo-request-abstract')?.value.trim() || '',
    specific_data_requested: document.getElementById('demo-request-notes')?.value.trim() || '',
    data_use_plan: document.getElementById('demo-request-use-plan')?.value.trim() || ''
  };
  return {
    request_scope: 'fjs_archive_demo',
    request_status: 'submitted',
    admin_email: DEMO_ADMIN_EMAIL,
    requester_name: document.getElementById('demo-request-name')?.value.trim() || '',
    requester_email: document.getElementById('demo-request-email')?.value.trim() || '',
    requester_affiliation: document.getElementById('demo-request-affiliation')?.value.trim() || '',
    intended_use: valueOf('demo-request-use'),
    request_notes: requestForm.specific_data_requested,
    selected_program: valueOf('demo-program'),
    selected_species: valueOf('demo-species'),
    selected_region: valueOf('demo-region'),
    selected_sample_id: valueOf('demo-sample'),
    year_start: valueOrNull(valueOf('demo-year-start')),
    year_end: valueOrNull(valueOf('demo-year-end')),
    requested_data_types: dataTypes,
    matching_row_count: rows.length,
    public_row_count: rows.filter((row) => row.effective_access_level === 'public').length,
    request_summary: currentDemoRequestSummary(rows),
    request_payload: {
      source: state.demoRowsSource,
      request_form: requestForm,
      filters: {
        program: valueOf('demo-program'),
        species: valueOf('demo-species'),
        year_start: valueOf('demo-year-start'),
        year_end: valueOf('demo-year-end'),
        region: valueOf('demo-region'),
        sample_id: valueOf('demo-sample'),
        data_types: dataTypes
      },
      manifest_preview: rows.slice(0, 50).map((row) => ({
        sample_id: row.sample_id,
        sample_date: row.sample_date,
        common_name: row.common_name,
        data_type: row.display_kind,
        original_file_name: row.original_file_name,
        storage_object_path: row.storage_object_path
      }))
    }
  };
}

async function insertDemoDataRequest(key, payload) {
  // A fresh metadata cache can load without fetching the browser configuration.
  // Resolve a public key before posting, including when localStorage is unavailable.
  if (!window.HRBMPArchive.isPublishableKey(key)) {
    key = await window.HRBMPArchive.fetchPublishableKey(DEMO_SUPABASE_URL);
    window.HRBMP_SUPABASE_PUBLISHABLE_KEY = key;
  }
  const response = await fetch(`${DEMO_SUPABASE_URL}/rest/v1/hrbmp_data_requests`, {
    method: 'POST',
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${response.status} ${detail || response.statusText}`);
  }
  const detail = await response.text();
  return detail ? JSON.parse(detail) : null;
}

function renderDemoPayloadDownload(payload, message) {
  const container = document.getElementById('demo-request-status');
  if (!container) return;
  container.className = 'demo-request-status warning';
  container.replaceChildren();

  const text = document.createElement('span');
  text.textContent = `${message} `;
  const link = document.createElement('a');
  link.href = makeDownloadUrl(JSON.stringify(payload, null, 2), 'application/json');
  link.download = `hrbmp_demo_request_${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
  link.textContent = 'Download request JSON';
  container.append(text, link);
}

function setDemoStatus(message, level = '') {
  const status = document.getElementById('demo-api-status');
  if (!status) return;
  status.textContent = message;
  status.className = level ? `demo-request-status ${level}` : '';
}

function setDemoRequestStatus(message, level = '') {
  const status = document.getElementById('demo-request-status');
  if (!status) return;
  status.className = level ? `demo-request-status ${level}` : 'demo-request-status';
  status.textContent = message;
}

function toCsv(rows) {
  if (!rows.length) return '';
  const columns = Object.keys(rows[0]);
  const lines = [columns.join(',')];
  rows.forEach((row) => {
    lines.push(columns.map((column) => csvValue(row[column])).join(','));
  });
  return lines.join('\n');
}

function csvValue(value) {
  const text = String(value ?? '');
  if (/[",\n\r]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}

function makeDownloadUrl(content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  return URL.createObjectURL(blob);
}

function valueOrNull(value) {
  return value === 'all' || value === '' ? null : value;
}

function regionNameForNumber(regionNumber) {
  const region = HRBMP_REGIONS.find((item) => String(item.number) === String(regionNumber));
  return region ? region.name : '';
}

function currentEnvironmentalFilterSummary(rows = null) {
  const requestedVariable = valueOf('env-variable');
  const variable = ENV_VARIABLES[requestedVariable] ? requestedVariable : variablesForSource(state.selectedEnvSource || 'hrbmp')[0] || 'mean_temperature_c';
  const variableMeta = ENV_VARIABLES[variable] || ENV_VARIABLES.mean_temperature_c;
  const sourceMeta = ENV_SOURCES[variableMeta.source] || ENV_SOURCES.hrbmp;
  const filteredRows = mainRequestItems('environmental');

  const lines = [
    `Database: ${sourceMeta.label}`,
    `Variable: ${requestedVariable === 'all' ? 'All Recorded Variables' : environmentalVariableLabel(variable)}`,
    `Year Range: ${valueOf('env-year-start') === 'all' ? 'Any Year' : valueOf('env-year-start')} to ${valueOf('env-year-end') === 'all' ? 'Any Year' : valueOf('env-year-end')}`,
    `Month Range: ${valueOf('env-month-start') === 'all' ? 'Any Month' : valueOf('env-month-start')} to ${valueOf('env-month-end') === 'all' ? 'Any Month' : valueOf('env-month-end')}`,
    `Day Range: ${valueOf('env-day-start') === 'all' ? 'Any Day' : valueOf('env-day-start')} to ${valueOf('env-day-end') === 'all' ? 'Any Day' : valueOf('env-day-end')}`,
    `Survey: ${valueOf('env-program') === 'all' ? 'All Surveys' : valueOf('env-program')}`,
    `Region: ${valueOf('env-region') === 'all' ? 'All Regions' : valueOf('env-region')}`,
    `River distance: ${riverDistanceSummary('env')}`,
    `Sample: ${valueOf('env-sample') === 'all' ? 'All Samples' : valueOf('env-sample')}`,
    `Selected Available Samples: ${formatNumber(filteredRows.length)}`
  ];

  return lines.join('\n');
}

function updateEnvironmentalDataRequestSummary(rows = null) {
  const summary = document.getElementById('env-data-request-summary');
  if (!summary || !state.ready) return;
  summary.value = currentEnvironmentalFilterSummary(rows);
  window.dispatchEvent(new Event('hrbmp-archive-state'));
}

function renderAccessControl() {
  const metadata = state.metadata || EMPTY_METADATA;
  renderAccessTierCards(metadata.access_levels || []);
  renderDatasetAccessTable(metadata.dataset_access_policy || []);
  populateAccessRequestControls(metadata);
}

function renderAccessTierCards(rows) {
  const container = document.getElementById('access-tier-cards');
  if (!container) return;
  container.replaceChildren();

  rows.forEach((row) => {
    const card = document.createElement('article');
    card.className = 'access-tier-card';

    const heading = document.createElement('h3');
    heading.textContent = row.display_name;

    const meta = document.createElement('p');
    const login = Number(row.login_required) ? 'Login Required' : 'No Login';
    const approval = Number(row.manual_approval_required) ? 'Manual Approval' : 'Standard Access';
    meta.textContent = `${login} | ${approval}`;

    const description = document.createElement('p');
    description.textContent = row.description || 'Access policy description pending.';

    card.append(heading, meta, description);
    container.appendChild(card);
  });
}

function renderDatasetAccessTable(rows) {
  const body = document.getElementById('dataset-access-policy');
  if (!body) return;
  body.replaceChildren();

  if (!rows.length) {
    appendEmptyRow(body, 4, 'No dataset access policies available.');
    return;
  }

  rows.forEach((row) => {
    const tr = document.createElement('tr');
    appendCell(tr, row.dataset_name);
    appendCell(tr, row.access_level_name || formatAccessLevel(row.access_level_id));
    appendCell(tr, formatAccessLevel(row.release_status));
    appendCell(tr, Number(row.contains_sensitive_data) ? 'Yes' : 'No');
    body.appendChild(tr);
  });
}

function populateAccessRequestControls(metadata) {
  const roleSelect = document.getElementById('access-request-role');
  const datasetSelect = document.getElementById('access-request-dataset');
  if (roleSelect && roleSelect.options.length === 0) {
    (metadata.roles || [])
      .filter((role) => role.role_id !== 'public')
      .forEach((role) => {
        const option = document.createElement('option');
        option.value = role.role_id;
        option.textContent = role.display_name;
        roleSelect.appendChild(option);
      });
  }
  if (datasetSelect && datasetSelect.options.length === 0) {
    (metadata.datasets || []).forEach((dataset) => {
      const option = document.createElement('option');
      option.value = dataset.dataset_id;
      option.textContent = dataset.dataset_name;
      datasetSelect.appendChild(option);
    });
  }
}

function formatAccessLevel(value) {
  return String(value || 'public')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const RIVER_REGION_METRICS = {
  biological: { prefix: 'bio', label: 'biological records', singularLabel: 'biological record', unit: 'record', units: 'records',
    description: 'Counts cover the full loaded biological catalog and represent records, not numbers of fish.' },
  environmental: { prefix: 'env', label: 'environmental records', singularLabel: 'environmental record', unit: 'record', units: 'records',
    description: 'Counts cover the full loaded environmental catalog. Each record is a sample with recorded environmental data, not an individual variable measurement.' },
  catalog: { prefix: 'catalog', label: 'available images', singularLabel: 'available image', unit: 'image', units: 'images',
    description: 'Counts cover available public fish photos in the full loaded image catalog, including photos with a known region but no map coordinates. Files awaiting upload and internal or mismatched uploads are excluded.' }
};

const RIVER_REGION_HEAT_COLORS = [
  { fill: '#eff3ff', text: '#122536' },
  { fill: '#bdd7e7', text: '#122536' },
  { fill: '#6baed6', text: '#122536' },
  { fill: '#2171b5', text: '#ffffff' },
  { fill: '#08306b', text: '#ffffff' }
];
const RIVER_REGION_EMPTY_COLOR = { fill: '#edf1f3', text: '#526b75' };

function riverRegionHeatLevels(maxCount) {
  const maximum = Number.isFinite(maxCount) ? Math.max(0, Math.floor(maxCount)) : 0;
  const levelCount = Math.min(RIVER_REGION_HEAT_COLORS.length, maximum);
  return Array.from({ length: levelCount }, (_, index) => {
    const paletteIndex = levelCount === 1 ? RIVER_REGION_HEAT_COLORS.length - 1
      : Math.round(index * (RIVER_REGION_HEAT_COLORS.length - 1) / (levelCount - 1));
    return { min: Math.floor(index * maximum / levelCount) + 1,
      max: Math.floor((index + 1) * maximum / levelCount), ...RIVER_REGION_HEAT_COLORS[paletteIndex] };
  });
}

function riverRegionReferenceSvg(rows, scope, countsReady) {
  const metric = RIVER_REGION_METRICS[scope];
  const counts = summarizeRowsByRegionCode(rows, scope);
  const maximum = Math.max(0, ...HRBMP_REGIONS.map((region) => counts.get(region.code) || 0));
  const levels = countsReady ? riverRegionHeatLevels(maximum) : [];
  const segmentWidth = 1200 / HRBMP_REGIONS.length;
  const details = HRBMP_REGIONS.map((region) => {
    const count = counts.get(region.code) || 0;
    return `Region ${region.number}, ${region.name} (${region.code}), river miles ${region.river_mile_range}: ${countsReady ? `${formatNumber(count)} ${count === 1 ? metric.singularLabel : metric.label}` : 'count not yet loaded'}.`;
  }).join(' ');
  const regions = HRBMP_REGIONS.map((region, index) => {
    const x = 60 + index * segmentWidth;
    const center = x + segmentWidth / 2;
    const above = index % 2 === 0;
    const labelY = above ? 28 : 232;
    const count = counts.get(region.code) || 0;
    const shade = countsReady && count > 0 ? levels.find((level) => count <= level.max) : RIVER_REGION_EMPTY_COLOR;
    return `
      <g class="river-region-segment">
        <title>Region ${region.number} · ${escapeHtml(region.name)}: ${countsReady ? `${formatNumber(count)} ${count === 1 ? metric.singularLabel : metric.label}` : 'count not yet loaded'}</title>
        <rect x="${x}" y="142" width="${segmentWidth}" height="46" fill="${shade.fill}" />
        <text class="river-region-number" x="${center}" y="172" fill="${shade.text}">${region.number}</text>
        <path class="river-region-connector" d="M ${center} ${above ? 142 : 188} V ${above ? 118 : 208}" />
        <circle class="river-region-dot" cx="${center}" cy="${above ? 118 : 208}" r="3" />
        <text class="river-region-code" x="${center}" y="${labelY}">REGION ${region.number} · ${escapeHtml(region.code)}</text>
        <text class="river-region-name" x="${center}" y="${labelY + 25}">${escapeHtml(region.name)}</text>
        <text class="river-region-miles" x="${center}" y="${labelY + 47}">River Mile ${escapeHtml(region.river_mile_range.replace('-', '–'))}</text>
        <text class="river-region-count" x="${center}" y="${labelY + 77}">${countsReady ? formatNumber(count) : '—'}<tspan class="river-region-count-unit"> ${count === 1 && countsReady ? metric.unit : metric.units}</tspan></text>
      </g>`;
  }).join('');
  const legendItems = [{ min: 0, max: 0, ...RIVER_REGION_EMPTY_COLOR }, ...levels];
  const legend = countsReady ? `<g class="river-region-legend">
    <text class="river-region-legend-title" x="60" y="366" text-anchor="start">${escapeHtml(metric.label.charAt(0).toUpperCase() + metric.label.slice(1))}</text>
    ${legendItems.map((level, index) => {
      const x = 310 + index * 140;
      const label = level.min === level.max ? formatNumber(level.min) : `${formatNumber(level.min)}–${formatNumber(level.max)}`;
      return `<rect class="river-region-legend-swatch" x="${x}" y="352" width="112" height="18" fill="${level.fill}" />
        <text class="river-region-legend-label" x="${x + 56}" y="393">${label}</text>`;
    }).join('')}
  </g>` : '';
  return `<svg class="river-region-svg" viewBox="0 0 1320 414" role="img" aria-labelledby="${metric.prefix}-river-regions-title ${metric.prefix}-river-regions-description" xmlns="http://www.w3.org/2000/svg">
    <title id="${metric.prefix}-river-regions-title">Hudson River regions from Battery to Albany: ${metric.label}</title>
    <desc id="${metric.prefix}-river-regions-description">Equal-width schematic, not a distance scale. Darker teal means more ${escapeHtml(metric.label)}; gray means zero when counts are loaded. Each page uses its own count ranges, shown in the legend. ${escapeHtml(metric.description)} ${escapeHtml(details)}</desc>
    ${regions}
    ${legend}
  </svg>`;
}

function renderRiverRegionReferences() {
  const images = window.HRBMPArchive ? state.demoRows
    .filter((row) => row.available && window.HRBMPArchive.isImageItem(row))
    .map((row) => ({ ...row, image_count: 1 })) : [];
  const rowsByScope = { biological: state.biologicalRows, environmental: state.environmentalRows, catalog: images };
  Object.entries(rowsByScope).forEach(([scope, rows]) => {
    const container = document.getElementById(`${RIVER_REGION_METRICS[scope].prefix}-region-reference`);
    if (container) container.innerHTML = riverRegionReferenceSvg(rows, scope, state.demoApiLoaded);
  });
}

function renderEnvironmental() {
  renderDatabaseAvailability('environmental');
  renderEnvironmentalMap();
}

function renderEnvironmentalSourcePanel() {
  const tabs = document.getElementById('env-source-tabs');
  const list = document.getElementById('env-covariate-list');
  const sourceKey = state.selectedEnvSource || 'hrbmp';
  const source = ENV_SOURCES[sourceKey] || ENV_SOURCES.hrbmp;
  if (!tabs || !list || !source) return;

  tabs.replaceChildren();
  Object.entries(ENV_SOURCES).forEach(([key, meta]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'source-tab';
    button.classList.toggle('active', key === sourceKey);
    button.textContent = meta.label;
    button.addEventListener('click', () => selectEnvironmentalSource(key));
    tabs.appendChild(button);
  });

  list.replaceChildren();
  variablesForSource(sourceKey).forEach((key) => {
    const variable = ENV_VARIABLES[key];
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'covariate-chip';
    chip.classList.toggle('active', valueOf('env-variable') === key);
    chip.innerHTML = `<strong>${escapeHtml(variable.label)}</strong><span>${escapeHtml(variable.unit)}</span>`;
    chip.addEventListener('click', () => {
      const select = document.getElementById('env-variable');
      if (select) select.value = key;
      renderEnvironmentalSourcePanel();
      renderEnvironmentalMap();
    });
    list.appendChild(chip);
  });
}

function selectEnvironmentalSource(sourceKey) {
  state.selectedEnvSource = sourceKey;
  const variableSelect = document.getElementById('env-variable');
  const variables = variablesForSource(sourceKey);
  populateSelect('env-variable', variables.map((key) => ({ value: key, label: environmentalVariableLabel(key) })), 'Select Covariate');
  if (variableSelect && variables.length > 0) {
    variableSelect.value = variables[0];
  }
  renderEnvironmentalSourcePanel();
  renderEnvironmentalMap();
}

function variablesForSource(sourceKey) {
  if (sourceKey !== 'hrbmp' || !state.demoApiLoaded) return [];
  const available = new Set(state.environmentalRows.flatMap((row) => row.available_variables));
  return ENV_SOURCES.hrbmp.variables.filter((key) => available.has(key));
}

function renderEnvironmentalMap() {
  const requestedVariable = valueOf('env-variable');
  const variable = ENV_VARIABLES[requestedVariable] ? requestedVariable : variablesForSource(state.selectedEnvSource || 'hrbmp')[0] || 'mean_temperature_c';
  const rows = databaseMatchingItems('environmental');
  const mappedRows = rows.filter(hasCoordinates);
  const variableMeta = ENV_VARIABLES[variable] || ENV_VARIABLES.mean_temperature_c;
  const sourceMeta = ENV_SOURCES[variableMeta.source] || ENV_SOURCES.hrbmp;
  const variableValues = rows.map((row) => row[variable]).filter(Number.isFinite);

  renderMapStats('env-map-stats', [
    ['Environmental Records', sumRecordCounts(rows, 'environmental')],
    ['Selected Variable', requestedVariable === 'all' ? 'All Recorded Variables' : variableMeta.label],
    ['Survey', valueOf('env-program') === 'all' ? 'All Surveys' : valueOf('env-program')],
    ['Covariate Source', sourceMeta.label]
  ]);
  updateEnvironmentalDataRequestSummary(rows);

  if (!isActiveTab('environmental-database')) return;

  const map = ensureLeafletMap('env-map', 'environmental');
  if (!map) return;

  clearMapLayers('environmental');

  if (checked('env-layer-region-reference')) {
    addRegionReferenceLayer(map, 'environmental', rows);
  }

  if (checked('env-layer-values')) {
    addEnvironmentalRecordDotLayer(map, mappedRows, {
      variable,
      variableMeta,
      popupType: 'environmental-record'
    });
  }

  if (checked('env-layer-regional-totals')) {
    addRegionTotalCircleLayer(map, 'environmental', rows);
  }

  updateLegend('environmental', legendHtml('Environmental Map', [
    checked('env-layer-values') && { color: '#2f6f9f', label: 'Environmental Records' },
    checked('env-layer-regional-totals') && { color: '#1b8d86', label: 'Regional Record Totals' },
    checked('env-layer-region-reference') && { color: '#172e3a', label: 'Region Reference Lines' },
  ].filter(Boolean)));
  fitRows(map, rows);
}

function renderImageCatalogMap() {
  const images = databaseMatchingItems('catalog');
  const samples = window.HRBMPArchive.buildImageMapRows(images);
  const mappedImages = samples.reduce((total, sample) => total + sample.image_items.length, 0);
  renderMapStats('catalog-map-stats', [
    ['Available Images', images.filter((image) => image.available).length],
    ['Samples with Coordinates', samples.length]
  ]);
  if (!isActiveTab('sampling-image-catalog')) return;
  const map = ensureLeafletMap('catalog-map', 'catalog');
  if (!map) return;
  clearMapLayers('catalog');
  if (checked('catalog-layer-region-reference')) addRegionReferenceLayer(map, 'catalog', samples);
  if (checked('catalog-layer-images')) addImageAvailabilityLayer(map, samples);
  if (checked('catalog-layer-regional-totals')) addRegionTotalCircleLayer(map, 'catalog', samples);
  setText('catalog-selected', images.length
    ? `${formatNumber(samples.length)} mapped sample locations; ${formatNumber(images.length - mappedImages)} image(s) without linked coordinates.`
    : state.archiveLoading ? 'Loading image availability...' : state.demoApiLoaded ? 'No images match the selected filters.' : 'Image availability could not be loaded.');
  updateLegend('catalog', legendHtml('Image Availability', [
    checked('catalog-layer-images') && { color: '#1e8f84', label: 'Image Counts' },
    checked('catalog-layer-images') && samples.some((sample) => sample.missing_image_count) && { color: '#bd7a1e', label: 'Awaiting Upload' },
    checked('catalog-layer-regional-totals') && { color: '#1b8d86', label: 'Regional Image Totals' },
    checked('catalog-layer-region-reference') && { color: '#172e3a', label: 'Region Reference Lines' },
  ].filter(Boolean)));
  fitRows(map, samples);
}

function addImageAvailabilityLayer(map, samples) {
  const layer = L.markerClusterGroup ? L.markerClusterGroup({
    showCoverageOnHover: false, spiderfyOnMaxZoom: true, maxClusterRadius: 60,
    iconCreateFunction(cluster) {
      const count = cluster.getAllChildMarkers().reduce((total, marker) => total + marker.options.availableImageCount, 0);
      return markerIcon({ className: 'availability-marker biological', color: count ? '#1e8f84' : '#bd7a1e', size: 44, label: formatNumber(count) });
    }
  }) : L.layerGroup();
  samples.forEach((sample) => {
    const marker = L.marker([sample.latitude, sample.longitude], {
      availableImageCount: sample.image_count,
      icon: markerIcon({ className: 'availability-marker biological', color: sample.image_count ? '#1e8f84' : '#bd7a1e', size: 32, label: formatNumber(sample.image_count) })
    });
    marker.bindTooltip(`${escapeHtml(sample.sample_id)}: ${sample.image_count} available image(s), ${sample.missing_image_count} awaiting upload.`);
    marker.bindPopup(`<h3>${escapeHtml(sample.sample_id)}</h3><dl>
      <dt>Date</dt><dd>${escapeHtml(sample.sample_date || 'Unassigned')}</dd>
      <dt>Survey</dt><dd>${escapeHtml(sample.monitoring_program)}</dd>
      <dt>Region</dt><dd>${escapeHtml(sample.river_region_name || 'Unassigned')}</dd>
      <dt>Available Images</dt><dd>${formatNumber(sample.image_count)}</dd>
      <dt>Awaiting Upload</dt><dd>${formatNumber(sample.missing_image_count)}</dd></dl>
      <button type="button" class="secondary-button" data-image-sample>View Images</button>`);
    marker.on('click', () => setText('catalog-selected', `${sample.sample_id}: ${sample.image_count} available image(s); ${sample.missing_image_count} awaiting upload.`));
    marker.on('popupopen', (event) => {
      event.popup.getElement()?.querySelector('[data-image-sample]')?.addEventListener('click', () => {
        const select = document.getElementById('catalog-sample');
        select.value = sample.sample_id;
        resetDatabaseSelection('catalog');
        renderLiveImageCatalog();
        document.getElementById('catalog-availability-table').scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, { once: true });
    });
    layer.addLayer(marker);
  });
  layer.addTo(map);
  state.layers.catalog.push(layer);
}

function ensureLeafletMap(containerId, key) {
  const container = document.getElementById(containerId);
  if (!container) return null;

  if (!window.L) {
    container.innerHTML = '<div class="empty-state" style="padding:18px;">Leaflet did not load. Serve this page with internet access or install local Leaflet assets for offline use.</div>';
    return null;
  }

  if (state.maps[key]) {
    applyBasemap(key, selectedBasemapKey(key));
    state.maps[key].invalidateSize();
    return state.maps[key];
  }

  const map = L.map(containerId, {
    center: [41.55, -73.92],
    zoom: 7,
    minZoom: 6,
    maxZoom: 18,
    scrollWheelZoom: true
  });

  state.maps[key] = map;
  applyBasemap(key, selectedBasemapKey(key));
  L.control.scale({ imperial: true, metric: true }).addTo(map);
  map.fitBounds(HUDSON_BOUNDS, { padding: [24, 24] });

  return map;
}

function selectedBasemapKey(mapKey) {
  const id = `${databasePrefix(mapKey)}-basemap`;
  const selected = valueOf(id);
  return MAP_BASEMAPS[selected] ? selected : DEFAULT_BASEMAP;
}

function applyBasemap(mapKey, basemapKey) {
  const map = state.maps[mapKey];
  if (!map || !window.L) return;

  const selected = MAP_BASEMAPS[basemapKey] ? basemapKey : DEFAULT_BASEMAP;
  if (state.baseLayers[mapKey]) {
    map.removeLayer(state.baseLayers[mapKey]);
  }

  const basemap = MAP_BASEMAPS[selected];
  state.baseLayers[mapKey] = L.tileLayer(basemap.url, basemap.options).addTo(map);
}

function addClusterLayer(map, mapKey, rows, options) {
  const values = rows.map((row) => Number(row[options.valueKey])).filter(Number.isFinite);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const layer = createMarkerGroup(options.clusterClass, options.disableCluster);

  rows.forEach((row) => {
    const value = Number(row[options.valueKey]) || 0;
    const size = scaleValue(value, min, max, 20, 42);
    const color = options.markerType === 'environmental'
      ? colorForValue(value, min, max, options.variableMeta.colors)
      : '#1e8f84';
    const marker = L.marker([row.latitude, row.longitude], {
      icon: markerIcon({
        className: `availability-marker ${options.markerType}`,
        color,
        size,
        label: options.markerType === 'environmental' ? shortNumber(value) : row.biological_records
      })
    });

    marker.bindPopup(popupHtml(row, options.popupType, options));
    marker.on('click', () => {
      const targetId = mapKey === 'biological' ? 'bio-selected' : 'env-selected';
      setText(targetId, selectedText(row, options.popupType, options));
    });
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers[mapKey].push(layer);
}

function addSiteLayer(map, mapKey, rows, options) {
  const features = aggregateByStation(rows);
  const layer = L.layerGroup();

  features.forEach((feature) => {
    const marker = L.circleMarker([feature.latitude, feature.longitude], {
      radius: options.radius || 7,
      color: '#ffffff',
      weight: 2,
      fillColor: options.color,
      fillOpacity: 0.95
    });
    marker.bindPopup(popupHtml(feature, options.popupType, options));
    marker.on('click', () => {
      const targetId = mapKey === 'biological' ? 'bio-selected' : 'env-selected';
      setText(targetId, selectedText(feature, options.popupType, options));
    });
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers[mapKey].push(layer);
}

function addBiologicalRecordDotLayer(map, rows) {
  const layer = L.layerGroup();

  rows.forEach((row) => {
    const marker = L.circleMarker([row.latitude, row.longitude], {
      radius: 3.4,
      color: '#ffffff',
      weight: 0.9,
      fillColor: '#1e8f84',
      fillOpacity: 0.55
    });
    marker.bindPopup(popupHtml(row, 'biological-record'));
    marker.on('click', () => {
      setText('bio-selected', selectedText(row, 'biological-record'));
    });
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers.biological.push(layer);
}

function addEnvironmentalRecordDotLayer(map, rows, options = {}) {
  const layer = L.layerGroup();

  rows.forEach((row) => {
    const marker = L.circleMarker([row.latitude, row.longitude], {
      radius: 3.4,
      color: '#ffffff',
      weight: 0.9,
      fillColor: '#2f6f9f',
      fillOpacity: 0.55
    });
    marker.bindPopup(popupHtml(row, 'environmental-record', options));
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers.environmental.push(layer);
}

function addRegionReferenceLayer(map, mapKey, rows) {
  const layer = L.layerGroup();

  HRBMP_REGIONS.forEach((region) => {
    const middle = interpolateRegionReference((region.min_river_mile + region.max_river_mile) / 2);
    const label = L.marker([middle.latitude, middle.longitude - 0.39], {
      icon: L.divIcon({
        className: 'region-line-label',
        html: `<strong>${escapeHtml(region.code)}</strong><span>${escapeHtml(region.river_mile_range)}</span>`,
        iconSize: [82, 20],
        iconAnchor: [0, 11]
      }),
      interactive: false
    });
    layer.addLayer(label);
  });

  HRBMP_REGIONS.forEach((region) => {
    layer.addLayer(regionBoundaryLine(region.min_river_mile, `Region ${region.number} starts at River Mile ${region.min_river_mile}`));
  });
  const finalRegion = HRBMP_REGIONS[HRBMP_REGIONS.length - 1];
  layer.addLayer(regionBoundaryLine(finalRegion.max_river_mile, `Region ${finalRegion.number} ends at River Mile ${finalRegion.max_river_mile}`));

  layer.addTo(map);
  state.layers[mapKey].push(layer);
}

function addRegionTotalCircleLayer(map, mapKey, rows) {
  const countByRegionCode = summarizeRowsByRegionCode(rows, mapKey);
  const counts = HRBMP_REGIONS.map((region) => {
    const count = countByRegionCode.get(region.code) || 0;
    return {
      region,
      count,
      position: regionTotalPosition(region, rows)
    };
  }).filter((item) => item.count > 0 && item.position);
  const positiveCounts = counts.map((item) => item.count).filter((value) => value > 0);
  const min = Math.min(...positiveCounts, 1);
  const max = Math.max(...positiveCounts, 1);
  const layer = L.layerGroup();

  counts.forEach((item) => {
    const size = scaleValue(item.count, min, max, 24, 42);
    const marker = L.marker([item.position.latitude, item.position.longitude], {
      icon: L.divIcon({
        className: 'region-total-marker',
        html: `<span style="width:${size}px;height:${size}px;">${formatNumber(item.count)}</span>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      })
    });
    marker.bindTooltip(`${item.region.code}: ${formatNumber(item.count)} ${mapKey === 'catalog' ? 'available image' : 'selected record'}${item.count === 1 ? '' : 's'}`, {
      direction: 'top',
      sticky: true
    });
    marker.bindPopup(`
      <h3>${escapeHtml(item.region.code)} - ${escapeHtml(item.region.name)}</h3>
      <dl>
        <dt>${mapKey === 'catalog' ? 'Available Images' : mapKey === 'biological' ? 'Biological Records' : 'Environmental Records'}</dt><dd>${formatNumber(item.count)}</dd>
        <dt>River Mile Range</dt><dd>${escapeHtml(item.region.river_mile_range)}</dd>
      </dl>
    `);
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers[mapKey].push(layer);
}

function summarizeRowsByRegionCode(rows, mapKey) {
  return rows.reduce((counts, row) => {
    const code = canonicalRegionCode(row);
    if (!code) return counts;
    counts.set(code, (counts.get(code) || 0) + recordCountForMapRow(row, mapKey));
    return counts;
  }, new Map());
}

function sumRecordCounts(rows, mapKey) {
  return rows.reduce((total, row) => total + recordCountForMapRow(row, mapKey), 0);
}

function recordCountForMapRow(row, mapKey) {
  if (mapKey === 'catalog') return Number.isFinite(row.image_count) ? row.image_count : 0;
  const key = mapKey === 'biological' ? 'biological_records' : 'environmental_records';
  const value = Number(row[key]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function regionTotalPosition(region, rows) {
  const regionRows = rowsForHudsonRegion(rows, region).filter(hasCoordinates);
  if (regionRows.length) {
    return {
      latitude: average(regionRows.map((row) => row.latitude)),
      longitude: average(regionRows.map((row) => row.longitude))
    };
  }
  return interpolateRegionReference((region.min_river_mile + region.max_river_mile) / 2);
}

function canonicalRegionCode(row) {
  const regionCode = String(row.region_code || '').trim().toUpperCase();
  if (regionCode) return regionCode;

  const regionNumber = row.region_number === null || row.region_number === undefined || row.region_number === ''
    ? null : asNumberOrNull(row.region_number);
  if (Number.isFinite(regionNumber)) {
    const byNumber = HRBMP_REGIONS.find((region) => region.number === regionNumber);
    if (byNumber) return byNumber.code;
  }

  const regionName = String(row.region_name || row.region || '').replace(/^Region\s+\d+\s*-\s*/i, '').trim().toLowerCase();
  const byName = HRBMP_REGIONS.find((region) => region.name.toLowerCase() === regionName);
  if (byName) return byName.code;

  const riverMile = row.river_mile === null || row.river_mile === undefined || row.river_mile === ''
    ? null : asNumberOrNull(row.river_mile);
  const byMile = Number.isFinite(riverMile) && HRBMP_REGIONS.find((region) => riverMile >= region.min_river_mile && riverMile <= region.max_river_mile);
  return byMile ? byMile.code : '';
}

function rowsForHudsonRegion(rows, region) {
  return rows.filter((row) => {
    return canonicalRegionCode(row) === region.code;
  });
}

function regionBoundaryLine(riverMile, title) {
  const point = interpolateRegionReference(riverMile);
  const line = L.polyline([
    [point.latitude, point.longitude - 0.39],
    [point.latitude, point.longitude + 0.08]
  ], {
    color: '#172e3a',
    weight: 3,
    opacity: 1,
    dashArray: '8 5',
    interactive: true
  });
  line.bindTooltip(`${title} (approximate reference location)`, { sticky: true });
  return line;
}

function interpolateRegionReference(riverMile) {
  for (let index = 0; index < HUDSON_REGION_REFERENCE_POINTS.length - 1; index += 1) {
    const start = HUDSON_REGION_REFERENCE_POINTS[index];
    const end = HUDSON_REGION_REFERENCE_POINTS[index + 1];
    if (riverMile >= start.river_mile && riverMile <= end.river_mile) {
      const position = (riverMile - start.river_mile) / (end.river_mile - start.river_mile);
      return {
        latitude: start.latitude + (end.latitude - start.latitude) * position,
        longitude: start.longitude + (end.longitude - start.longitude) * position
      };
    }
  }
  return HUDSON_REGION_REFERENCE_POINTS[HUDSON_REGION_REFERENCE_POINTS.length - 1];
}

function addRegionLayer(map, mapKey, rows, options) {
  const regions = aggregateByRegion(rows, options.valueKey);
  const values = regions.map((region) => region.value).filter(Number.isFinite);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const layer = L.layerGroup();

  regions.forEach((region) => {
    const marker = L.circleMarker([region.latitude, region.longitude], {
      radius: scaleValue(region.value, min, max, 20, 46),
      color: '#ffffff',
      weight: 2,
      fillColor: options.color,
      fillOpacity: 0.44
    });
    marker.bindPopup(`
      <h3>${escapeHtml(region.region)}</h3>
      <dl>
        <dt>${escapeHtml(options.label)}</dt><dd>${formatNumber(region.value)}</dd>
        <dt>Stations</dt><dd>${formatNumber(region.stations)}</dd>
        <dt>Events</dt><dd>${formatNumber(region.events)}</dd>
      </dl>
    `);
    marker.on('click', () => {
      const targetId = mapKey === 'biological' ? 'bio-selected' : 'env-selected';
      setText(targetId, `${region.region}: ${formatNumber(region.value)} ${options.label.toLowerCase()} across ${region.stations} station(s).`);
    });
    layer.addLayer(marker);
  });

  layer.addTo(map);
  state.layers[mapKey].push(layer);
}

function createMarkerGroup(clusterClass, disableCluster = false) {
  if (!disableCluster && window.L && L.markerClusterGroup) {
    return L.markerClusterGroup({
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      maxClusterRadius: 90,
      iconCreateFunction(cluster) {
        const count = cluster.getChildCount();
        const size = count < 10 ? 38 : count < 100 ? 46 : 54;
        return L.divIcon({
          html: `<span>${formatNumber(count)}</span>`,
          className: clusterClass,
          iconSize: [size, size]
        });
      }
    });
  }

  return L.layerGroup();
}

function markerIcon({ className, color, size, label }) {
  return L.divIcon({
    className,
    html: `<span style="background:${color};width:${size}px;height:${size}px;">${escapeHtml(label)}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
}

function clearMapLayers(key) {
  const map = state.maps[key];
  if (!map) return;
  state.layers[key].forEach((layer) => {
    map.removeLayer(layer);
  });
  state.layers[key] = [];
}

function updateLegend(key, html) {
  const map = state.maps[key];
  if (!map || !window.L) return;

  if (state.legends[key]) {
    map.removeControl(state.legends[key]);
  }

  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = () => {
    const div = L.DomUtil.create('div', 'legend-control');
    div.innerHTML = html;
    return div;
  };
  legend.addTo(map);
  state.legends[key] = legend;
}

function legendHtml(title, entries) {
  const items = entries.map((entry) => {
    const style = `background:${entry.color}`;
    return `<div><span class="legend-swatch" style="${style}"></span>${escapeHtml(entry.label)}</div>`;
  }).join('');
  return `<strong>${escapeHtml(title)}</strong>${items}`;
}

function refreshActiveMap() {
  if (!state.ready) return;

  requestAnimationFrame(() => {
    if (isActiveTab('biological-database')) renderBiologicalMap();
    if (isActiveTab('environmental-database')) renderEnvironmentalMap();
    if (isActiveTab('sampling-image-catalog')) renderImageCatalogMap();
  });
}

function fitRows(map, rows) {
  const coordinates = rows.filter(hasCoordinates).map((row) => [row.latitude, row.longitude]);
  if (coordinates.length === 0) {
    map.fitBounds(HUDSON_BOUNDS, { padding: [24, 24] });
    return;
  }

  if (coordinates.length === 1) {
    map.setView(coordinates[0], 10);
    return;
  }

  map.fitBounds(coordinates, { padding: [42, 42], maxZoom: 10 });
}

function renderEnvironmentalMetrics() {
  const env = state.data.environmental_summary[0] || {};
  const rows = state.environmentalRows || [];
  const container = document.getElementById('environmental-metrics');
  if (!container) return;

  renderMetricCards(container, [
    ['Mean Temperature', formatMetric(env.mean_temperature_c, 'deg C')],
    ['Mean Dissolved Oxygen', formatMetric(env.mean_dissolved_oxygen_mg_l, 'mg/L')],
    ['Mean Conductivity', formatMetric(average(rows.map((row) => row.mean_conductivity_us_cm)), 'uS/cm')],
    ['Mean Sampling Depth', formatMetric(average(rows.map((row) => row.sampling_depth_m)), 'm')],
    ['Mean Salinity', formatMetric(env.mean_salinity_psu, 'PSU')],
    ['Mean Turbidity', formatMetric(env.mean_turbidity_ntu, 'NTU')]
  ]);
}

function renderAnnualChart() {
  const container = document.getElementById('annual-chart');
  const rows = Array.from(groupBy(state.biologicalRows, 'year').entries())
    .map(([year, yearRows]) => ({
      year,
      biological_records: sum(yearRows, 'biological_records')
    }))
    .sort((a, b) => Number(a.year) - Number(b.year));
  if (!container) return;
  renderBars(container, rows, 'year', 'biological_records');
}

function renderTaxaChart() {
  const container = document.getElementById('taxa-chart');
  const rows = Array.from(groupBy(state.biologicalRows, 'common_name').entries())
    .map(([commonName, taxaRows]) => ({
      common_name: commonName,
      biological_records: sum(taxaRows, 'biological_records')
    }))
    .sort((a, b) => b.biological_records - a.biological_records)
    .slice(0, 12);
  if (!container) return;
  renderBars(container, rows, 'common_name', 'biological_records');
}

function renderEnvironmentalTable() {
  const body = document.getElementById('environmental-body');
  if (!body) return;
  body.replaceChildren();

  if (state.environmentalRows.length === 0) {
    appendEmptyRow(body, 10, 'No environmental records found in the current export.');
    return;
  }

  state.environmentalRows
    .slice()
    .sort((a, b) => a.year - b.year || a.month - b.month || b.river_mile - a.river_mile)
    .forEach((row) => {
      const tr = document.createElement('tr');
      [
        `${row.station_id} - ${row.station_name}`,
        row.region,
        row.year,
        monthName(row.month),
        row.environmental_records,
        formatMetric(row.mean_temperature_c, 'deg C'),
        formatMetric(row.mean_dissolved_oxygen_mg_l, 'mg/L'),
        formatMetric(row.mean_conductivity_us_cm, 'uS/cm'),
        formatMetric(row.sampling_depth_m, 'm'),
        formatMetric(row.mean_salinity_psu, 'PSU')
      ].forEach((value) => appendCell(tr, value));
      body.appendChild(tr);
    });
}

function renderCatalog() {
  if (window.HRBMPArchive) return renderLiveImageCatalog();
  const container = document.getElementById('image-catalog');
  if (!container) return;

  const allRecords = (state.data.sampling_image_catalog || []).sort(compareCatalogRecords);
  const imageType = valueOf('catalog-type');
  const speciesFilter = valueOf('catalog-species');
  const imageTypeRecords = filterCatalogRows(allRecords, { imageType }).sort(compareCatalogRecords);
  const keySpeciesSummaries = summarizeCatalogSpecies(imageTypeRecords.filter((row) => row.is_key_species));
  const allSpeciesSummaries = summarizeCatalogSpecies(imageTypeRecords);

  if (speciesFilter && speciesFilter !== 'all') {
    state.selectedCatalogSpecies = speciesFilter;
  }

  renderSummaryStrip('catalog-summary', [
    ['Key Species', keySpeciesSummaries.length],
    ['All Species', uniqueCount(allRecords, 'species_common')],
    ['Life-Stage Records', sum(imageTypeRecords, 'image_count') || imageTypeRecords.length],
    ['Life Stages', CATALOG_LIFE_STAGE_DISTRIBUTION.length]
  ]);

  container.replaceChildren();

  if (keySpeciesSummaries.length === 0) {
    const empty = document.createElement('article');
    empty.className = 'catalog-card empty-state-card';
    empty.textContent = 'No key species records match the selected filters.';
    container.appendChild(empty);
    renderCatalogDetail(null, []);
    renderAllSpeciesList(allSpeciesSummaries);
    return;
  }

  if (!state.selectedCatalogSpecies || !allSpeciesSummaries.some((summary) => summary.species_common === state.selectedCatalogSpecies)) {
    state.selectedCatalogSpecies = keySpeciesSummaries[0].species_common;
  }

  keySpeciesSummaries.forEach((summary) => {
    const card = document.createElement('article');
    card.className = 'catalog-card species-catalog-card';
    card.classList.toggle('active', summary.species_common === state.selectedCatalogSpecies);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', summary.species_common === state.selectedCatalogSpecies ? 'true' : 'false');
    card.addEventListener('click', () => selectCatalogSpecies(summary.species_common));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectCatalogSpecies(summary.species_common);
      }
    });

    const visual = document.createElement('div');
    visual.className = 'catalog-visual';
    appendCatalogImage(visual, summary.image_url, summary.species_common);

    const copy = document.createElement('div');
    copy.className = 'catalog-copy';

    const label = document.createElement('span');
    label.className = 'catalog-id';
    label.textContent = `Highlighted species ${summary.highlight_rank}`;

    const heading = document.createElement('h2');
    heading.textContent = summary.species_common || 'Image Category';

    const species = document.createElement('p');
    species.className = 'catalog-species';
    species.textContent = summary.species_scientific || 'Scientific name pending';

    const description = document.createElement('p');
    description.textContent = 'Click to view Hudson River distribution, data availability, and life-stage image records.';

    const meta = document.createElement('dl');
    meta.className = 'catalog-meta';
    [
      ['Catalog Records', formatNumber(summary.catalog_records)],
      ['Life Stages', summary.life_stages.join(', ')],
      ['Regions', summary.regions.join(', ')],
      ['Date Range', formatCatalogDateRange(summary.records)]
    ].forEach(([term, value]) => appendMetaItem(meta, term, value));

    const source = document.createElement('a');
    source.className = 'source-link';
    source.href = summary.source_url;
    source.target = '_blank';
    source.rel = 'noopener';
    source.textContent = 'HRBMP Species Highlights Reference';
    source.addEventListener('click', (event) => event.stopPropagation());

    copy.append(label, heading, species, description, meta, source);
    card.append(visual, copy);
    container.appendChild(card);
  });

  const selectedSummary = allSpeciesSummaries.find((summary) => summary.species_common === state.selectedCatalogSpecies) || keySpeciesSummaries[0];
  renderCatalogDetail(selectedSummary, imageTypeRecords);
  renderAllSpeciesList(allSpeciesSummaries);
}

function selectCatalogSpecies(speciesName) {
  state.selectedCatalogSpecies = speciesName;
  state.selectedCatalogLifeStage = null;
  const select = document.getElementById('catalog-species');
  if (select && Array.from(select.options).some((option) => option.value === speciesName)) {
    select.value = speciesName;
  }
  renderCatalog();
  requestAnimationFrame(() => {
    document.getElementById('catalog-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function selectCatalogLifeStage(lifeStage) {
  state.selectedCatalogLifeStage = lifeStage === 'all' ? null : lifeStage;
  const typeSelect = document.getElementById('catalog-type');
  if (typeSelect) typeSelect.value = 'all';
  renderCatalog();
  requestAnimationFrame(() => {
    scrollToElementWithOffset('catalog-life-history', 86);
  });
}

function renderAllSpeciesList(speciesSummaries) {
  const list = document.getElementById('all-species-list');
  const count = document.getElementById('all-species-count');
  if (!list) return;

  if (count) {
    count.textContent = `${formatNumber(speciesSummaries.length)} species`;
  }

  list.replaceChildren();
  speciesSummaries
    .slice()
    .sort((a, b) => allSpeciesIndex(a.species_common) - allSpeciesIndex(b.species_common))
    .forEach((summary) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = summary.is_key_species ? 'all-species-pill key-species' : 'all-species-pill';
      button.classList.toggle('active', summary.species_common === state.selectedCatalogSpecies);
      button.textContent = summary.species_common;
      button.addEventListener('click', () => selectCatalogSpecies(summary.species_common));
      list.appendChild(button);
    });
}

function summarizeCatalogSpecies(records) {
  return Array.from(groupBy(records, 'species_common').entries())
    .map(([speciesName, speciesRows]) => {
      const sortedRows = speciesRows.slice().sort(compareCatalogRecords);
      const base = sortedRows[0];
      return {
        species_common: speciesName,
        species_scientific: base.species_scientific,
        highlight_rank: base.highlight_rank,
        is_key_species: base.is_key_species,
        image_url: base.image_url,
        source_url: base.source_url,
        catalog_records: sum(sortedRows, 'image_count') || sortedRows.length,
        records: sortedRows,
        image_types: sortImageTypes(sortedRows.map((row) => row.image_type)),
        life_stages: sortLifeStages(sortedRows.map((row) => row.life_stage)),
        regions: uniqueSorted(sortedRows.map((row) => row.region))
      };
    })
    .sort((a, b) => a.highlight_rank - b.highlight_rank || a.species_common.localeCompare(b.species_common));
}

function renderCatalogDetail(summary, filteredRecords) {
  const detail = document.getElementById('catalog-detail');
  if (!detail) return;
  detail.replaceChildren();

  if (!summary) {
    detail.classList.add('empty-state-card');
    detail.textContent = 'Select a species to inspect image metadata and availability.';
    return;
  }

  detail.classList.remove('empty-state-card');

  const selectedSpecies = summary.species_common;
  const allSpeciesCatalogRows = (state.data.sampling_image_catalog || [])
    .filter((row) => row.species_common === selectedSpecies)
    .sort(compareCatalogRecords);
  const visibleSpeciesRows = filteredRecords
    .filter((row) => row.species_common === selectedSpecies)
    .sort(compareCatalogRecords);
  const selectedStageRows = state.selectedCatalogLifeStage
    ? allSpeciesCatalogRows.filter((row) => row.life_stage === state.selectedCatalogLifeStage)
    : allSpeciesCatalogRows;
  const archiveRows = state.selectedCatalogLifeStage
    ? visibleSpeciesRows.filter((row) => row.life_stage === state.selectedCatalogLifeStage)
    : visibleSpeciesRows;
  const biologicalRows = rowsForSpecies(state.biologicalRows, selectedSpecies);
  const distributionRows = aggregateDistributionRows(
    selectedSpecies,
    selectedStageRows,
    state.selectedCatalogLifeStage ? [] : biologicalRows
  );

  const header = document.createElement('div');
  header.className = 'catalog-detail-header';

  const visual = document.createElement('div');
  visual.className = 'catalog-detail-visual';
  appendCatalogImage(visual, summary.image_url, selectedSpecies);

  const intro = document.createElement('div');
  const label = document.createElement('span');
  label.className = 'catalog-id';
  label.textContent = `Selected species ${summary.highlight_rank}`;
  const heading = document.createElement('h2');
  heading.textContent = selectedSpecies;
  const scientific = document.createElement('p');
  scientific.className = 'catalog-species';
  scientific.textContent = summary.species_scientific;
  const copy = document.createElement('p');
  copy.textContent = 'Distribution and availability are prototype summaries designed to show how users could inspect species-specific image and monitoring coverage.';
  intro.append(label, heading, scientific, copy);
  header.append(visual, intro);

  const stats = document.createElement('div');
  stats.className = 'summary-strip catalog-detail-stats';
  renderSummaryItems(stats, [
    ['Image Archive Records', sum(archiveRows, 'image_count') || archiveRows.length],
    ['Distribution Stations', uniqueCount(selectedStageRows, 'station_id')],
    ['Biological Records', biologicalRows.length ? sum(biologicalRows, 'biological_records') : 'Pending'],
    ['Life Stages', sortLifeStages(allSpeciesCatalogRows.map((row) => row.life_stage)).join(', ')]
  ]);

  const lifeHistory = document.createElement('section');
  lifeHistory.id = 'catalog-life-history';
  lifeHistory.className = 'catalog-subsection';
  const lifeHistoryTitle = document.createElement('h3');
  lifeHistoryTitle.textContent = 'Life History Stage';
  const lifeHistoryNote = document.createElement('p');
  lifeHistoryNote.textContent = 'Choose a stage to update the distribution bar, data availability, and image archive.';
  const stageControls = document.createElement('div');
  stageControls.className = 'life-stage-tabs';
  const allButton = createLifeStageButton('All Life Stages', 'all', state.selectedCatalogLifeStage === null);
  stageControls.appendChild(allButton);
  sortLifeStages(allSpeciesCatalogRows.map((row) => row.life_stage)).forEach((stage) => {
    stageControls.appendChild(createLifeStageButton(stage, stage, state.selectedCatalogLifeStage === stage));
  });
  lifeHistory.append(lifeHistoryTitle, lifeHistoryNote, stageControls);

  const distribution = document.createElement('section');
  distribution.id = 'catalog-distribution';
  distribution.className = 'catalog-subsection';
  const distributionTitle = document.createElement('h3');
  distributionTitle.textContent = state.selectedCatalogLifeStage
    ? `${state.selectedCatalogLifeStage} Distribution Along The Hudson River`
    : 'Distribution Along The Hudson River';
  const distributionNote = document.createElement('p');
  distributionNote.textContent = biologicalRows.length
    ? 'Points combine prototype catalog stations with biological database availability for this species.'
    : 'Points use pseudo catalog stations until verified species-level biological records are connected.';
  const strip = document.createElement('div');
  renderDistributionStrip(strip, distributionRows);
  distribution.append(distributionTitle, distributionNote, strip);

  const availability = document.createElement('section');
  availability.className = 'catalog-subsection';
  const availabilityTitle = document.createElement('h3');
  availabilityTitle.textContent = 'Data Availability';
  const availabilityGrid = document.createElement('div');
  availabilityGrid.className = 'availability-grid';
  renderSummaryItems(availabilityGrid, [
    ['Regions Represented', uniqueSorted(distributionRows.map((row) => row.region)).join(', ')],
    ['Stations Represented', uniqueCount(distributionRows, 'station_id')],
    ['Image Date Range', formatCatalogDateRange(selectedStageRows)],
    ['Image Types Shown', sortImageTypes(archiveRows.map((row) => row.image_type)).join(', ') || 'None']
  ]);
  availability.append(availabilityTitle, availabilityGrid);

  const lifeStages = document.createElement('section');
  lifeStages.className = 'catalog-subsection';
  const lifeStageTitle = document.createElement('h3');
  lifeStageTitle.textContent = state.selectedCatalogLifeStage
    ? `${state.selectedCatalogLifeStage} Image Archive`
    : 'Image Archive';
  const gallery = document.createElement('div');
  gallery.className = 'life-stage-gallery';

  if (archiveRows.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No life-stage images match the selected image type.';
    gallery.appendChild(empty);
  } else {
    archiveRows.forEach((record) => gallery.appendChild(createLifeStageCard(record)));
  }

  lifeStages.append(lifeStageTitle, gallery);
  detail.append(header, stats, lifeHistory, distribution, availability, lifeStages);
}

function createLifeStageButton(label, value, isActive) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'life-stage-tab';
  button.classList.toggle('active', isActive);
  button.textContent = label;
  button.addEventListener('click', () => selectCatalogLifeStage(value));
  return button;
}

function createLifeStageCard(record) {
  const card = document.createElement('article');
  card.className = 'life-stage-card';

  const visual = document.createElement('div');
  visual.className = 'life-stage-visual';
  appendCatalogImage(visual, record.image_url, `${record.species_common} ${record.life_stage}`);

  const copy = document.createElement('div');
  const heading = document.createElement('h4');
  heading.textContent = record.life_stage;
  const meta = document.createElement('dl');
  meta.className = 'catalog-meta';
  [
    ['Image Type', record.image_type],
    ['Date', formatDateParts(record)],
    ['Station', `${record.station_id} - ${record.station_name}`],
    ['Region', record.region],
    ['Gear', record.gear_type]
  ].forEach(([term, value]) => appendMetaItem(meta, term, value));
  copy.append(heading, meta);
  card.append(visual, copy);
  return card;
}

function appendCatalogImage(container, imageUrl, label) {
  if (!imageUrl) {
    container.classList.add('image-pending');
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    const title = document.createElement('strong');
    title.textContent = label;
    const note = document.createElement('span');
    note.textContent = 'Image pending upload';
    placeholder.append(title, note);
    container.appendChild(placeholder);
    return;
  }

  const image = document.createElement('img');
  image.src = imageUrl;
  image.alt = `${label} catalog image`;
  image.loading = 'lazy';
  image.referrerPolicy = 'no-referrer';
  image.addEventListener('error', () => {
    container.classList.add('image-error');
    container.replaceChildren();
    container.textContent = `${label} image`;
  });
  container.appendChild(image);
}

function rowsForSpecies(rows, speciesName) {
  const target = String(speciesName || '').toLowerCase();
  return rows.filter((row) => {
    const commonName = String(row.common_name || '').toLowerCase();
    const scientificName = String(row.scientific_name || '').toLowerCase();
    return commonName === target || scientificName === target;
  });
}

function aggregateDistributionRows(speciesName, catalogRows, biologicalRows) {
  const byStation = new Map();

  function addRow(row, source, countKey) {
    if (!Number.isFinite(Number(row.river_mile))) return;
    const key = row.station_id || `${row.region}-${row.river_mile}`;
    const current = byStation.get(key) || {
      station_id: row.station_id || key,
      station_name: row.station_name || 'Station metadata pending',
      region: row.region || 'Unassigned',
      river_mile: Number(row.river_mile),
      image_records: 0,
      biological_records: 0,
      life_stages: [],
      source
    };

    if (source === 'Image Catalog') {
      current.image_records += Number(row[countKey] || 1);
      if (row.life_stage && !current.life_stages.includes(row.life_stage)) {
        current.life_stages.push(row.life_stage);
      }
    }
    if (source === 'Biological Database') current.biological_records += Number(row[countKey] || 0);
    current.source = current.biological_records > 0 ? 'Biological Database' : current.source;
    byStation.set(key, current);
  }

  catalogRows.forEach((row) => addRow(row, 'Image Catalog', 'image_count'));
  biologicalRows.forEach((row) => addRow(row, 'Biological Database', 'biological_records'));

  return Array.from(byStation.values())
    .sort((a, b) => b.river_mile - a.river_mile)
    .map((row) => ({ ...row, life_stages: sortLifeStages(row.life_stages), species_common: speciesName }));
}

function renderDistributionStrip(container, rows) {
  container.className = 'distribution-panel';
  container.replaceChildren();

  if (rows.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No distribution points are available for this species yet.';
    container.appendChild(empty);
    return;
  }

  const strip = document.createElement('div');
  strip.className = 'river-mile-strip';
  const line = document.createElement('div');
  line.className = 'river-mile-line';
  strip.appendChild(line);

  rows.forEach((row) => {
    const point = document.createElement('button');
    point.type = 'button';
    point.className = row.biological_records > 0 ? 'distribution-point has-data' : 'distribution-point';
    point.style.left = `${scaleValue(row.river_mile, 0, 153, 3, 97)}%`;
    const stageLabel = row.life_stages.length ? `; ${row.life_stages.join(', ')}` : '';
    point.title = `${row.station_id} - ${row.station_name}; ${row.region}; river mile ${formatNumber(row.river_mile)}${stageLabel}`;
    point.textContent = shortNumber(row.biological_records || row.image_records || 1);
    strip.appendChild(point);
  });

  const labels = document.createElement('div');
  labels.className = 'river-mile-labels';
  labels.innerHTML = '<span>New York Harbor</span><span>Mid-Hudson</span><span>Upper Hudson</span>';

  const list = document.createElement('div');
  list.className = 'distribution-list';
  rows.forEach((row) => {
    const item = document.createElement('article');
    const countText = row.biological_records > 0
      ? `${formatNumber(row.biological_records)} biological records`
      : `${formatNumber(row.image_records)} image record(s)`;
    const stageText = row.life_stages.length ? `; ${row.life_stages.join(', ')}` : '';
    item.innerHTML = `<strong>${escapeHtml(row.region)}</strong><span>${escapeHtml(row.station_id)}; river mile ${formatNumber(row.river_mile)}; ${escapeHtml(countText)}${escapeHtml(stageText)}</span>`;
    list.appendChild(item);
  });

  container.append(strip, labels, list);
}

function renderBars(container, rows, labelKey, valueKey) {
  container.replaceChildren();

  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No chart records found in the current export.';
    container.appendChild(empty);
    return;
  }

  const max = Math.max(...rows.map((row) => Number(row[valueKey]) || 0), 1);
  const list = document.createElement('div');
  list.className = 'bar-list';

  rows.forEach((row) => {
    const value = Number(row[valueKey]) || 0;
    const item = document.createElement('div');
    item.className = 'bar-row';

    const label = document.createElement('strong');
    label.textContent = row[labelKey];

    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('div');
    fill.className = 'bar-fill';
    fill.style.width = `${Math.max(3, (value / max) * 100)}%`;
    track.appendChild(fill);

    const valueEl = document.createElement('span');
    valueEl.className = 'bar-value';
    valueEl.textContent = formatNumber(value);

    item.append(label, track, valueEl);
    list.appendChild(item);
  });

  container.appendChild(list);
}

function rowsFromGeoJson(geoJson) {
  if (!geoJson || !Array.isArray(geoJson.features)) return [];

  return geoJson.features.map((feature) => {
    const coordinates = feature.geometry && Array.isArray(feature.geometry.coordinates)
      ? feature.geometry.coordinates
      : [];
    return {
      ...(feature.properties || {}),
      longitude: Number(coordinates[0]),
      latitude: Number(coordinates[1])
    };
  });
}

function rowsToGeoJson(rows) {
  return {
    type: 'FeatureCollection',
    features: rows.filter(hasCoordinates).map((row) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [row.longitude, row.latitude]
      },
      properties: Object.fromEntries(
        Object.entries(row).filter(([key]) => key !== 'latitude' && key !== 'longitude')
      )
    }))
  };
}

function deriveAvailabilityFromEvents(data) {
  const stationsById = new Map(data.stations.map((station) => [station.station_id, station]));

  return data.sampling_events.map((event) => {
    const station = stationsById.get(event.station_id) || {};
    return {
      station_id: event.station_id,
      station_name: station.station_name || event.station_name || event.station_id,
      river_mile: station.river_mile,
      latitude: station.latitude,
      longitude: station.longitude,
      region: station.region || event.region || 'Unassigned',
      year: Number(event.year),
      month: Number(event.month),
      day: event.day || dayOfMonth(event.sample_date),
      gear_type: event.gear_type || 'Unknown',
      program: event.program || inferMonitoringProgram(event),
      monitoring_program: inferMonitoringProgram(event),
      life_stage: event.life_stage || inferLifeStage(event),
      sampling_events: 1,
      biological_records: 0,
      total_abundance: 0
    };
  });
}

function normalizeAvailabilityRow(row) {
  const samplingEvents = Number(row.sampling_events || 0);
  const totalAbundance = Number(row.total_abundance || 0);
  const region = resolveHudsonRegion(row);
  return {
    ...row,
    year: Number(row.year),
    month: Number(row.month),
    day: Number(row.day || dayOfMonth(row.sample_date)),
    river_mile: Number(row.river_mile),
    latitude: Number(row.latitude),
    longitude: Number(row.longitude),
    sampling_events: samplingEvents,
    biological_records: Number(row.biological_records || 0),
    total_abundance: totalAbundance,
    mean_relative_abundance: asNumberOrNull(row.mean_relative_abundance) ?? (samplingEvents > 0 ? totalAbundance / samplingEvents : 0),
    region: region ? `Region ${region.number} - ${region.name}` : row.region || 'Unassigned',
    region_name: region ? region.name : row.region || 'Unassigned',
    region_code: row.region_code || (region ? region.code : ''),
    region_number: region ? region.number : asNumberOrNull(row.region_number),
    river_mile_range: row.river_mile_range || (region ? region.river_mile_range : ''),
    gear_type: row.gear_type || 'Unknown',
    program: row.program || inferMonitoringProgram(row),
    monitoring_program: inferMonitoringProgram(row),
    life_stage: row.life_stage || inferLifeStage(row),
    scientific_name: row.scientific_name || 'Unspecified',
    common_name: row.common_name || row.scientific_name || 'Unspecified'
  };
}

function inferMonitoringProgram(row) {
  const program = String(row.program || row.monitoring_program || '').trim();
  if (BIOLOGICAL_MONITORING_PROGRAMS.includes(program)) return program;

  const gear = String(row.gear_type || '').toLowerCase();
  const month = Number(row.month);
  if (gear.includes('beach') || gear.includes('seine')) return 'Beach Seine Survey';
  if (month >= 9 || month <= 1) return 'Fall Juvenile Survey';
  return 'Long River Survey';
}

function inferLifeStage(row) {
  const lifeStage = String(row.life_stage || '').trim();
  if (lifeStage) return normalizeLifeStageName(lifeStage);

  const month = Number(row.month);
  const day = Number(row.day) || 1;
  const gear = String(row.gear_type || '').toLowerCase();
  if (gear.includes('ichthyoplankton') || gear.includes('plankton')) {
    return day <= 10 ? 'Egg' : day <= 20 ? 'Yolk-Sac Larvae' : 'Post-Yolk-Sac Larvae';
  }
  if (month <= 4) return 'Egg';
  if (month === 5) return 'Yolk-Sac Larvae';
  if (month === 6) return 'Post-Yolk-Sac Larvae';
  if (month === 7 || month === 8) return 'Young Of The Year';
  if (month === 9 || month === 10) return 'Yearling';
  return 'Adult';
}

function normalizeLifeStageName(value) {
  const cleaned = String(value || '').trim();
  const lower = cleaned.toLowerCase().replace(/-/g, ' ');
  if (lower === 'young of year' || lower === 'young of the year' || lower === 'young of-year') return 'Young Of The Year';
  if (lower === 'yoy' || lower === 'young-of-year') return 'Young Of The Year';
  if (lower.includes('post') && lower.includes('yolk')) return 'Post-Yolk-Sac Larvae';
  if (lower.includes('yolk') && lower.includes('sac')) return 'Yolk-Sac Larvae';
  if (lower.includes('larval') || lower.includes('larvae')) return 'Post-Yolk-Sac Larvae';
  if (lower.includes('juvenile')) return 'Young Of The Year';
  if (lower.includes('subadult')) return 'Yearling';
  if (lower.includes('yearling')) return 'Yearling';
  if (lower.includes('adult')) return 'Adult';
  if (lower.includes('egg')) return 'Egg';
  return cleaned;
}

function resolveHudsonRegion(row) {
  const regionNumber = asNumberOrNull(row.region_number);
  if (Number.isFinite(regionNumber)) {
    const byNumber = HRBMP_REGIONS.find((region) => region.number === regionNumber);
    if (byNumber) return byNumber;
  }

  const rawName = String(row.region_name || row.region || '').replace(/^Region\s+\d+\s*-\s*/i, '').trim().toLowerCase();
  return HRBMP_REGIONS_BY_NAME.get(rawName) || null;
}


function meanRelativeAbundanceForRows(rows) {
  const values = rows.map((row) => asNumberOrNull(row.mean_relative_abundance)).filter(Number.isFinite);
  if (!values.length) return 0;
  return roundTo(average(values), 2);
}


function normalizeEventRow(row) {
  return {
    ...row,
    year: Number(row.year),
    month: Number(row.month),
    day: Number(row.day || dayOfMonth(row.sample_date))
  };
}

function normalizeCatalogRecord(row) {
  return {
    ...row,
    catalog_id: row.catalog_id || 'IMG-PENDING',
    highlight_rank: Number(row.highlight_rank || highlightRank(row.species_common)),
    species_common: row.species_common || row.common_name || row.category || 'Unspecified species',
    species_scientific: row.species_scientific || row.scientific_name || 'Scientific name pending',
    image_type: row.image_type || row.category || 'Image record',
    image_count: Number(row.image_count || row.count || 1),
    is_key_species: row.is_key_species === true || highlightRank(row.species_common || row.common_name) !== 999,
    year: Number(row.year),
    month: Number(row.month),
    day: Number(row.day || dayOfMonth(row.sample_date)),
    river_mile: Number(row.river_mile),
    station_id: row.station_id || 'Station pending',
    station_name: row.station_name || 'Station metadata pending',
    region: row.region || 'Unassigned',
    life_stage: row.life_stage || 'Life Stage Pending',
    gear_type: row.gear_type || 'Gear Pending',
    image_url: row.image_url || '',
    source_url: row.source_url || 'https://you.stonybrook.edu/hrbmp/database/species-highlights/',
    description: row.description || 'Prototype image catalog metadata.'
  };
}

function aggregateByStation(rows) {
  return Array.from(groupBy(rows, 'station_id').entries()).map(([stationId, stationRows]) => {
    const base = stationRows[0];
    const species = uniqueSorted(stationRows.map((row) => row.common_name || row.scientific_name || 'Unspecified'));
    const samplingEvents = sum(stationRows, 'sampling_events');
    const totalAbundance = sum(stationRows, 'total_abundance');
    const meanRelativeAbundance = meanRelativeAbundanceForRows(stationRows);
    return {
      ...base,
      station_id: stationId,
      common_name: species.length === 1 ? species[0] : `${species.length} species`,
      sampling_events: samplingEvents,
      biological_records: sum(stationRows, 'biological_records'),
      environmental_records: sum(stationRows, 'environmental_records'),
      total_abundance: totalAbundance,
      mean_relative_abundance: meanRelativeAbundance,
      mean_temperature_c: average(stationRows.map((row) => row.mean_temperature_c).filter(Number.isFinite)),
      mean_salinity_psu: average(stationRows.map((row) => row.mean_salinity_psu).filter(Number.isFinite)),
      mean_dissolved_oxygen_mg_l: average(stationRows.map((row) => row.mean_dissolved_oxygen_mg_l).filter(Number.isFinite))
    };
  });
}

function aggregateByRegion(rows, valueKey) {
  return Array.from(groupBy(rows, 'region').entries()).map(([region, regionRows]) => {
    const coordinates = regionRows.filter(hasCoordinates);
    return {
      region,
      latitude: average(coordinates.map((row) => row.latitude)),
      longitude: average(coordinates.map((row) => row.longitude)),
      value: sum(regionRows, valueKey),
      stations: uniqueCount(regionRows, 'station_id'),
      events: sum(regionRows, 'sampling_events') || sum(regionRows, 'environmental_records')
    };
  }).filter(hasCoordinates);
}

function popupHtml(row, type, options = {}) {
  if (row.availability_only) {
    return `<h3>${escapeHtml(row.sample_id)}</h3><dl>
      <dt>Region</dt><dd>${escapeHtml(row.river_region_name || 'Unassigned')}</dd>
      <dt>Date</dt><dd>${escapeHtml(row.sample_date || 'Unassigned')}</dd>
      <dt>${type.startsWith('biological') ? 'Species' : 'Variable'}</dt><dd>${escapeHtml(type.startsWith('biological') ? row.common_name : options.variableMeta?.label || '')}</dd>
      <dt>Access</dt><dd>Available on request</dd>
    </dl>`;
  }
  if (type === 'biological-record' || type === 'biological-site') {
    return `
      <h3>${escapeHtml(row.station_id)} - ${escapeHtml(row.station_name)}</h3>
      <dl>
        <dt>Region</dt><dd>${escapeHtml(row.region)}</dd>
        <dt>River mile</dt><dd>${formatNumber(row.river_mile)}</dd>
        <dt>Period</dt><dd>${formatPeriod(row)}</dd>
        <dt>Species</dt><dd>${escapeHtml(row.common_name || row.scientific_name || 'Unspecified')}</dd>
        <dt>Gear</dt><dd>${escapeHtml(row.gear_type)}</dd>
        <dt>Records</dt><dd>${formatNumber(row.biological_records)}</dd>
      </dl>
    `;
  }

  const variable = options.variable || 'mean_temperature_c';
  const variableMeta = options.variableMeta || ENV_VARIABLES.mean_temperature_c;
  return `
    <h3>${escapeHtml(row.station_id)} - ${escapeHtml(row.station_name)}</h3>
    <dl>
      <dt>Region</dt><dd>${escapeHtml(row.region)}</dd>
      <dt>River mile</dt><dd>${formatNumber(row.river_mile)}</dd>
      <dt>Period</dt><dd>${formatPeriod(row)}</dd>
      <dt>Records</dt><dd>${formatNumber(row.environmental_records)}</dd>
      <dt>${escapeHtml(variableMeta.label)}</dt><dd>${formatMetric(row[variable], variableMeta.unit)}</dd>
    </dl>
  `;
}

function selectedText(row, type, options = {}) {
  if (row.availability_only) return `${row.sample_id}: ${type.startsWith('biological') ? row.common_name : options.variableMeta?.label || 'Environmental data'}; available on request.`;
  if (type.startsWith('biological')) {
    const species = row.common_name || row.scientific_name || 'Unspecified';
    return `${row.station_id} - ${row.station_name}: ${species}; ${formatNumber(row.biological_records)} biological record(s).`;
  }

  const variable = options.variable || 'mean_temperature_c';
  const variableMeta = options.variableMeta || ENV_VARIABLES.mean_temperature_c;
  return `${row.station_id} - ${row.station_name}: ${formatNumber(row.environmental_records)} environmental record(s); ${variableMeta.label} ${formatMetric(row[variable], variableMeta.unit)}.`;
}

function filterRows(rows, filters) {
  const search = (filters.search || '').trim().toLowerCase();

  return rows.filter((row) => {
    if (filters.region && filters.region !== 'all' && row.region !== filters.region) return false;
    if (filters.year && filters.year !== 'all' && String(row.year) !== String(filters.year)) return false;
    if (filters.month && filters.month !== 'all' && String(row.month) !== String(filters.month)) return false;
    if (filters.day && filters.day !== 'all' && String(row.day) !== String(filters.day)) return false;
    if (filters.species && filters.species !== 'all') {
      const speciesName = row.common_name || row.scientific_name || 'Unspecified';
      if (speciesName.toLowerCase() !== filters.species.toLowerCase()) return false;
    }
    if (filters.lifeStage && filters.lifeStage !== 'all' && row.life_stage !== filters.lifeStage && !row.available_life_stages?.includes(filters.lifeStage)) return false;
    if (filters.program && filters.program !== 'all' && row.monitoring_program !== filters.program) return false;
    if (!withinRange(row.year, filters.yearStart, filters.yearEnd)) return false;
    if (!withinRange(row.month, filters.monthStart, filters.monthEnd)) return false;
    if (!withinRange(row.day, filters.dayStart, filters.dayEnd)) return false;

    if (search) {
      const haystack = [
        row.station_id,
        row.station_name,
        row.region,
        row.common_name,
        row.scientific_name,
        row.gear_type,
        row.life_stage,
        row.monitoring_program,
        row.environmental_records,
        row.mean_temperature_c,
        row.mean_dissolved_oxygen_mg_l,
        row.mean_conductivity_us_cm,
        row.mean_salinity_psu,
        row.year,
        row.month,
        row.day
      ].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

function filterCatalogRows(rows, filters) {
  return rows.filter((row) => {
    if (filters.species && filters.species !== 'all' && row.species_common !== filters.species) return false;
    if (filters.imageType && filters.imageType !== 'all' && row.image_type !== filters.imageType) return false;
    return true;
  });
}

function compareCatalogRecords(a, b) {
  return a.highlight_rank - b.highlight_rank
    || String(a.species_common).localeCompare(String(b.species_common))
    || lifeStageRank(a.life_stage) - lifeStageRank(b.life_stage)
    || a.year - b.year
    || a.month - b.month
    || a.day - b.day
    || String(a.catalog_id).localeCompare(String(b.catalog_id));
}

function renderSummaryStrip(id, items) {
  const container = document.getElementById(id);
  if (!container) return;
  renderSummaryItems(container, items);
}

function renderMapStats(id, items) {
  const container = document.getElementById(id);
  if (!container) return;
  renderSummaryItems(container, items);
}

function renderSummaryItems(container, items) {
  container.replaceChildren();
  items.forEach(([label, value]) => {
    const article = document.createElement('article');
    const labelEl = document.createElement('span');
    const valueEl = document.createElement('strong');
    labelEl.textContent = label;
    valueEl.textContent = typeof value === 'string' ? value : formatNumber(value);
    article.append(labelEl, valueEl);
    container.appendChild(article);
  });
}

function renderMetricCards(container, items) {
  container.replaceChildren();
  items.forEach(([label, value]) => {
    const card = document.createElement('article');
    card.className = 'metric-card';
    const labelEl = document.createElement('span');
    const valueEl = document.createElement('strong');
    labelEl.textContent = label;
    valueEl.textContent = value;
    card.append(labelEl, valueEl);
    container.appendChild(card);
  });
}

function appendCell(row, value) {
  const cell = document.createElement('td');
  cell.textContent = value ?? 'NA';
  row.appendChild(cell);
}

function appendMetaItem(list, term, value) {
  const dt = document.createElement('dt');
  dt.textContent = term;
  const dd = document.createElement('dd');
  dd.textContent = value ?? 'NA';
  list.append(dt, dd);
}

function appendEmptyRow(body, colspan, message) {
  const tr = document.createElement('tr');
  tr.className = 'empty-row';
  const td = document.createElement('td');
  td.colSpan = colspan;
  td.textContent = message;
  tr.appendChild(td);
  body.appendChild(tr);
}

function checked(id) {
  const element = document.getElementById(id);
  return element ? element.checked : true;
}

function valueOf(id) {
  const element = document.getElementById(id);
  return element ? element.value : 'all';
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value ?? '';
}

function isActiveTab(id) {
  const page = document.querySelector(`[data-tab-page="${id}"]`);
  return Boolean(page && page.classList.contains('active'));
}

function hasCoordinates(row) {
  return row.latitude !== null && row.latitude !== undefined && row.latitude !== ''
    && row.longitude !== null && row.longitude !== undefined && row.longitude !== ''
    && Number.isFinite(Number(row.latitude)) && Number.isFinite(Number(row.longitude));
}

function uniqueSorted(values, numeric = false) {
  const cleaned = values.filter((value) => value !== undefined && value !== null && value !== '' && !Number.isNaN(value));
  const unique = Array.from(new Set(cleaned.map((value) => String(value))));
  return unique.sort((a, b) => numeric ? Number(a) - Number(b) : a.localeCompare(b));
}

function sortHighlightSpecies(values) {
  return values.slice().sort((a, b) => {
    const aRank = highlightRank(a);
    const bRank = highlightRank(b);
    return aRank - bRank || a.localeCompare(b);
  });
}

function highlightRank(speciesName) {
  const index = HIGHLIGHT_SPECIES_ORDER.findIndex((name) => name.toLowerCase() === String(speciesName || '').toLowerCase());
  return index === -1 ? 999 : index + 1;
}

function speciesCode(speciesName) {
  return String(speciesName || 'SP')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 6) || 'SP';
}

function allSpeciesIndex(speciesName) {
  const index = ALL_SPECIES_NAMES.findIndex((name) => name.toLowerCase() === String(speciesName || '').toLowerCase());
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function scrollToElementWithOffset(id, offset = 80) {
  const element = document.getElementById(id);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

function lifeStageRank(lifeStage) {
  const fjsIndex = Object.values(window.HRBMPArchive?.FJS_LIFE_STAGES || {}).indexOf(lifeStage);
  if (fjsIndex !== -1) return fjsIndex;
  const index = CATALOG_LIFE_STAGE_DISTRIBUTION.findIndex((stage) => stage.life_stage === lifeStage);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function sortLifeStages(values) {
  return uniqueSorted(values).sort((a, b) => lifeStageRank(a) - lifeStageRank(b) || a.localeCompare(b));
}

function sortImageTypes(values) {
  return uniqueSorted(values).sort((a, b) => imageTypeRank(a) - imageTypeRank(b) || a.localeCompare(b));
}

function imageTypeRank(imageType) {
  const index = CATALOG_LIFE_STAGE_DISTRIBUTION.findIndex((stage) => stage.image_type === imageType);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function uniqueCount(rows, key) {
  return new Set(rows.map((row) => row[key]).filter(Boolean)).size;
}

function sum(rows, key) {
  return rows.reduce((total, row) => total + (Number(row[key]) || 0), 0);
}

function average(values) {
  const numeric = values.map(Number).filter(Number.isFinite);
  if (!numeric.length) return 0;
  return numeric.reduce((total, value) => total + value, 0) / numeric.length;
}

function groupBy(rows, key) {
  return rows.reduce((map, row) => {
    const groupKey = (typeof key === 'function' ? key(row) : row[key]) ?? 'Unassigned';
    if (!map.has(groupKey)) map.set(groupKey, []);
    map.get(groupKey).push(row);
    return map;
  }, new Map());
}

function withinRange(value, start, end) {
  const numeric = Number(value);
  let startValue = start && start !== 'all' ? Number(start) : null;
  let endValue = end && end !== 'all' ? Number(end) : null;
  if (Number.isFinite(startValue) && Number.isFinite(endValue) && startValue > endValue) {
    const tmp = startValue;
    startValue = endValue;
    endValue = tmp;
  }
  if (!Number.isFinite(numeric)) return false;
  if (Number.isFinite(startValue) && numeric < startValue) return false;
  if (Number.isFinite(endValue) && numeric > endValue) return false;
  return true;
}

function monthOption(value) {
  return {
    value: String(value),
    label: monthName(Number(value))
  };
}

function monthName(value) {
  const index = Number(value) - 1;
  return MONTH_NAMES[index] || 'Unknown';
}

function formatPeriod(row) {
  const day = Number.isFinite(Number(row.day)) ? ` ${row.day}` : '';
  return `${monthName(row.month)}${day}, ${row.year}`;
}

function formatDateParts(row) {
  if (row.sample_date) return row.sample_date;
  if (!Number.isFinite(Number(row.year))) return 'Date pending';
  const month = Number.isFinite(Number(row.month)) ? monthName(row.month) : 'Month pending';
  const day = Number.isFinite(Number(row.day)) ? ` ${row.day}` : '';
  return `${month}${day}, ${row.year}`;
}

function formatCatalogDateRange(rows) {
  const dates = rows
    .map((row) => new Date(`${row.year}-${String(row.month).padStart(2, '0')}-${String(row.day).padStart(2, '0')}T00:00:00`))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => a - b);

  if (dates.length === 0) return 'Date pending';

  const start = dates[0];
  const end = dates[dates.length - 1];
  const format = (date) => `${monthName(date.getMonth() + 1)} ${date.getDate()}, ${date.getFullYear()}`;
  return start.getTime() === end.getTime() ? format(start) : `${format(start)} to ${format(end)}`;
}

function formatNumber(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return value ?? 'NA';
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(numeric);
}

function formatTimestamp(value) {
  if (!value) return 'Date pending';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

function shortNumber(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 'NA';
  if (Math.abs(numeric) >= 1000) return `${Math.round(numeric / 1000)}k`;
  return String(Math.round(numeric));
}

function formatMetric(value, unit) {
  if (value === null || value === undefined || value === '') return 'NA';
  if (unit === 'value') return formatNumber(value);
  return `${formatNumber(value)} ${unit}`;
}

function asNumberOrNull(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

function roundTo(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round(Number(value) * factor) / factor;
}

function scaleValue(value, min, max, outMin, outMax) {
  if (!Number.isFinite(value) || max <= min) return (outMin + outMax) / 2;
  const pct = (value - min) / (max - min);
  return outMin + pct * (outMax - outMin);
}

function colorForValue(value, min, max, colors) {
  if (!Number.isFinite(value) || max <= min) return colors[1];
  const pct = (value - min) / (max - min);
  if (pct < 0.34) return colors[0];
  if (pct < 0.67) return colors[1];
  return colors[2];
}

function dayOfMonth(dateString) {
  if (!dateString) return null;
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.getDate();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
