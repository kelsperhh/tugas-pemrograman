/**
 * SplitMate Configuration & Constants
 * Mode demo checkout manual tanpa backend.
 */
window.SplitMateConfig = {
  PRO_PRICE_IDR: 15000,
  FREE_MAX_FRIENDS: 4,
  FREE_MAX_HISTORY: 2,
  STORAGE_KEYS: {
    DRAFT_BILL: "splitmate_draft_bill_v1",
    HISTORY: "splitmate_history_v1",
    IS_PRO: "splitmate_is_pro_v1",
    CHECKOUT_STATE: "splitmate_checkout_state_v1"
  },
  CHECKOUT_PLANS: [
    {
      id: "personal",
      name: "SplitMate Pro Personal",
      price: 15000,
      unitLabel: "/ anggota / bulan",
      badge: "Populer",
      description: "Cocok untuk patungan rutin dengan teman & riwayat tanpa batas.",
      features: [
        "Teman & riwayat split bill tak terbatas",
        "Ekspor rincian tagihan .TXT & .CSV",
        "Akses simulasi scan foto struk"
      ]
    },
    {
      id: "squad",
      name: "SplitMate Squad",
      price: 12000,
      unitLabel: "/ anggota / bulan",
      badge: "Hemat Ramean",
      description: "Tarif lebih hemat per anggota untuk grup nongkrong, kos, atau tim.",
      features: [
        "Semua fitur Pro Personal",
        "Hemat Rp 3.000 per anggota",
        "Ideal untuk patungan grup rutin"
      ]
    },
    {
      id: "event",
      name: "SplitMate Event Pass",
      price: 10000,
      unitLabel: "/ anggota / bulan",
      badge: "Acara Besar",
      description: "Paket ekonomis untuk bukber, reuni, gathering, atau trip liburan.",
      features: [
        "Semua fitur Pro & ekspor file",
        "Tarif paling hemat per anggota",
        "Cocok untuk event komunitas"
      ]
    }
  ],
  MEMBER_COUNT_OPTIONS: [1, 2, 4, 6, 10],
  PAYMENT_METHODS: [
    {
      id: "transfer",
      name: "Transfer Bank",
      placeholder: "[REKENING]",
      label: "Transfer Bank ([REKENING])"
    },
    {
      id: "qris",
      name: "QRIS",
      placeholder: "[QRIS]",
      label: "QRIS ([QRIS])"
    }
  ],
  AVATAR_COLORS: [
    "#059669",
    "#2563eb",
    "#7c3aed",
    "#db2777",
    "#d97706",
    "#0891b2",
    "#4f46e5",
    "#dc2626"
  ],
  SAMPLE_RECEIPT_DATA: {
    title: "Kafe Senja Nusantara",
    taxPercent: 11,
    servicePercent: 5,
    items: [
      { name: "Nasi Goreng Kampung", price: 38000, qty: 1 },
      { name: "Ayam Bakar Madu", price: 45000, qty: 1 },
      { name: "Spaghetti Carbonara", price: 52000, qty: 1 },
      { name: "Kentang Goreng Sharing", price: 30000, qty: 1 },
      { name: "Es Teh Leci", price: 18000, qty: 3 }
    ]
  }
};
