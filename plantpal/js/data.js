/* =========================================================
   PlantPal — Pengelola Data, Tanggal, LocalStorage & Tips
   ========================================================= */

const STORAGE_KEY = "plantpal_plants_v1";

/**
 * Mengubah objek Date lokal menjadi string YYYY-MM-DD.
 */
function toLocalISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Mengembalikan tanggal hari ini dalam format YYYY-MM-DD (waktu lokal).
 */
function getTodayISO() {
  return toLocalISODate(new Date());
}

/**
 * Mengubah string YYYY-MM-DD menjadi objek Date lokal pada pukul 00:00:00.
 */
function parseLocalISODate(isoString) {
  if (!isoString || typeof isoString !== "string") return null;
  const parts = isoString.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/**
 * Menambahkan sejumlah hari ke tanggal YYYY-MM-DD dan mengembalikan YYYY-MM-DD.
 */
function addDaysISO(isoString, days) {
  const baseDate = parseLocalISODate(isoString) || new Date();
  const result = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + Number(days));
  return toLocalISODate(result);
}

/**
 * Menghitung selisih hari (targetISO - fromISO).
 * Hasil negatif berarti target sudah lewat.
 */
function diffDaysISO(fromISO, targetISO) {
  const fromDate = parseLocalISODate(fromISO);
  const targetDate = parseLocalISODate(targetISO);
  if (!fromDate || !targetDate) return 0;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((targetDate.getTime() - fromDate.getTime()) / msPerDay);
}

/**
 * Memformat tanggal YYYY-MM-DD ke format Indonesia yang mudah dibaca.
 */
function formatDateID(isoString) {
  const date = parseLocalISODate(isoString);
  if (!date) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

/**
 * Memformat tanggal hari ini lengkap dengan nama hari untuk header aplikasi.
 */
function formatTodayHeaderID() {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

/**
 * Menghitung jadwal penyiraman berikutnya dan status tanaman secara otomatis.
 */
function getWateringInfo(plant) {
  const todayISO = getTodayISO();
  const frequency = Math.max(1, Number(plant.wateringFrequency) || 1);
  const nextWaterDate = addDaysISO(plant.lastWateredDate, frequency);
  const daysRemaining = diffDaysISO(todayISO, nextWaterDate);

  let status = "mendatang";
  let statusLabel = "Jadwal penyiraman mendatang";
  let shortBadgeText = "Mendatang";
  let scheduleHint = `Dalam ${daysRemaining} hari lagi`;

  if (daysRemaining < 0) {
    status = "terlambat";
    statusLabel = "Terlambat disiram";
    shortBadgeText = "Terlambat disiram";
    scheduleHint = `Terlambat ${Math.abs(daysRemaining)} hari`;
  } else if (daysRemaining === 0) {
    status = "hari-ini";
    statusLabel = "Perlu disiram hari ini";
    shortBadgeText = "Perlu disiram hari ini";
    scheduleHint = "Jadwal siram hari ini";
  } else if (daysRemaining === 1) {
    scheduleHint = "Besok";
  }

  return {
    nextWaterDate,
    daysRemaining,
    status,
    statusLabel,
    shortBadgeText,
    scheduleHint
  };
}

/**
 * Membuat data contoh awal agar halaman tidak kosong saat pertama kali dibuka.
 */
function createDefaultPlants() {
  const today = getTodayISO();
  return [
    {
      id: "plt-monstera-1",
      name: "Monstera Deliciosa",
      type: "Tanaman Hias Daun",
      addedDate: addDaysISO(today, -28),
      wateringFrequency: 3,
      lastWateredDate: addDaysISO(today, -3),
      photo: "",
      notes: "Letakkan di dekat jendela dengan cahaya matahari tidak langsung. Lap daun seminggu sekali agar bebas debu."
    },
    {
      id: "plt-mint-2",
      name: "Daun Mint Segar",
      type: "Tanaman Herbal",
      addedDate: addDaysISO(today, -15),
      wateringFrequency: 2,
      lastWateredDate: addDaysISO(today, -2),
      photo: "",
      notes: "Suka tanah yang sedikit lembap. Pangkas pucuknya secara rutin agar tumbuh lebih rimbun."
    },
    {
      id: "plt-lavender-3",
      name: "Lavender Mini",
      type: "Tanaman Berbunga",
      addedDate: addDaysISO(today, -20),
      wateringFrequency: 4,
      lastWateredDate: addDaysISO(today, -6),
      photo: "",
      notes: "Butuh sinar matahari pagi minimal 4-6 jam. Pastikan pot memiliki lubang drainase yang baik."
    },
    {
      id: "plt-sirih-4",
      name: "Sirih Gading (Pothos)",
      type: "Tanaman Gantung",
      addedDate: addDaysISO(today, -40),
      wateringFrequency: 4,
      lastWateredDate: addDaysISO(today, -2),
      photo: "",
      notes: "Cocok untuk pemula dan tahan di dalam ruangan. Siram ketika permukaan tanah mulai terasa kering."
    },
    {
      id: "plt-sukulen-5",
      name: "Sukulen Echeveria",
      type: "Sukulen & Kaktus",
      addedDate: addDaysISO(today, -35),
      wateringFrequency: 7,
      lastWateredDate: addDaysISO(today, -3),
      photo: "",
      notes: "Jangan menyiram terlalu sering. Gunakan media tanam berpasir agar air cepat mengalir."
    }
  ];
}

/**
 * Memuat daftar tanaman dari LocalStorage.
 * Jika belum ada data tersimpan, isi dengan data contoh awal.
 */
function loadPlants() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = createDefaultPlants();
      savePlants(defaults);
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (error) {
    console.warn("Gagal membaca data dari LocalStorage:", error);
  }
  const fallback = createDefaultPlants();
  savePlants(fallback);
  return fallback;
}

/**
 * Menyimpan daftar tanaman ke LocalStorage.
 */
function savePlants(plants) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
    return true;
  } catch (error) {
    console.error("Gagal menyimpan ke LocalStorage:", error);
    return false;
  }
}

