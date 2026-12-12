const POPULAR_INGREDIENTS = [
  "telur",
  "nasi",
  "ayam",
  "bawang putih",
  "bawang merah",
  "kecap manis",
  "tahu",
  "tempe",
  "mie instan",
  "wortel",
  "kentang",
  "tomat",
  "cabai",
  "daun bawang",
  "roti tawar",
  "keju",
  "susu",
  "sosis",
  "pisang",
  "tepung terigu",
  "bayam",
  "sawi",
  "udang",
  "saus tiram"
];

const INGREDIENT_ALIASES = {
  cabe: "cabai",
  "cabe rawit": "cabai",
  "cabai rawit": "cabai",
  "cabai merah": "cabai",
  mi: "mie instan",
  mie: "mie instan",
  indomie: "mie instan",
  kecap: "kecap manis",
  terigu: "tepung terigu",
  tepung: "tepung terigu",
  roti: "roti tawar",
  "daging ayam": "ayam",
  "dada ayam": "ayam",
  "susu cair": "susu",
  "susu uht": "susu",
  margarin: "mentega",
  bawang: "bawang putih"
};

const PRESETS = {
  kos: ["telur", "nasi", "mie instan", "kecap manis", "bawang putih", "bawang merah", "cabai", "sosis"],
  sarapan: ["roti tawar", "telur", "keju", "susu", "pisang", "mentega"],
  sayur: ["tahu", "tempe", "wortel", "bayam", "bawang merah", "bawang putih", "cabai", "kecap manis"]
};

