export interface TouristSpot {
  id: string;
  name: string;
  districtId: string;
  category: string;
  emoji: string;
  desc: string;
}

export const TOURIST_SPOTS: TouristSpot[] = [
  { id: 'cox-beach', name: "Cox's Bazar Beach", districtId: 'coxsbazar', category: 'Beach', emoji: '🏖️', desc: "World's longest natural sea beach (120 km)" },
  { id: 'inani', name: 'Inani Beach', districtId: 'coxsbazar', category: 'Beach', emoji: '🏖️', desc: "Coral & golden sands south of Cox's" },
  { id: 'himchari', name: 'Himchari Falls', districtId: 'coxsbazar', category: 'Nature', emoji: '💧', desc: 'Waterfall with sea views' },
  { id: 'saintmartin', name: "Saint Martin's Island", districtId: 'coxsbazar', category: 'Island', emoji: '🏝️', desc: 'Only coral island of Bangladesh' },
  { id: 'nilgiri', name: 'Nilgiri Hills', districtId: 'bandarban', category: 'Hills', emoji: '⛰️', desc: 'Cloud-kissed army resort hills' },
  { id: 'nafakhum', name: 'Nafakhum Waterfall', districtId: 'bandarban', category: 'Nature', emoji: '💧', desc: 'Largest waterfall in Bangladesh' },
  { id: 'boga-lake', name: 'Boga Lake', districtId: 'bandarban', category: 'Lake', emoji: '🌊', desc: 'Mystical mountain lake' },
  { id: 'kaptai-lake', name: 'Kaptai Lake', districtId: 'rangamati', category: 'Lake', emoji: '🌊', desc: 'Largest manmade lake in BD' },
  { id: 'sajek', name: 'Sajek Valley', districtId: 'rangamati', category: 'Hills', emoji: '⛰️', desc: 'Queen of hills, sea of clouds' },
  { id: 'jaflong', name: 'Jaflong', districtId: 'sylhet', category: 'Nature', emoji: '🪨', desc: 'Stone collection point at Indian border' },
  { id: 'ratargul', name: 'Ratargul Swamp Forest', districtId: 'sylhet', category: 'Nature', emoji: '🌳', desc: 'Only freshwater swamp forest' },
  { id: 'bisanakandi', name: 'Bisanakandi', districtId: 'sylhet', category: 'Nature', emoji: '🪨', desc: 'Stones, hills & flowing water' },
  { id: 'sreemangal', name: 'Sreemangal Tea Gardens', districtId: 'moulvibazar', category: 'Nature', emoji: '🍃', desc: 'Tea capital of Bangladesh' },
  { id: 'lawachara', name: 'Lawachara National Park', districtId: 'moulvibazar', category: 'Nature', emoji: '🌳', desc: 'Hoolock gibbons & rainforest' },
  { id: 'tanguar', name: 'Tanguar Haor', districtId: 'sunamganj', category: 'Wetland', emoji: '🦆', desc: 'Ramsar wetland & bird haven' },
  { id: 'niladri', name: 'Niladri Lake', districtId: 'sunamganj', category: 'Lake', emoji: '🌊', desc: 'Limestone-blue water lake' },
  { id: 'sundarbans', name: 'Sundarbans', districtId: 'khulna', category: 'Nature', emoji: '🐅', desc: 'Mangrove forest of Royal Bengal Tigers' },
  { id: 'sixty-dome', name: 'Sixty Dome Mosque', districtId: 'bagerhat', category: 'Heritage', emoji: '🕌', desc: 'UNESCO 15th-century mosque' },
  { id: 'lalbagh', name: 'Lalbagh Fort', districtId: 'dhaka', category: 'Heritage', emoji: '🏛️', desc: 'Mughal fort complex' },
  { id: 'ahsan-manzil', name: 'Ahsan Manzil', districtId: 'dhaka', category: 'Heritage', emoji: '🏛️', desc: 'Pink Palace on Buriganga' },
  { id: 'sonargaon', name: 'Sonargaon', districtId: 'narayanganj', category: 'Heritage', emoji: '🏛️', desc: 'Ancient capital & Panam Nagar' },
  { id: 'puthia', name: 'Puthia Temple Complex', districtId: 'rajshahi', category: 'Heritage', emoji: '🛕', desc: 'Largest Hindu temple complex' },
  { id: 'mahasthangarh', name: 'Mahasthangarh', districtId: 'bogra', category: 'Heritage', emoji: '🏛️', desc: 'Earliest archaeological site' },
  { id: 'paharpur', name: 'Paharpur Vihara', districtId: 'naogaon', category: 'Heritage', emoji: '🛕', desc: 'UNESCO Buddhist monastery' },
  { id: 'kuakata', name: 'Kuakata Beach', districtId: 'patuakhali', category: 'Beach', emoji: '🏖️', desc: 'Both sunrise & sunset over sea' },
  { id: 'birishiri', name: 'Birishiri', districtId: 'netrokona', category: 'Nature', emoji: '🪨', desc: 'White clay hills & rivers' },
  { id: 'kantajew', name: 'Kantajew Temple', districtId: 'dinajpur', category: 'Heritage', emoji: '🛕', desc: 'Terracotta Hindu temple' },
  { id: 'tetulia', name: 'Tetulia & Kanchenjunga View', districtId: 'panchagarh', category: 'Hills', emoji: '⛰️', desc: 'Glimpse of Himalayan peaks' },
];

export const SPOT_CATEGORIES = ['All', 'Beach', 'Hills', 'Nature', 'Heritage', 'Lake', 'Island', 'Wetland'];