/**
 * Menghasilkan ilustrasi SVG tanaman sesuai jenisnya jika foto belum diunggah.
 */
function getPlantIllustrationSVG(type) {
  switch (type) {
    case "Sukulen & Kaktus":
      return `
        <svg class="plant-svg-art" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="56" r="46" fill="#E8F0E5"/>
          <path d="M40 78H80L75 104C74.5 106.5 72.3 108 69.8 108H50.2C47.7 108 45.5 106.5 45 104L40 78Z" fill="#C9A27E"/>
          <rect x="36" y="72" width="48" height="9" rx="4.5" fill="#D8B696"/>
          <rect x="52" y="30" width="16" height="42" rx="8" fill="#6B8E67"/>
          <path d="M52 52H44C40.7 52 38 49.3 38 46V39C38 36.8 39.8 35 42 35C44.2 35 46 36.8 46 39V44H52" fill="#7D9B76"/>
          <path d="M68 46H76C79.3 46 82 43.3 82 40V34C82 31.8 80.2 30 78 30C75.8 30 74 31.8 74 34V38H68" fill="#52734D"/>
          <circle cx="60" cy="27" r="4" fill="#E07A5F"/>
        </svg>`;
    case "Tanaman Berbunga":
      return `
        <svg class="plant-svg-art" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="56" r="46" fill="#F4EFE6"/>
          <path d="M41 78H79L74 104C73.5 106.5 71.3 108 68.8 108H51.2C48.7 108 46.5 106.5 46 104L41 78Z" fill="#C9A27E"/>
          <rect x="37" y="72" width="46" height="9" rx="4.5" fill="#D8B696"/>
          <path d="M60 72V38" stroke="#52734D" stroke-width="4" stroke-linecap="round"/>
          <path d="M60 62C60 52 72 46 80 46C80 56 70 63 60 62Z" fill="#7D9B76"/>
          <path d="M60 56C60 47 48 42 40 42C40 52 50 57 60 56Z" fill="#6B8E67"/>
          <circle cx="60" cy="28" r="6" fill="#E5989B"/>
          <circle cx="52" cy="34" r="6" fill="#F2B5B8"/>
          <circle cx="68" cy="34" r="6" fill="#F2B5B8"/>
          <circle cx="60" cy="39" r="6" fill="#E5989B"/>
          <circle cx="60" cy="34" r="4.5" fill="#F4C95D"/>
        </svg>`;
    case "Tanaman Herbal":
      return `
        <svg class="plant-svg-art" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="56" r="46" fill="#E8F0E5"/>
          <path d="M40 78H80L75 104C74.5 106.5 72.3 108 69.8 108H50.2C47.7 108 45.5 106.5 45 104L40 78Z" fill="#B58D67"/>
          <rect x="36" y="72" width="48" height="9" rx="4.5" fill="#C9A27E"/>
          <path d="M60 72V34M49 72L44 45M71 72L76 45" stroke="#52734D" stroke-width="3.2" stroke-linecap="round"/>
          <ellipse cx="60" cy="31" rx="7" ry="10" fill="#7D9B76"/>
          <ellipse cx="43" cy="43" rx="8" ry="6" transform="rotate(-25 43 43)" fill="#6B8E67"/>
          <ellipse cx="77" cy="43" rx="8" ry="6" transform="rotate(25 77 43)" fill="#8EAD87"/>
          <ellipse cx="51" cy="54" rx="7" ry="5" transform="rotate(-20 51 54)" fill="#8EAD87"/>
          <ellipse cx="69" cy="54" rx="7" ry="5" transform="rotate(20 69 54)" fill="#6B8E67"/>
        </svg>`;
    case "Tanaman Gantung":
      return `
        <svg class="plant-svg-art" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="58" r="46" fill="#E8F0E5"/>
          <path d="M43 32L60 16L77 32" stroke="#9C856B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M38 38H82L76 62C75.3 64.5 73 66 70.4 66H49.6C47 66 44.7 64.5 44 62L38 38Z" fill="#C9A27E"/>
          <rect x="35" y="33" width="50" height="8" rx="4" fill="#D8B696"/>
          <path d="M44 41C38 56 38 78 44 96" stroke="#52734D" stroke-width="3" stroke-linecap="round"/>
          <path d="M76 41C82 58 81 80 74 98" stroke="#52734D" stroke-width="3" stroke-linecap="round"/>
          <circle cx="40" cy="58" r="6" fill="#7D9B76"/>
          <circle cx="42" cy="76" r="6.5" fill="#6B8E67"/>
          <circle cx="45" cy="94" r="5" fill="#9BB995"/>
          <circle cx="80" cy="60" r="6" fill="#6B8E67"/>
          <circle cx="78" cy="78" r="6.5" fill="#7D9B76"/>
          <circle cx="74" cy="95" r="5" fill="#9BB995"/>
        </svg>`;
    default:
      return `
        <svg class="plant-svg-art" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="56" r="46" fill="#E8F0E5"/>
          <path d="M40 78H80L75 104C74.5 106.5 72.3 108 69.8 108H50.2C47.7 108 45.5 106.5 45 104L40 78Z" fill="#C9A27E"/>
          <rect x="36" y="72" width="48" height="9" rx="4.5" fill="#D8B696"/>
          <path d="M60 72V34" stroke="#52734D" stroke-width="4" stroke-linecap="round"/>
          <path d="M60 60C60 44 74 33 88 33C88 49 76 61 60 60Z" fill="#7D9B76"/>
          <path d="M60 54C60 39 46 29 32 29C32 44 44 55 60 54Z" fill="#6B8E67"/>
          <path d="M60 40C60 27 68 18 78 15C80 27 72 38 60 40Z" fill="#9BB995"/>
        </svg>`;
  }
}