const RECIPES = [
  {
    id: "nasi-goreng-kampung",
    name: "Nasi Goreng Kampung Praktis",
    category: "Makan Utama",
    time: 15,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍳",
    bannerBg: "linear-gradient(135deg, #FFE6D5 0%, #FFD0B5 100%)",
    description:
      "Solusi paling ampuh memanfaatkan nasi sisa semalam agar tetap nikmat dan mengenyangkan.",
    ingredients: [
      { key: "nasi", label: "Nasi putih (lebih enak nasi sisa dingin)", amount: "2 piring" },
      { key: "telur", label: "Telur ayam", amount: "2 butir" },
      { key: "bawang merah", label: "Bawang merah, iris tipis", amount: "3 siung" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "2 siung" },
      { key: "cabai", label: "Cabai rawit/merah", amount: "3 buah" },
      { key: "kecap manis", label: "Kecap manis", amount: "2 sdm" }
    ],
    steps: [
      "Panaskan sedikit minyak, tumis bawang merah, bawang putih, dan cabai hingga harum.",
      "Sisihkan bumbu ke pinggir wajan, masukkan telur lalu orak-arik sampai matang.",
      "Masukkan nasi putih, aduk rata dengan api sedang-besar agar tidak menggumpal.",
      "Tuangkan kecap manis, tambahkan garam dan merica secukupnya, lalu aduk hingga merata dan berasap."
    ],
    zeroWasteTip:
      "Nasi sisa kemarin justru paling cocok untuk nasi goreng karena teksturnya lebih kering dan tidak lembek."
  },
  {
    id: "orak-arik-telur-sayur",
    name: "Orak-Arik Telur Sayur Hemat",
    category: "Sarapan",
    time: 10,
    servings: "1-2 porsi",
    difficulty: "Mudah",
    emoji: "🥕",
    bannerBg: "linear-gradient(135deg, #FFF1C9 0%, #FFE09A 100%)",
    description:
      "Sarapan cepat kaya protein dan serat dengan potongan sayur sisa di kulkas.",
    ingredients: [
      { key: "telur", label: "Telur ayam", amount: "2 butir" },
      { key: "wortel", label: "Wortel, parut atau potong korek api", amount: "1 buah" },
      { key: "kol", label: "Kol/kubis, iris tipis", amount: "2 lembar" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "2 siung" },
      { key: "daun bawang", label: "Daun bawang, iris", amount: "1 batang" },
      { key: "kecap manis", label: "Kecap manis / saus tiram", amount: "1 sdm" }
    ],
    steps: [
      "Tumis bawang putih hingga wangi dengan 1 sdm minyak.",
      "Masukkan wortel dan kol, tumis sebentar sampai agak layu.",
      "Tuang kocokan telur, diamkan 10 detik lalu orak-arik perlahan.",
      "Tambahkan kecap manis, sejumput garam, merica, dan daun bawang. Aduk sebentar lalu angkat."
    ],
    zeroWasteTip:
      "Potongan kecil wortel atau kol sisa sup kemarin bisa langsung masuk ke orak-arik ini!"
  },
  {
    id: "mie-goreng-tektek",
    name: "Mie Goreng Tek-Tek Rumahan",
    category: "Makan Utama",
    time: 15,
    servings: "1 porsi",
    difficulty: "Mudah",
    emoji: "🍜",
    bannerBg: "linear-gradient(135deg, #FCE3D2 0%, #F7C5A8 100%)",
    description:
      "Upgrade mie instan biasa jadi hidangan ala abang gerobak dengan sayuran segar.",
    ingredients: [
      { key: "mie instan", label: "Mie instan (goreng/kuah)", amount: "1 bungkus" },
      { key: "telur", label: "Telur ayam", amount: "1 butir" },
      { key: "sawi", label: "Sawi hijau, potong-potong", amount: "3 lembar" },
      { key: "bawang putih", label: "Bawang putih, geprek", amount: "1 siung" },
      { key: "tomat", label: "Tomat, potong dadu", amount: "1/2 buah" },
      { key: "kecap manis", label: "Kecap manis", amount: "1 sdm" }
    ],
    steps: [
      "Rebus mie setengah matang, tiriskan.",
      "Tumis bawang putih hingga harum, lalu orak-arik telur di wajan yang sama.",
      "Masukkan sawi dan tomat, aduk cepat hingga sawi mulai layu.",
      "Masukkan mie, bumbu bawaan, dan kecap manis. Aduk rata selama 1-2 menit lalu sajikan."
    ],
    zeroWasteTip:
      "Batang sawi yang sering dibuang tetap renyah dan enak jika diiris tipis dan ditumis lebih dulu."
  },
  {
    id: "roti-panggang-keju-telur",
    name: "Roti Panggang Telur Keju",
    category: "Sarapan",
    time: 10,
    servings: "2 potong",
    difficulty: "Mudah",
    emoji: "🥪",
    bannerBg: "linear-gradient(135deg, #FFF3D1 0%, #FBD98C 100%)",
    description:
      "Menu sarapan gurih yang renyah di luar dan lembut lumer di dalam, cocok untuk roti yang hampir kedaluwarsa.",
    ingredients: [
      { key: "roti tawar", label: "Roti tawar", amount: "2 lembar" },
      { key: "telur", label: "Telur ayam", amount: "1 butir" },
      { key: "susu", label: "Susu cair UHT", amount: "3 sdm" },
      { key: "keju", label: "Keju slice atau parut", amount: "1 lembar / 30 gr" },
      { key: "mentega", label: "Mentega / margarin", amount: "1 sdm" }
    ],
    steps: [
      "Kocok telur bersama susu dan sedikit garam.",
      "Selipkan keju di antara 2 lembar roti tawar seperti sandwich.",
      "Celupkan kedua sisi roti sebentar ke dalam campuran telur-susu.",
      "Panaskan mentega di teflon dengan api kecil, panggang kedua sisi roti hingga keemasan dan keju meleleh."
    ],
    zeroWasteTip:
      "Roti tawar yang sudah agak kering tetap lembut lagi setelah dicelup campuran telur dan susu."
  },
  {
    id: "tempe-orek-manis-pedas",
    name: "Tempe Orek Manis Pedas",
    category: "Makan Utama",
    time: 15,
    servings: "3 porsi",
    difficulty: "Mudah",
    emoji: "🍛",
    bannerBg: "linear-gradient(135deg, #F5DFC8 0%, #E7BF98 100%)",
    description:
      "Lauk tahan lama dan ekonomis yang cocok disantap dengan nasi hangat kapan saja.",
    ingredients: [
      { key: "tempe", label: "Tempe, potong dadu kecil", amount: "1 papan" },
      { key: "bawang merah", label: "Bawang merah, iris", amount: "4 siung" },
      { key: "bawang putih", label: "Bawang putih, iris", amount: "2 siung" },
      { key: "cabai", label: "Cabai merah/rawit, iris serong", amount: "4 buah" },
      { key: "kecap manis", label: "Kecap manis", amount: "3 sdm" }
    ],
    steps: [
      "Goreng potongan tempe setengah kering atau hingga kecokelatan, tiriskan.",
      "Tumis bawang merah, bawang putih, dan cabai sampai harum.",
      "Tambahkan 3 sdm air, kecap manis, dan sedikit garam.",
      "Masukkan tempe goreng, aduk cepat hingga bumbu meresap dan mengental."
    ],
    zeroWasteTip:
      "Tempe orek kering bisa bertahan 2-3 hari di wadah tertutup sebagai stok lauk praktis."
  },
  {
    id: "tahu-crispy-cabai-garam",
    name: "Tahu Crispy Cabai Garam",
    category: "Camilan",
    time: 15,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🌶️",
    bannerBg: "linear-gradient(135deg, #FFE1D8 0%, #F7B8A6 100%)",
    description:
      "Camilan renyah gurih pedas yang juga cocok dijadikan lauk pendamping nasi.",
    ingredients: [
      { key: "tahu", label: "Tahu putih, potong dadu", amount: "4 buah" },
      { key: "tepung terigu", label: "Tepung terigu serbaguna", amount: "4 sdm" },
      { key: "bawang putih", label: "Bawang putih, cincang halus", amount: "4 siung" },
      { key: "cabai", label: "Cabai rawit, iris kecil", amount: "5 buah" },
      { key: "daun bawang", label: "Daun bawang, iris halus", amount: "1 batang" }
    ],
    steps: [
      "Baluri potongan tahu dengan tepung terigu yang sudah diberi sedikit garam dan merica.",
      "Goreng tahu dalam minyak panas hingga garing dan keemasan, lalu tiriskan.",
      "Dengan sedikit sisa minyak, tumis bawang putih hingga kekuningan, masukkan cabai dan daun bawang.",
      "Matikan api, masukkan tahu crispy ke wajan dan aduk rata."
    ],
    zeroWasteTip:
      "Daun bawang bagian putih maupun hijau sama-sama harum untuk tumisan cabai garam."
  },
  {
    id: "sup-ayam-wortel-kentang",
    name: "Sup Ayam Wortel Kentang Hangat",
    category: "Sup & Berkuah",
    time: 30,
    servings: "3 porsi",
    difficulty: "Mudah",
    emoji: "🍲",
    bannerBg: "linear-gradient(135deg, #DFF3E8 0%, #BBE4CE 100%)",
    description:
      "Kuah bening hangat yang menyehatkan untuk menghabiskan stok wortel dan kentang di dapur.",
    ingredients: [
      { key: "ayam", label: "Daging ayam, potong kecil", amount: "250 gr" },
      { key: "wortel", label: "Wortel, potong bulat", amount: "2 buah" },
      { key: "kentang", label: "Kentang, potong dadu", amount: "2 buah" },
      { key: "bawang putih", label: "Bawang putih, geprek", amount: "3 siung" },
      { key: "daun bawang", label: "Daun bawang, potong 2 cm", amount: "1 batang" }
    ],
    steps: [
      "Rebus ayam dengan 800 ml air hingga mendidih, buang buih kotoran di permukaan.",
      "Tumis bawang putih sebentar dengan sedikit minyak, lalu masukkan ke dalam panci rebusan.",
      "Masukkan wortel dan kentang, masak sekitar 12-15 menit sampai empuk.",
      "Bumbui dengan garam, merica, dan kaldu secukupnya. Taburkan daun bawang sebelum disajikan."
    ],
    zeroWasteTip:
      "Tulang ayam atau bagian sayap tetap menghasilkan kaldu gurih alami tanpa penyedap berlebihan."
  },
  {
    id: "ayam-kecap-bawang-bombai",
    name: "Ayam Kecap Bawang Bombai",
    category: "Makan Utama",
    time: 25,
    servings: "3 porsi",
    difficulty: "Menengah",
    emoji: "🍗",
    bannerBg: "linear-gradient(135deg, #F8DFC9 0%, #EAB892 100%)",
    description:
      "Menu klasik rumahan dengan kuah kecap kental yang disukai semua orang.",
    ingredients: [
      { key: "ayam", label: "Potongan ayam", amount: "350 gr" },
      { key: "kecap manis", label: "Kecap manis", amount: "4 sdm" },
      { key: "bawang bombai", label: "Bawang bombai, iris", amount: "1/2 buah" },
      { key: "bawang putih", label: "Bawang putih, memarkan", amount: "3 siung" },
      { key: "tomat", label: "Tomat, potong-potong", amount: "1 buah" }
    ],
    steps: [
      "Lumuri ayam dengan sedikit garam dan goreng setengah matang agar bagian luar terkunci.",
      "Tumis bawang putih dan separuh bawang bombai hingga harum.",
      "Masukkan ayam, kecap manis, tomat, dan 150 ml air. Masak dengan api kecil hingga kuah menyusut.",
      "Masukkan sisa bawang bombai sesaat sebelum diangkat agar masih terasa renyah."
    ],
    zeroWasteTip:
      "Tomat yang sudah terlalu matang dan lembek sangat bagus untuk menambah rasa asam segar alami di kuah kecap."
  },
  {
    id: "omelet-mie-keju",
    name: "Omelet Mie Sosis (Martabak Mie)",
    category: "Sarapan",
    time: 12,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍕",
    bannerBg: "linear-gradient(135deg, #FFE8C2 0%, #FFD08A 100%)",
    description:
      "Kreasi mie instan dan telur berbentuk pizza gurih yang praktis untuk sarapan atau bekal.",
    ingredients: [
      { key: "mie instan", label: "Mie instan, rebus & tiriskan", amount: "1 bungkus" },
      { key: "telur", label: "Telur ayam", amount: "2 butir" },
      { key: "sosis", label: "Sosis, iris tipis", amount: "2 buah" },
      { key: "daun bawang", label: "Daun bawang, iris", amount: "1 batang" },
      { key: "keju", label: "Keju parut (opsional)", amount: "30 gr" }
    ],
    steps: [
      "Campurkan mie yang sudah direbus dengan telur kocok, bumbu mie, irisan sosis, dan daun bawang.",
      "Panaskan sedikit minyak atau mentega di teflon.",
      "Tuang adonan mie, ratakan, taburi keju di atasnya, lalu masak dengan api kecil dan tutup teflon.",
      "Balik omelet setelah bagian bawah kecokelatan, masak hingga matang merata."
    ],
    zeroWasteTip:
      "Kamu bisa menyelipkan sisa potongan sayur atau sosis setengah batang ke dalam adonan telur."
  },
  {
    id: "tumis-bayam-bawang-putih",
    name: "Tumis Bayam Bawang Putih",
    category: "Makan Utama",
    time: 10,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🥬",
    bannerBg: "linear-gradient(135deg, #DDF4E4 0%, #B3E5C3 100%)",
    description:
      "Sayuran hijau kilat di bawah 10 menit dengan aroma bawang putih yang menggugah selera.",
    ingredients: [
      { key: "bayam", label: "Bayam segar, siangi", amount: "1 ikat" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "3 siung" },
      { key: "bawang merah", label: "Bawang merah, iris", amount: "2 siung" },
      { key: "cabai", label: "Cabai merah, iris serong", amount: "2 buah" },
      { key: "saus tiram", label: "Saus tiram", amount: "1 sdm" }
    ],
    steps: [
      "Tumis bawang putih, bawang merah, dan cabai hingga harum.",
      "Masukkan bayam dan 2 sdm air, besarkan api sedikit.",
      "Tambahkan saus tiram dan sejumput gula/garam, aduk cepat selama 1-2 menit saja agar bayam tetap hijau segar."
    ],
    zeroWasteTip:
      "Masak bayam secukupnya untuk sekali makan agar nutrisinya terjaga dan tidak bersisa."
  },
  {
    id: "tumis-tahu-tempe-kecap",
    name: "Tumis Tahu Tempe Kecap",
    category: "Makan Utama",
    time: 15,
    servings: "3 porsi",
    difficulty: "Mudah",
    emoji: "🥢",
    bannerBg: "linear-gradient(135deg, #F3E2CE 0%, #E0C19E 100%)",
    description:
      "Kombinasi dua sumber protein nabati paling populer yang murah, sehat, dan anti mubazir.",
    ingredients: [
      { key: "tahu", label: "Tahu, potong dadu", amount: "3 buah" },
      { key: "tempe", label: "Tempe, potong dadu", amount: "1/2 papan" },
      { key: "bawang merah", label: "Bawang merah, iris", amount: "3 siung" },
      { key: "bawang putih", label: "Bawang putih, iris", amount: "2 siung" },
      { key: "cabai", label: "Cabai, iris serong", amount: "3 buah" },
      { key: "kecap manis", label: "Kecap manis", amount: "2 sdm" }
    ],
    steps: [
      "Goreng tahu dan tempe sebentar sampai berkulit agar tidak hancur saat ditumis.",
      "Tumis bawang merah, bawang putih, dan cabai hingga layu.",
      "Masukkan tahu, tempe, kecap manis, dan sedikit air. Masak sampai bumbu meresap."
    ],
    zeroWasteTip:
      "Cocok untuk menghabiskan sisa separuh papan tempe dan beberapa potong tahu sekaligus."
  },
  {
    id: "perkedel-kentang-sosis",
    name: "Perkedel Kentang Sosis",
    category: "Camilan",
    time: 25,
    servings: "8 buah",
    difficulty: "Menengah",
    emoji: "🥔",
    bannerBg: "linear-gradient(135deg, #F9ECCD 0%, #EED092 100%)",
    description:
      "Camilan lembut gurih dari kentang tumbuk dan potongan sosis, enak dimakan hangat.",
    ingredients: [
      { key: "kentang", label: "Kentang, kupas & potong", amount: "3 buah" },
      { key: "telur", label: "Telur (kocok untuk celupan)", amount: "1 butir" },
      { key: "sosis", label: "Sosis, potong dadu kecil", amount: "2 buah" },
      { key: "bawang putih", label: "Bawang putih, haluskan", amount: "2 siung" },
      { key: "daun bawang", label: "Daun bawang, iris halus", amount: "1 batang" }
    ],
    steps: [
      "Goreng atau kukus kentang hingga empuk, lalu haluskan selagi hangat.",
      "Campurkan kentang halus dengan bawang putih, irisan sosis, daun bawang, garam, dan merica.",
      "Bentuk bulat pipih sesuai selera.",
      "Celupkan ke dalam kocokan telur lalu goreng hingga kuning kecokelatan."
    ],
    zeroWasteTip:
      "Mengukus kentang bisa menghemat minyak goreng dan membuat adonan perkedel lebih ringan."
  },
  {
    id: "nasi-ayam-teriyaki-simpel",
    name: "Rice Bowl Ayam Teriyaki Simpel",
    category: "Makan Utama",
    time: 20,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍱",
    bannerBg: "linear-gradient(135deg, #FBE2D0 0%, #F1BC9B 100%)",
    description:
      "Rice bowl ala restoran Jepang yang bisa dibuat di dapur kos hanya dengan saus rumahan.",
    ingredients: [
      { key: "ayam", label: "Fillet ayam, potong dadu", amount: "250 gr" },
      { key: "nasi", label: "Nasi putih hangat", amount: "2 piring" },
      { key: "saus tiram", label: "Saus tiram", amount: "2 sdm" },
      { key: "kecap manis", label: "Kecap manis", amount: "2 sdm" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "2 siung" },
      { key: "bawang bombai", label: "Bawang bombai, iris", amount: "1/2 buah" }
    ],
    steps: [
      "Marinasi potongan ayam dengan saus tiram, kecap manis, dan bawang putih selama 10 menit.",
      "Tumis ayam di wajan dengan sedikit minyak hingga berubah warna dan matang.",
      "Masukkan irisan bawang bombai dan 3 sdm air, masak hingga saus mengental.",
      "Sajikan di atas mangkuk nasi hangat."
    ],
    zeroWasteTip:
      "Sisa bumbu marinasi di mangkuk jangan dibuang—tuangkan langsung ke wajan saat memasak!"
  },
  {
    id: "sup-telur-tomat",
    name: "Sup Telur Tomat (5 Menit)",
    category: "Sup & Berkuah",
    time: 10,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍅",
    bannerBg: "linear-gradient(135deg, #FFE0DB 0%, #FBB5AA 100%)",
    description:
      "Sup rumahan hangat dengan kuah segar asam gurih dan serabut telur lembut.",
    ingredients: [
      { key: "telur", label: "Telur ayam, kocok lepas", amount: "2 butir" },
      { key: "tomat", label: "Tomat matang, potong dadu", amount: "2 buah" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "2 siung" },
      { key: "daun bawang", label: "Daun bawang, iris", amount: "1 batang" }
    ],
    steps: [
      "Tumis bawang putih dan tomat di panci hingga tomat melunak dan mengeluarkan sari.",
      "Tuangkan 500 ml air, didihkan, lalu bumbui dengan garam, sedikit gula, dan merica.",
      "Kecilkan api, tuangkan kocokan telur secara perlahan sambil diaduk memutar agar membentuk serabut.",
      "Taburkan daun bawang lalu matikan api."
    ],
    zeroWasteTip:
      "Sangat cocok untuk menyelamatkan tomat yang sudah mulai keriput atau terlalu matang!"
  },
  {
    id: "pisang-goreng-crispy-keju",
    name: "Pisang Crispy Keju Susu",
    category: "Camilan",
    time: 15,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍌",
    bannerBg: "linear-gradient(135deg, #FFF3BD 0%, #FFE07D 100%)",
    description:
      "Cara nikmat mengolah pisang matang di meja makan menjadi camilan sore renyah.",
    ingredients: [
      { key: "pisang", label: "Pisang matang (kepok/raja/ambon)", amount: "3 buah" },
      { key: "tepung terigu", label: "Tepung terigu", amount: "5 sdm" },
      { key: "keju", label: "Keju parut", amount: "30 gr" },
      { key: "susu", label: "Susu kental manis / susu cair", amount: "2 sdm" }
    ],
    steps: [
      "Campur tepung terigu dengan sedikit garam, gula, dan air secukupnya hingga jadi adonan kental.",
      "Potong pisang memanjang atau serong, celupkan ke adonan tepung.",
      "Goreng di minyak panas sampai kuning keemasan dan renyah.",
      "Sajikan hangat dengan topping susu dan parutan keju."
    ],
    zeroWasteTip:
      "Pisang yang kulitnya mulai berbintik cokelat justru rasanya jauh lebih manis alami."
  },
  {
    id: "smoothie-pisang-susu",
    name: "Smoothie Pisang Susu Dingin",
    category: "Minuman & Dessert",
    time: 5,
    servings: "1 gelas",
    difficulty: "Mudah",
    emoji: "🥤",
    bannerBg: "linear-gradient(135deg, #FEF4D7 0%, #F6DF9F 100%)",
    description:
      "Minuman creamy penyegar tenggorokan dan pengganjal lapar sehat dalam 5 menit.",
    ingredients: [
      { key: "pisang", label: "Pisang matang (lebih nikmat beku)", amount: "2 buah" },
      { key: "susu", label: "Susu cair dingin", amount: "200 ml" },
      { key: "madu", label: "Madu / gula secukupnya", amount: "1 sdm" }
    ],
    steps: [
      "Kupas pisang dan potong menjadi beberapa bagian.",
      "Masukkan pisang, susu cair, madu, dan es batu ke dalam blender.",
      "Blender hingga halus dan creamy, lalu tuang ke gelas saji."
    ],
    zeroWasteTip:
      "Jika punya pisang terlalu matang yang belum sempat dimakan, kupas, potong, dan bekukan di freezer untuk bahan smoothie!"
  },
  {
    id: "udang-saus-tomat-pedas",
    name: "Udang Tumis Tomat Pedas Manis",
    category: "Makan Utama",
    time: 20,
    servings: "2 porsi",
    difficulty: "Menengah",
    emoji: "🍤",
    bannerBg: "linear-gradient(135deg, #FFE1D6 0%, #FBB6A1 100%)",
    description:
      "Menu spesial berprotein tinggi dengan bumbu tumis segar tanpa perlu saus botolan mahal.",
    ingredients: [
      { key: "udang", label: "Udang kupas bersih", amount: "250 gr" },
      { key: "tomat", label: "Tomat matang, cincang halus", amount: "2 buah" },
      { key: "cabai", label: "Cabai merah/rawit, iris", amount: "4 buah" },
      { key: "bawang putih", label: "Bawang putih, cincang", amount: "3 siung" },
      { key: "bawang bombai", label: "Bawang bombai, iris", amount: "1/2 buah" },
      { key: "kecap manis", label: "Kecap manis", amount: "1 sdm" }
    ],
    steps: [
      "Tumis bawang putih, bawang bombai, dan cabai sampai harum.",
      "Masukkan tomat cincang, aduk sampai hancur menjadi saus kental.",
      "Masukkan udang, kecap manis, garam, dan sedikit gula.",
      "Masak 3-4 menit saja sampai udang berubah warna kemerahan dan matang sempurna."
    ],
    zeroWasteTip:
      "Jangan membuang kepala/kulit udang—bisa direbus sebentar untuk dijadikan kaldu kuah mie atau sup!"
  },
  {
    id: "roti-pisang-karamel",
    name: "Roti Pisang Panggang Karamel",
    category: "Minuman & Dessert",
    time: 10,
    servings: "2 porsi",
    difficulty: "Mudah",
    emoji: "🍮",
    bannerBg: "linear-gradient(135deg, #FBEAD2 0%, #F2CA99 100%)",
    description:
      "Dessert hangat manis legit dari kombinasi roti tawar, pisang, dan mentega karamel.",
    ingredients: [
      { key: "roti tawar", label: "Roti tawar, potong dadu atau utuh", amount: "2 lembar" },
      { key: "pisang", label: "Pisang matang, iris serong", amount: "2 buah" },
      { key: "mentega", label: "Mentega / margarin", amount: "1 sdm" },
      { key: "susu", label: "Susu cair", amount: "4 sdm" }
    ],
    steps: [
      "Lelehkan mentega di teflon, masukkan irisan pisang dan masak hingga sedikit kecokelatan.",
      "Panggang roti tawar di sisi teflon yang sama hingga agak kering.",
      "Siram perlahan dengan susu cair dan sedikit gula/madu, tata pisang hangat di atas roti lalu sajikan."
    ],
    zeroWasteTip:
      "Bagian pinggiran roti tawar yang sering disisihkan tetap enak dipakai untuk dessert panggang ini."
  }
];

