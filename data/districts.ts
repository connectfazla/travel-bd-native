export interface District {
  id: string;
  name: string;
  nameBn: string;
  division: string;
  lat: number;
  lng: number;
  tagline?: string;
}

export const DISTRICTS: District[] = [
  { id: 'dhaka', name: 'Dhaka', nameBn: 'ঢাকা', division: 'Dhaka', lat: 23.8103, lng: 90.4125, tagline: 'Capital & cultural heart' },
  { id: 'gazipur', name: 'Gazipur', nameBn: 'গাজীপুর', division: 'Dhaka', lat: 23.9958, lng: 90.4251 },
  { id: 'narayanganj', name: 'Narayanganj', nameBn: 'নারায়ণগঞ্জ', division: 'Dhaka', lat: 23.6238, lng: 90.5000 },
  { id: 'tangail', name: 'Tangail', nameBn: 'টাঙ্গাইল', division: 'Dhaka', lat: 24.2530, lng: 89.9199 },
  { id: 'kishoreganj', name: 'Kishoreganj', nameBn: 'কিশোরগঞ্জ', division: 'Dhaka', lat: 24.4336, lng: 90.7769 },
  { id: 'manikganj', name: 'Manikganj', nameBn: 'মানিকগঞ্জ', division: 'Dhaka', lat: 23.8644, lng: 90.0047 },
  { id: 'munshiganj', name: 'Munshiganj', nameBn: 'মুন্সিগঞ্জ', division: 'Dhaka', lat: 23.5418, lng: 90.5305 },
  { id: 'narsingdi', name: 'Narsingdi', nameBn: 'নরসিংদী', division: 'Dhaka', lat: 23.9211, lng: 90.7156 },
  { id: 'faridpur', name: 'Faridpur', nameBn: 'ফরিদপুর', division: 'Dhaka', lat: 23.6070, lng: 89.8429 },
  { id: 'madaripur', name: 'Madaripur', nameBn: 'মাদারীপুর', division: 'Dhaka', lat: 23.1641, lng: 90.1851 },
  { id: 'shariatpur', name: 'Shariatpur', nameBn: 'শরীয়তপুর', division: 'Dhaka', lat: 23.2414, lng: 90.4325 },
  { id: 'rajbari', name: 'Rajbari', nameBn: 'রাজবাড়ী', division: 'Dhaka', lat: 23.7362, lng: 89.7725 },
  { id: 'gopalganj', name: 'Gopalganj', nameBn: 'গোপালগঞ্জ', division: 'Dhaka', lat: 23.0050, lng: 89.8266 },

  { id: 'chittagong', name: 'Chittagong', nameBn: 'চট্টগ্রাম', division: 'Chittagong', lat: 22.3569, lng: 91.7832, tagline: 'Port & coastal beauty' },
  { id: 'coxsbazar', name: "Cox's Bazar", nameBn: "কক্সবাজার", division: 'Chittagong', lat: 21.4272, lng: 91.9833, tagline: "World's longest beach" },
  { id: 'bandarban', name: 'Bandarban', nameBn: 'বান্দরবান', division: 'Chittagong', lat: 22.1953, lng: 92.2183, tagline: 'Hill tracts & tribes' },
  { id: 'rangamati', name: 'Rangamati', nameBn: 'রাঙামাটি', division: 'Chittagong', lat: 22.7409, lng: 92.2965, tagline: 'Lake city' },
  { id: 'khagrachhari', name: 'Khagrachhari', nameBn: 'খাগড়াছড়ি', division: 'Chittagong', lat: 23.1900, lng: 91.9680 },
  { id: 'comilla', name: 'Comilla', nameBn: 'কুমিল্লা', division: 'Chittagong', lat: 23.4625, lng: 91.1999 },
  { id: 'feni', name: 'Feni', nameBn: 'ফেনী', division: 'Chittagong', lat: 23.0159, lng: 91.3976 },
  { id: 'noakhali', name: 'Noakhali', nameBn: 'নোয়াখালী', division: 'Chittagong', lat: 22.8269, lng: 91.0987 },
  { id: 'lakshmipur', name: 'Lakshmipur', nameBn: 'লক্ষ্মীপুর', division: 'Chittagong', lat: 22.9424, lng: 90.8286 },
  { id: 'chandpur', name: 'Chandpur', nameBn: 'চাঁদপুর', division: 'Chittagong', lat: 23.2332, lng: 90.6712 },
  { id: 'brahmanbaria', name: 'Brahmanbaria', nameBn: 'ব্রাহ্মণবাড়িয়া', division: 'Chittagong', lat: 23.9571, lng: 91.1119 },

  { id: 'sylhet', name: 'Sylhet', nameBn: 'সিলেট', division: 'Sylhet', lat: 24.8949, lng: 91.8687, tagline: 'Tea gardens & shrines' },
  { id: 'sunamganj', name: 'Sunamganj', nameBn: 'সুনামগঞ্জ', division: 'Sylhet', lat: 25.0658, lng: 91.3950 },
  { id: 'moulvibazar', name: 'Moulvibazar', nameBn: 'মৌলভীবাজার', division: 'Sylhet', lat: 24.4834, lng: 91.7459 },
  { id: 'habiganj', name: 'Habiganj', nameBn: 'হবিগঞ্জ', division: 'Sylhet', lat: 24.3745, lng: 91.4139 },

  { id: 'rajshahi', name: 'Rajshahi', nameBn: 'রাজশাহী', division: 'Rajshahi', lat: 24.3745, lng: 88.6042, tagline: 'Silk & mango city' },
  { id: 'bogra', name: 'Bogra', nameBn: 'বগুড়া', division: 'Rajshahi', lat: 24.8949, lng: 89.3680 },
  { id: 'pabna', name: 'Pabna', nameBn: 'পাবনা', division: 'Rajshahi', lat: 24.0061, lng: 89.2332 },
  { id: 'naogaon', name: 'Naogaon', nameBn: 'নওগাঁ', division: 'Rajshahi', lat: 24.8000, lng: 88.9272 },
  { id: 'natore', name: 'Natore', nameBn: 'নাটোর', division: 'Rajshahi', lat: 24.4247, lng: 88.9746 },
  { id: 'sirajganj', name: 'Sirajganj', nameBn: 'সিরাজগঞ্জ', division: 'Rajshahi', lat: 24.4533, lng: 89.7000 },
  { id: 'joypurhat', name: 'Joypurhat', nameBn: 'জয়পুরহাট', division: 'Rajshahi', lat: 25.0947, lng: 89.0227 },
  { id: 'chapainawabganj', name: 'Chapainawabganj', nameBn: 'চাঁপাইনবাবগঞ্জ', division: 'Rajshahi', lat: 24.5965, lng: 88.2776 },

  { id: 'khulna', name: 'Khulna', nameBn: 'খুলনা', division: 'Khulna', lat: 22.8456, lng: 89.5403, tagline: 'Gateway to Sundarbans' },
  { id: 'jessore', name: 'Jessore', nameBn: 'যশোর', division: 'Khulna', lat: 23.1701, lng: 89.2144 },
  { id: 'bagerhat', name: 'Bagerhat', nameBn: 'বাগেরহাট', division: 'Khulna', lat: 22.6515, lng: 89.7860 },
  { id: 'satkhira', name: 'Satkhira', nameBn: 'সাতক্ষীরা', division: 'Khulna', lat: 22.7185, lng: 89.0705 },
  { id: 'kushtia', name: 'Kushtia', nameBn: 'কুষ্টিয়া', division: 'Khulna', lat: 23.9013, lng: 89.1207 },
  { id: 'chuadanga', name: 'Chuadanga', nameBn: 'চুয়াডাঙ্গা', division: 'Khulna', lat: 23.6402, lng: 88.8419 },
  { id: 'meherpur', name: 'Meherpur', nameBn: 'মেহেরপুর', division: 'Khulna', lat: 23.7621, lng: 88.6318 },
  { id: 'jhenaidah', name: 'Jhenaidah', nameBn: 'ঝিনাইদহ', division: 'Khulna', lat: 23.5449, lng: 89.1726 },
  { id: 'magura', name: 'Magura', nameBn: 'মাগুরা', division: 'Khulna', lat: 23.4894, lng: 89.4197 },
  { id: 'narail', name: 'Narail', nameBn: 'নড়াইল', division: 'Khulna', lat: 23.1728, lng: 89.5127 },

  { id: 'barishal', name: 'Barishal', nameBn: 'বরিশাল', division: 'Barishal', lat: 22.7010, lng: 90.3535, tagline: 'Venice of Bengal' },
  { id: 'bhola', name: 'Bhola', nameBn: 'ভোলা', division: 'Barishal', lat: 22.5843, lng: 90.6521 },
  { id: 'patuakhali', name: 'Patuakhali', nameBn: 'পটুয়াখালী', division: 'Barishal', lat: 22.3596, lng: 90.3296 },
  { id: 'pirojpur', name: 'Pirojpur', nameBn: 'পিরোজপুর', division: 'Barishal', lat: 22.5790, lng: 89.9759 },
  { id: 'jhalokati', name: 'Jhalokati', nameBn: 'ঝালকাঠি', division: 'Barishal', lat: 22.6406, lng: 90.1987 },
  { id: 'barguna', name: 'Barguna', nameBn: 'বরগুনা', division: 'Barishal', lat: 22.0953, lng: 90.1121 },

  { id: 'mymensingh', name: 'Mymensingh', nameBn: 'ময়মনসিংহ', division: 'Mymensingh', lat: 24.7471, lng: 90.4203 },
  { id: 'netrokona', name: 'Netrokona', nameBn: 'নেত্রকোনা', division: 'Mymensingh', lat: 24.8754, lng: 90.7272 },
  { id: 'sherpur', name: 'Sherpur', nameBn: 'শেরপুর', division: 'Mymensingh', lat: 25.0204, lng: 90.0152 },
  { id: 'jamalpur', name: 'Jamalpur', nameBn: 'জামালপুর', division: 'Mymensingh', lat: 24.9375, lng: 89.9372 },

  { id: 'rangpur', name: 'Rangpur', nameBn: 'রংপুর', division: 'Rangpur', lat: 25.7439, lng: 89.2752 },
  { id: 'dinajpur', name: 'Dinajpur', nameBn: 'দিনাজপুর', division: 'Rangpur', lat: 25.6217, lng: 88.6410 },
  { id: 'thakurgaon', name: 'Thakurgaon', nameBn: 'ঠাকুরগাঁও', division: 'Rangpur', lat: 26.0414, lng: 88.4633 },
  { id: 'panchagarh', name: 'Panchagarh', nameBn: 'পঞ্চগড়', division: 'Rangpur', lat: 26.3411, lng: 88.5541 },
  { id: 'nilphamari', name: 'Nilphamari', nameBn: 'নীলফামারী', division: 'Rangpur', lat: 25.9608, lng: 88.7386 },
  { id: 'lalmonirhat', name: 'Lalmonirhat', nameBn: 'লালমনিরহাট', division: 'Rangpur', lat: 25.9917, lng: 89.2842 },
  { id: 'kurigram', name: 'Kurigram', nameBn: 'কুড়িগ্রাম', division: 'Rangpur', lat: 25.8050, lng: 89.6364 },
  { id: 'gaibandha', name: 'Gaibandha', nameBn: 'গাইবান্ধা', division: 'Rangpur', lat: 25.3280, lng: 89.5241 },
];