/**
 * Daftar tips perawatan tanaman dengan bahasa yang mudah dipahami pemula.
 */
const PLANT_CARE_TIPS = [
  {
    id: "tip-water-finger",
    category: "Penyiraman",
    title: "Cek Kelembapan Tanah dengan Jari",
    summary: "Sebelum menyiram, masukkan ujung jari sekitar 2–3 cm ke dalam tanah. Jika masih terasa lembap dan dingin, tunda penyiraman hingga tanah bagian atas mulai kering.",
    doText: "Siram secara perlahan hingga air mulai menetes dari lubang bawah pot.",
    avoidText: "Menyiram setiap hari tanpa mengecek kondisi tanah, karena akar bisa membusuk."
  },
  {
    id: "tip-water-time",
    category: "Penyiraman",
    title: "Waktu Terbaik untuk Menyiram",
    summary: "Pagi hari (sebelum jam 9) atau sore hari adalah waktu paling ideal untuk menyiram tanaman karena penguapan tidak terlalu tinggi.",
    doText: "Siram langsung ke area tanah di sekitar pangkal batang, bukan hanya daunnya.",
    avoidText: "Menyiram di siang terik agar tanaman tidak mengalami stres suhu mendadak."
  },
  {
    id: "tip-sun-indirect",
    category: "Sinar Matahari",
    title: "Kenali Kebutuhan Cahaya Tanaman",
    summary: "Tidak semua tanaman suka matahari langsung. Tanaman hias dalam ruangan biasanya lebih menyukai cahaya terang yang tidak langsung (misalnya di dekat jendela).",
    doText: "Putar posisi pot seminggu sekali agar pertumbuhan daun merata ke semua sisi.",
    avoidText: "Menaruh tanaman indoor tepat di bawah sinar matahari siang yang menyengat."
  },
  {
    id: "tip-sun-signs",
    category: "Sinar Matahari",
    title: "Baca Tanda Kekurangan atau Kelebihan Cahaya",
    summary: "Tanaman yang kurang cahaya biasanya tumbuh memanjang condong ke arah jendela dan warnanya pucat. Sebaliknya, kelebihan cahaya membuat ujung daun kering atau gosong.",
    doText: "Pindahkan tanaman secara bertahap jika ingin mengubah posisi ke tempat yang lebih terang.",
    avoidText: "Memindahkan tanaman dari ruangan gelap langsung ke luar ruangan secara mendadak."
  },
  {
    id: "tip-soil-drainage",
    category: "Tanah",
    title: "Gunakan Tanah yang Gembur dan Mudah Mengalir",
    summary: "Media tanam yang baik harus bisa menahan sedikit kelembapan sekaligus membuang kelebihan air agar akar tetap bisa bernapas.",
    doText: "Campurkan tanah dengan sekam bakar, cocopeat, atau perlite untuk sirkulasi udara akar.",
    avoidText: "Memakai tanah liat yang padat dan keras karena mudah menahan genangan air."
  },
  {
    id: "tip-soil-pot",
    category: "Tanah",
    title: "Pastikan Pot Memiliki Lubang Drainase",
    summary: "Lubang di dasar pot sangat penting agar kelebihan air siraman bisa keluar. Air yang menggenang di dasar pot adalah penyebab utama akar busuk.",
    doText: "Gunakan tatakan di bawah pot dan buang air tampungan setelah 15 menit menyiram.",
    avoidText: "Menanam langsung di pot tanpa lubang tanpa lapisan drainase yang memadai."
  },
  {
    id: "tip-basic-leaves",
    category: "Perawatan Dasar",
    title: "Bersihkan Debu pada Daun Secara Berkala",
    summary: "Debu yang menempel pada permukaan daun dapat menghalangi cahaya matahari sehingga proses fotosintesis tanaman menjadi kurang maksimal.",
    doText: "Lap permukaan daun dengan kain lembap yang lembut setiap 1–2 minggu sekali.",
    avoidText: "Menggunakan pengilap daun berbahan kimia keras pada tanaman muda."
  },
  {
    id: "tip-basic-prune",
    category: "Perawatan Dasar",
    title: "Pangkas Daun yang Menguning atau Kering",
    summary: "Daun tua atau rusak tetap menyerap energi tanaman. Memangkasnya membantu tanaman fokus menumbuhkan tunas dan daun baru yang sehat.",
    doText: "Gunakan gunting bersih untuk memotong daun kering sedekat mungkin dengan pangkalnya.",
    avoidText: "Menarik paksa daun yang masih menempel kuat karena bisa melukai batang utama."
  }
];

/**
 * Membaca file gambar dari input user dan mengecilkannya agar aman disimpan di LocalStorage.
 */
function readAndResizePhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("File harus berupa gambar (JPG, PNG, WEBP, atau GIF)."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file foto."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak dapat diproses."));
      img.onload = () => {
        const maxSize = 600;
        let { width, height } = img;

        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