const SAAS_PLANS = [
  {
    id: "pro-monthly",
    name: "WhatToCook Pro — Bulanan",
    badge: "Paling Populer",
    price: 15000,
    period: "/ bulan",
    type: "Langganan SaaS",
    description:
      "Untuk anak kos & keluarga yang ingin meal planner mingguan otomatis dan bebas batas.",
    features: [
      "Meal Planner mingguan otomatis dari stok kulkas",
      "Ekspor Daftar Belanja ke PDF / WhatsApp",
      "Filter nutrisi & kalkulator takaran porsi otomatis",
      "Simpan resep favorit tanpa batas"
    ]
  },
  {
    id: "ebook-mealprep",
    name: "E-Book & Template Meal Prep",
    badge: "Produk Digital",
    price: 25000,
    period: "sekali beli",
    type: "Produk Digital",
    description:
      "Panduan digital 50 resep hemat anak kos + template spreadsheet kontrol belanja anti food-waste.",
    features: [
      "PDF 50 Resep Hemat & Cepat (< 15 menit)",
      "Template Meal Prep & Budget Belanja Mingguan",
      "Panduan penyimpanan sayur/lauk agar awet 2x lebih lama",
      "Akses link unduhan digital permanen"
    ]
  },
  {
    id: "pro-yearly",
    name: "WhatToCook Pro — Tahunan",
    badge: "Hemat 72%",
    price: 49000,
    period: "/ tahun",
    type: "Langganan + E-Book",
    description:
      "Akses penuh seluruh fitur WhatToCook Pro selama 12 bulan plus bonus paket E-Book digital.",
    features: [
      "Semua fitur WhatToCook Pro selama 1 tahun penuh",
      "Bonus E-Book & Template Meal Prep (senilai Rp 25.000)",
      "Prioritas permintaan resep baru setiap minggu",
      "Tanpa perpanjangan otomatis yang mengejutkan"
    ]
  }
];

