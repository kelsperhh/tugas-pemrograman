/**
 * SplitMate Configuration & Constants
 * Variabel MIDTRANS_PAYMENT_LINK digunakan oleh modal checkout Midtrans Sandbox.
 */
const MIDTRANS_PAYMENT_LINK = "https://app.sandbox.midtrans.com/payment-links/splitmate-pro-sandbox-15k";

window.SplitMateConfig = {
  MIDTRANS_PAYMENT_LINK: MIDTRANS_PAYMENT_LINK,
  PRO_PRICE_IDR: 15000,
  FREE_MAX_FRIENDS: 4,
  FREE_MAX_HISTORY: 2,
  STORAGE_KEYS: {
    DRAFT_BILL: "splitmate_draft_bill_v1",
    HISTORY: "splitmate_history_v1",
    IS_PRO: "splitmate_is_pro_v1"
  },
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
