/**
 * SplitMate LocalStorage Persistence Layer
 */
window.SplitMateStorage = (function () {
  const { STORAGE_KEYS } = window.SplitMateConfig;

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function getTodayDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function createEmptyBill() {
    return {
      title: "",
      date: getTodayDate(),
      friends: [],
      items: [],
      taxPercent: 11,
      servicePercent: 5,
      discountAmount: 0,
      extraFeeAmount: 0
    };
  }

  function loadDraftBill() {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.DRAFT_BILL), null);
    if (!parsed || typeof parsed !== "object") {
      return createEmptyBill();
    }
    return {
      title: typeof parsed.title === "string" ? parsed.title : "",
      date: typeof parsed.date === "string" && parsed.date ? parsed.date : getTodayDate(),
      friends: Array.isArray(parsed.friends) ? parsed.friends : [],
      items: Array.isArray(parsed.items) ? parsed.items : [],
      taxPercent: Number.isFinite(Number(parsed.taxPercent)) ? Number(parsed.taxPercent) : 11,
      servicePercent: Number.isFinite(Number(parsed.servicePercent)) ? Number(parsed.servicePercent) : 5,
      discountAmount: Number.isFinite(Number(parsed.discountAmount)) ? Number(parsed.discountAmount) : 0,
      extraFeeAmount: Number.isFinite(Number(parsed.extraFeeAmount)) ? Number(parsed.extraFeeAmount) : 0
    };
  }

  function saveDraftBill(bill) {
    localStorage.setItem(STORAGE_KEYS.DRAFT_BILL, JSON.stringify(bill));
  }

  function loadHistory() {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.HISTORY), []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function saveHistory(historyList) {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(historyList));
  }

  function loadIsPro() {
    return localStorage.getItem(STORAGE_KEYS.IS_PRO) === "true";
  }

  function saveIsPro(isPro) {
    localStorage.setItem(STORAGE_KEYS.IS_PRO, isPro ? "true" : "false");
  }

  function createDefaultCheckoutState() {
    return {
      step: 1,
      planId: "personal",
      memberCount: 1,
      durationMonths: 1,
      paymentMethod: "transfer",
      buyer: {
        name: "",
        email: "",
        whatsapp: ""
      },
      proofMethod: "",
      proofFileName: "",
      proofNote: "",
      orderId: "",
      orderStatus: "",
      submittedAt: ""
    };
  }

  function loadCheckoutState() {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.CHECKOUT_STATE), null);
    const defaults = createDefaultCheckoutState();
    if (!parsed || typeof parsed !== "object") {
      return defaults;
    }
    const stepNum = Number(parsed.step);
    const memberNum = Number(parsed.memberCount);
    const durationNum = Number(parsed.durationMonths);
    return {
      step: stepNum >= 1 && stepNum <= 6 ? stepNum : 1,
      planId: typeof parsed.planId === "string" && parsed.planId ? parsed.planId : defaults.planId,
      memberCount: Number.isFinite(memberNum) && memberNum >= 1 ? memberNum : 1,
      durationMonths: Number.isFinite(durationNum) && durationNum >= 1 ? durationNum : 1,
      paymentMethod: parsed.paymentMethod === "qris" ? "qris" : "transfer",
      buyer: {
        name: parsed.buyer && typeof parsed.buyer.name === "string" ? parsed.buyer.name : "",
        email: parsed.buyer && typeof parsed.buyer.email === "string" ? parsed.buyer.email : "",
        whatsapp: parsed.buyer && typeof parsed.buyer.whatsapp === "string" ? parsed.buyer.whatsapp : ""
      },
      proofMethod: typeof parsed.proofMethod === "string" ? parsed.proofMethod : "",
      proofFileName: typeof parsed.proofFileName === "string" ? parsed.proofFileName : "",
      proofNote: typeof parsed.proofNote === "string" ? parsed.proofNote : "",
      orderId: typeof parsed.orderId === "string" ? parsed.orderId : "",
      orderStatus: typeof parsed.orderStatus === "string" ? parsed.orderStatus : "",
      submittedAt: typeof parsed.submittedAt === "string" ? parsed.submittedAt : ""
    };
  }

  function saveCheckoutState(checkout) {
    localStorage.setItem(STORAGE_KEYS.CHECKOUT_STATE, JSON.stringify(checkout));
  }

  return {
    getTodayDate,
    createEmptyBill,
    loadDraftBill,
    saveDraftBill,
    loadHistory,
    saveHistory,
    loadIsPro,
    saveIsPro,
    createDefaultCheckoutState,
    loadCheckoutState,
    saveCheckoutState
  };
})();