const PAYMENT_METHODS = [
  {
    id: "qris-tim",
    label: "QRIS Milik Tim (Mode Demo)",
    accountTitle: "[QRIS PLACEHOLDER — MODE DEMO]",
    accountNumber: "[SCAN QRIS TIM ASLI DI SINI]",
    accountOwner: "[NAMA MERCHANTS / TIM WHATTOCOOK]",
    instructions: [
      "Buka aplikasi e-wallet atau mobile banking pilihanmu (dalam mode demo, jangan transfer uang sungguhan).",
      "Pada versi produksi, bagian ini menampilkan gambar [QRIS] resmi milik tim.",
      "Masukkan nominal tepat sesuai Total Pembayaran di ringkasan pesanan.",
      "Setelah selesai, unggah nama file bukti bayar atau konfirmasi lewat formulir di bawah."
    ]
  },
  {
    id: "bank-transfer",
    label: "Transfer Bank Manual (Mode Demo)",
    accountTitle: "[NAMA BANK PLACEHOLDER — MODE DEMO]",
    accountNumber: "[NO. REKENING TIM / PLACEHOLDER]",
    accountOwner: "[ATAS NAMA PEMILIK REKENING TIM]",
    instructions: [
      "Lakukan transfer ke [NAMA BANK] dengan nomor rekening [REKENING] atas nama [ATAS NAMA TIM].",
      "Penting: Mode ini adalah simulasi demo tugas kuliah — jangan memakai nomor rekening palsu atau mentransfer dana sungguhan.",
      "Simpan tangkapan layar bukti transfer lalu lanjutkan ke tahap Konfirmasi Bukti Bayar."
    ]
  },
  {
    id: "ewallet-tim",
    label: "E-Wallet GoPay / OVO / DANA (Mode Demo)",
    accountTitle: "[E-WALLET PLACEHOLDER — MODE DEMO]",
    accountNumber: "[NOMOR E-WALLET TIM / PLACEHOLDER]",
    accountOwner: "[ATAS NAMA TIM WHATTOCOOK]",
    instructions: [
      "Kirim saldo ke nomor [E-WALLET TIM] sesuai total tagihan pada ringkasan pesanan.",
      "Cantumkan Kode Pesanan pada kolom berita/catatan transfer.",
      "Isi formulir konfirmasi pembayaran di langkah berikutnya agar status tercatat menunggu verifikasi."
    ]
  }
];