export const NAME_TO_ID: Record<string, string> = {
  bagerhat: 'bagerhat', bandarban: 'bandarban', barguna: 'barguna',
  barisal: 'barishal', barishal: 'barishal', bhola: 'bhola', bogra: 'bogra',
  brahamanbaria: 'brahmanbaria', brahmanbaria: 'brahmanbaria',
  chandpur: 'chandpur', chittagong: 'chittagong', chuadanga: 'chuadanga',
  comilla: 'comilla', "cox's bazar": 'coxsbazar', 'coxs bazar': 'coxsbazar',
  dhaka: 'dhaka', dinajpur: 'dinajpur', faridpur: 'faridpur', feni: 'feni',
  gaibandha: 'gaibandha', gazipur: 'gazipur', gopalganj: 'gopalganj',
  habiganj: 'habiganj', jamalpur: 'jamalpur', jessore: 'jessore',
  jhalokati: 'jhalokati', jhenaidah: 'jhenaidah', joypurhat: 'joypurhat',
  khagrachhari: 'khagrachhari', khulna: 'khulna', kishoreganj: 'kishoreganj',
  kurigram: 'kurigram', kushtia: 'kushtia', lakshmipur: 'lakshmipur',
  lalmonirhat: 'lalmonirhat', madaripur: 'madaripur', magura: 'magura',
  manikganj: 'manikganj', maulvibazar: 'moulvibazar', moulvibazar: 'moulvibazar',
  meherpur: 'meherpur', munshiganj: 'munshiganj', mymensingh: 'mymensingh',
  naogaon: 'naogaon', narail: 'narail', narayanganj: 'narayanganj',
  narsingdi: 'narsingdi', natore: 'natore', nawabganj: 'chapainawabganj',
  chapainawabganj: 'chapainawabganj', netrakona: 'netrokona', netrokona: 'netrokona',
  nilphamari: 'nilphamari', noakhali: 'noakhali', pabna: 'pabna',
  panchagarh: 'panchagarh', patuakhali: 'patuakhali', pirojpur: 'pirojpur',
  rajbari: 'rajbari', rajshahi: 'rajshahi', rangamati: 'rangamati',
  rangpur: 'rangpur', satkhira: 'satkhira', shariatpur: 'shariatpur',
  sherpur: 'sherpur', sirajganj: 'sirajganj', sunamganj: 'sunamganj',
  sylhet: 'sylhet', tangail: 'tangail', thakurgaon: 'thakurgaon',
};

export const DIVISIONS = ['All', 'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Mymensingh', 'Rangpur'];
