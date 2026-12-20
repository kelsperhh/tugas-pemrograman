/**
 * SplitMate Main Application Controller
 */
(function () {
  const Config = window.SplitMateConfig;
  const Storage = window.SplitMateStorage;
  const Calc = window.SplitMateCalculator;

  const state = {
    bill: Storage.loadDraftBill(),
    history: Storage.loadHistory(),
    isPro: false,
    checkout: Storage.loadCheckoutState(),
    proofPreviewUrl: "",
    proofFileSelected: false,
    selectedFriendIdsForForm: new Set(),
    editingItemId: null,
    scannedResult: null,
    toastTimer: null,
    highlightTimer: null
  };

  // Cached DOM references
  const els = {
    calculatorSection: document.getElementById("calculatorSection"),
    checkoutSection: document.getElementById("checkoutSection"),
    planBadge: document.getElementById("planBadge"),
    btnLoadSample: document.getElementById("btnLoadSample"),
    btnResetBill: document.getElementById("btnResetBill"),
    btnUpgradeHeader: document.getElementById("btnUpgradeHeader"),
    btnOpenScan: document.getElementById("btnOpenScan"),
    scanProBadge: document.getElementById("scanProBadge"),
    billTitle: document.getElementById("billTitle"),
    billDate: document.getElementById("billDate"),

    friendLimitInfo: document.getElementById("friendLimitInfo"),
    friendForm: document.getElementById("friendForm"),
    friendNameInput: document.getElementById("friendNameInput"),
    friendNameError: document.getElementById("friendNameError"),
    friendsEmpty: document.getElementById("friendsEmpty"),
    friendsList: document.getElementById("friendsList"),
    freeFriendBanner: document.getElementById("freeFriendBanner"),

    itemCountBadge: document.getElementById("itemCountBadge"),
    itemForm: document.getElementById("itemForm"),
    itemName: document.getElementById("itemName"),
    itemPrice: document.getElementById("itemPrice"),
    itemPriceError: document.getElementById("itemPriceError"),
    itemQty: document.getElementById("itemQty"),
    itemQtyError: document.getElementById("itemQtyError"),
    btnSelectAllFriends: document.getElementById("btnSelectAllFriends"),
    btnClearFriends: document.getElementById("btnClearFriends"),
    itemFriendSelector: document.getElementById("itemFriendSelector"),
    itemSubtotalPreview: document.getElementById("itemSubtotalPreview"),
    btnCancelEditItem: document.getElementById("btnCancelEditItem"),
    btnSubmitItem: document.getElementById("btnSubmitItem"),
    itemsEmpty: document.getElementById("itemsEmpty"),
    itemsList: document.getElementById("itemsList"),

    taxPercent: document.getElementById("taxPercent"),
    servicePercent: document.getElementById("servicePercent"),
    discountAmount: document.getElementById("discountAmount"),
    discountAmountError: document.getElementById("discountAmountError"),
    extraFeeAmount: document.getElementById("extraFeeAmount"),
    extraFeeAmountError: document.getElementById("extraFeeAmountError"),

    summarySubtitle: document.getElementById("summarySubtitle"),
    grandTotalValue: document.getElementById("grandTotalValue"),
    summarySubtotal: document.getElementById("summarySubtotal"),
    summaryTaxRate: document.getElementById("summaryTaxRate"),
    summaryTax: document.getElementById("summaryTax"),
    summaryServiceRate: document.getElementById("summaryServiceRate"),
    summaryService: document.getElementById("summaryService"),
    summaryExtraRow: document.getElementById("summaryExtraRow"),
    summaryExtra: document.getElementById("summaryExtra"),
    summaryDiscountRow: document.getElementById("summaryDiscountRow"),
    summaryDiscount: document.getElementById("summaryDiscount"),
    unassignedWarning: document.getElementById("unassignedWarning"),
    personSummaryEmpty: document.getElementById("personSummaryEmpty"),
    personSummaryList: document.getElementById("personSummaryList"),

    btnCopyWhatsApp: document.getElementById("btnCopyWhatsApp"),
    btnSaveHistory: document.getElementById("btnSaveHistory"),
    historyLimitInline: document.getElementById("historyLimitInline"),
    btnExportTxt: document.getElementById("btnExportTxt"),
    btnExportCsv: document.getElementById("btnExportCsv"),

    historyLimitBadge: document.getElementById("historyLimitBadge"),
    historyEmpty: document.getElementById("historyEmpty"),
    historyList: document.getElementById("historyList"),

    proPromoCard: document.getElementById("proPromoCard"),
    btnOpenUpgradeCard: document.getElementById("btnOpenUpgradeCard"),
    proPendingCard: document.getElementById("proPendingCard"),
    proPendingDesc: document.getElementById("proPendingDesc"),
    btnJumpToOrderStatus: document.getElementById("btnJumpToOrderStatus"),

    // Checkout flow elements
    planCardsGrid: document.getElementById("planCardsGrid"),
    checkoutPlanSelect: document.getElementById("checkoutPlanSelect"),
    checkoutMemberSelect: document.getElementById("checkoutMemberSelect"),
    checkoutMethodSelect: document.getElementById("checkoutMethodSelect"),
    checkoutQtyInput: document.getElementById("checkoutQtyInput"),
    checkoutQtyError: document.getElementById("checkoutQtyError"),
    btnToStep2: document.getElementById("btnToStep2"),

    step2SummaryDetail: document.getElementById("step2SummaryDetail"),
    btnBackToStep1: document.getElementById("btnBackToStep1"),
    btnToStep3: document.getElementById("btnToStep3"),

    buyerForm: document.getElementById("buyerForm"),
    buyerName: document.getElementById("buyerName"),
    buyerNameError: document.getElementById("buyerNameError"),
    buyerEmail: document.getElementById("buyerEmail"),
    buyerEmailError: document.getElementById("buyerEmailError"),
    buyerWhatsapp: document.getElementById("buyerWhatsapp"),
    buyerWhatsappError: document.getElementById("buyerWhatsappError"),
    btnBackToStep2: document.getElementById("btnBackToStep2"),

    step4MethodSelect: document.getElementById("step4MethodSelect"),
    step4TotalAmount: document.getElementById("step4TotalAmount"),
    step4InstructionBox: document.getElementById("step4InstructionBox"),
    btnBackToStep3: document.getElementById("btnBackToStep3"),
    btnToStep5: document.getElementById("btnToStep5"),

    proofUploadForm: document.getElementById("proofUploadForm"),
    paymentProofInput: document.getElementById("paymentProofInput"),
    proofDropText: document.getElementById("proofDropText"),
    proofPreviewImg: document.getElementById("proofPreviewImg"),
    proofUploadError: document.getElementById("proofUploadError"),
    proofNoteInput: document.getElementById("proofNoteInput"),
    waMessagePreview: document.getElementById("waMessagePreview"),
    btnConfirmViaWhatsApp: document.getElementById("btnConfirmViaWhatsApp"),
    btnCopyCheckoutWa: document.getElementById("btnCopyCheckoutWa"),
    btnBackToStep4: document.getElementById("btnBackToStep4"),

    orderStatusBadge: document.getElementById("orderStatusBadge"),
    orderReceivedReceipt: document.getElementById("orderReceivedReceipt"),
    btnNewOrder: document.getElementById("btnNewOrder"),
    btnBackToCalculator: document.getElementById("btnBackToCalculator"),

    sidebarOrderStatusPill: document.getElementById("sidebarOrderStatusPill"),
    summaryPlanName: document.getElementById("summaryPlanName"),
    summaryPlanUnitPrice: document.getElementById("summaryPlanUnitPrice"),
    summaryMemberCount: document.getElementById("summaryMemberCount"),
    summaryDurationCount: document.getElementById("summaryDurationCount"),
    summaryPaymentMethod: document.getElementById("summaryPaymentMethod"),
    summaryBuyerRow: document.getElementById("summaryBuyerRow"),
    summaryBuyerName: document.getElementById("summaryBuyerName"),
    summaryCheckoutTotal: document.getElementById("summaryCheckoutTotal"),

    scanModal: document.getElementById("scanModal"),
    scanDropzone: document.getElementById("scanDropzone"),
    receiptFileInput: document.getElementById("receiptFileInput"),
    scanDropContent: document.getElementById("scanDropContent"),
    receiptPreviewImg: document.getElementById("receiptPreviewImg"),
    btnUseSampleReceipt: document.getElementById("btnUseSampleReceipt"),
    scanProgress: document.getElementById("scanProgress"),
    scanResultBox: document.getElementById("scanResultBox"),
    scanDetectedList: document.getElementById("scanDetectedList"),
    scanDetectedMeta: document.getElementById("scanDetectedMeta"),
    btnApplyScannedItems: document.getElementById("btnApplyScannedItems"),

    toast: document.getElementById("toast")
  };

  function generateId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2600);
  }

  function persistDraft() {
    Storage.saveDraftBill(state.bill);
  }

  // ---------- Input Validation Helpers (Huruf vs Angka) ----------
  function setFieldError(inputEl, errorEl, message) {
    if (inputEl) inputEl.classList.add("input-invalid");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  }

  function clearFieldError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove("input-invalid");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  }

  function bindLettersOnlyInput(inputEl, errorEl, onChange) {
    inputEl.addEventListener("input", () => {
      const raw = inputEl.value;
      const filtered = raw.replace(/[^A-Za-z\s]/g, "");
      if (raw !== filtered) {
        inputEl.value = filtered;
        setFieldError(inputEl, errorEl, "Hanya boleh huruf");
      } else {
        clearFieldError(inputEl, errorEl);
      }
      if (typeof onChange === "function") onChange(inputEl.value);
    });
  }

  function bindDigitsOnlyInput(inputEl, errorEl, onChange) {
    inputEl.addEventListener("input", () => {
      const raw = inputEl.value;
      const filtered = raw.replace(/[^0-9]/g, "");
      if (raw !== filtered) {
        inputEl.value = filtered;
        setFieldError(inputEl, errorEl, "Hanya boleh angka");
      } else {
        clearFieldError(inputEl, errorEl);
      }
      if (typeof onChange === "function") onChange(inputEl.value);
    });
  }

  function validateLettersField(inputEl, errorEl, emptyMessage) {
    const raw = inputEl.value;
    if (/[^A-Za-z\s]/.test(raw)) {
      inputEl.value = raw.replace(/[^A-Za-z\s]/g, "");
      setFieldError(inputEl, errorEl, "Hanya boleh huruf");
      return false;
    }
    if (!raw.trim()) {
      setFieldError(inputEl, errorEl, emptyMessage);
      return false;
    }
    clearFieldError(inputEl, errorEl);
    return true;
  }

  function validateDigitsField(inputEl, errorEl, opts) {
    const raw = inputEl.value;
    if (/[^0-9]/.test(raw)) {
      inputEl.value = raw.replace(/[^0-9]/g, "");
      setFieldError(inputEl, errorEl, "Hanya boleh angka");
      return false;
    }
    const clean = raw.trim();
    if (!clean) {
      setFieldError(inputEl, errorEl, opts.emptyMessage || "Field wajib diisi.");
      return false;
    }
    if (opts.minLength && clean.length < opts.minLength) {
      setFieldError(inputEl, errorEl, opts.minLengthMessage || `Minimal ${opts.minLength} digit.`);
      return false;
    }
    const num = Number(clean);
    if (opts.minValue !== undefined && (!Number.isFinite(num) || num < opts.minValue)) {
      setFieldError(inputEl, errorEl, opts.minValueMessage || `Nilai minimal ${opts.minValue}.`);
      return false;
    }
    clearFieldError(inputEl, errorEl);
    return true;
  }

  // ---------- Modals & Navigation ----------
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function scrollToCheckout(reasonText) {
    showToast(reasonText || "Pilih paket SplitMate Pro dan selesaikan checkout manual di bawah.");
    if (els.checkoutSection) {
      els.checkoutSection.scrollIntoView({ behavior: "smooth", block: "start" });
      els.checkoutSection.classList.add("checkout-highlight");
      clearTimeout(state.highlightTimer);
      state.highlightTimer = setTimeout(() => {
        els.checkoutSection.classList.remove("checkout-highlight");
      }, 1500);
      const focusTarget =
        state.checkout.step === 6 ? els.btnNewOrder : els.checkoutPlanSelect;
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus({ preventScroll: true });
      }
    }
  }

  // ---------- Rendering ----------
  function renderPlanStatus() {
    const isPending = state.checkout.orderStatus === "Menunggu konfirmasi pembayaran";
    els.planBadge.textContent = isPending ? "MENUNGGU KONFIRMASI" : "FREE";
    els.planBadge.className = isPending ? "plan-badge plan-pending" : "plan-badge plan-free";
    els.btnUpgradeHeader.classList.remove("hidden");
    els.scanProBadge.classList.remove("hidden");
    document.querySelectorAll(".export-pro-badge").forEach((b) => b.classList.remove("hidden"));

    if (isPending) {
      els.proPromoCard.classList.add("hidden");
      els.proPendingCard.classList.remove("hidden");
      els.proPendingDesc.textContent = `Pesanan ${state.checkout.orderId} sedang berstatus "Menunggu konfirmasi pembayaran" (Mode demo, bukan pembayaran sungguhan).`;
    } else {
      els.proPromoCard.classList.remove("hidden");
      els.proPendingCard.classList.add("hidden");
    }
  }

  function renderEventInputs() {
    if (els.billTitle.value !== state.bill.title) {
      els.billTitle.value = state.bill.title;
    }
    if (els.billDate.value !== state.bill.date) {
      els.billDate.value = state.bill.date;
    }
    els.taxPercent.value = state.bill.taxPercent;
    els.servicePercent.value = state.bill.servicePercent;
    if (document.activeElement !== els.discountAmount) {
      els.discountAmount.value = state.bill.discountAmount;
    }
    if (document.activeElement !== els.extraFeeAmount) {
      els.extraFeeAmount.value = state.bill.extraFeeAmount;
    }

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      const targetId = btn.dataset.target;
      const val = Number(btn.dataset.val);
      const currentVal = targetId === "taxPercent" ? Number(state.bill.taxPercent) : Number(state.bill.servicePercent);
      btn.classList.toggle("active", val === currentVal);
    });
  }

  function renderFriends() {
    const count = state.bill.friends.length;
    if (state.isPro) {
      els.friendLimitInfo.textContent = `${count} Teman (Pro ∞)`;
      els.friendLimitInfo.classList.remove("at-limit");
      els.freeFriendBanner.classList.add("hidden");
    } else {
      els.friendLimitInfo.textContent = `${count} / ${Config.FREE_MAX_FRIENDS} Teman (Free)`;
      const atLimit = count >= Config.FREE_MAX_FRIENDS;
      els.friendLimitInfo.classList.toggle("at-limit", atLimit);
      els.freeFriendBanner.classList.toggle("hidden", !atLimit);
    }

    els.friendsEmpty.classList.toggle("hidden", count > 0);
    els.friendsList.innerHTML = "";

    state.bill.friends.forEach((friend) => {
      const chip = document.createElement("div");
      chip.className = "friend-chip";

      const avatar = document.createElement("span");
      avatar.className = "avatar-dot";
      avatar.style.backgroundColor = friend.color;
      avatar.textContent = getInitials(friend.name);

      const label = document.createElement("span");
      label.textContent = friend.name;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "chip-remove";
      removeBtn.title = `Hapus ${friend.name}`;
      removeBtn.setAttribute("aria-label", `Hapus ${friend.name}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => removeFriend(friend.id));

      chip.append(avatar, label, removeBtn);
      els.friendsList.appendChild(chip);
    });

    renderItemFriendSelector();
  }

  function renderItemFriendSelector() {
    els.itemFriendSelector.innerHTML = "";
    const friends = state.bill.friends;

    // Bersihkan ID teman yang sudah tidak ada
    const validIds = new Set(friends.map((f) => f.id));
    state.selectedFriendIdsForForm.forEach((id) => {
      if (!validIds.has(id)) state.selectedFriendIdsForForm.delete(id);
    });

    if (friends.length === 0) {
      const note = document.createElement("span");
      note.style.fontSize = "0.78rem";
      note.style.color = "#64748b";
      note.textContent = "Tambahkan teman terlebih dahulu di bagian 1.";
      els.itemFriendSelector.appendChild(note);
      return;
    }

    friends.forEach((friend) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = state.selectedFriendIdsForForm.has(friend.id);
      btn.className = `selector-chip${isSelected ? " selected" : ""}`;
      btn.setAttribute("aria-pressed", String(isSelected));

      const dot = document.createElement("span");
      dot.className = "avatar-dot";
      dot.style.width = "18px";
      dot.style.height = "18px";
      dot.style.fontSize = "0.62rem";
      dot.style.backgroundColor = friend.color;
      dot.textContent = getInitials(friend.name);

      const nameSpan = document.createElement("span");
      nameSpan.textContent = friend.name;

      btn.append(dot, nameSpan);
      btn.addEventListener("click", () => {
        if (state.selectedFriendIdsForForm.has(friend.id)) {
          state.selectedFriendIdsForForm.delete(friend.id);
        } else {
          state.selectedFriendIdsForForm.add(friend.id);
        }
        renderItemFriendSelector();
      });

      els.itemFriendSelector.appendChild(btn);
    });
  }

  function updateItemSubtotalPreview() {
    const price = Math.max(0, Number(els.itemPrice.value) || 0);
    const qty = Math.max(1, Number(els.itemQty.value) || 1);
    els.itemSubtotalPreview.textContent = `Total item: ${Calc.formatRp(price * qty)}`;
  }

  function renderItems() {
    const items = state.bill.items;
    els.itemCountBadge.textContent = `${items.length} Item`;
    els.itemsEmpty.classList.toggle("hidden", items.length > 0);
    els.itemsList.innerHTML = "";

    const friendById = new Map(state.bill.friends.map((f) => [f.id, f]));

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "item-row";

      const total = (Number(item.price) || 0) * (Number(item.qty) || 1);
      const assignedFriends = (item.friendIds || [])
        .map((id) => friendById.get(id))
        .filter(Boolean);

      const mainDiv = document.createElement("div");
      mainDiv.className = "item-row-main";

      const titleDiv = document.createElement("div");
      titleDiv.className = "item-row-title";

      const nameEl = document.createElement("span");
      nameEl.textContent = item.name;
      titleDiv.appendChild(nameEl);

      if ((item.qty || 1) > 1) {
        const qtyBadge = document.createElement("span");
        qtyBadge.className = "item-qty-badge";
        qtyBadge.textContent = `x${item.qty}`;
        titleDiv.appendChild(qtyBadge);
      }

      if (assignedFriends.length > 1) {
        const sharedBadge = document.createElement("span");
        sharedBadge.className = "item-shared-badge";
        sharedBadge.textContent = `Patungan ${assignedFriends.length} orang`;
        titleDiv.appendChild(sharedBadge);
      }

      const subDiv = document.createElement("div");
      subDiv.className = "item-row-sub";
      if (assignedFriends.length === 0) {
        subDiv.style.color = "#b45309";
        subDiv.textContent = "Belum ada pemesan dipilih — klik Edit untuk memilih teman.";
      } else {
        const names = assignedFriends.map((f) => f.name).join(", ");
        const perShare = Calc.formatRp(total / assignedFriends.length);
        subDiv.textContent =
          assignedFriends.length > 1
            ? `Dipesan: ${names} (${perShare}/orang)`
            : `Dipesan: ${names}`;
      }

      mainDiv.append(titleDiv, subDiv);

      const rightDiv = document.createElement("div");
      rightDiv.className = "item-row-right";

      const priceEl = document.createElement("div");
      priceEl.className = "item-row-price";
      priceEl.textContent = Calc.formatRp(total);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "item-row-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "icon-btn";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startEditItem(item.id));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "icon-btn danger";
      delBtn.textContent = "Hapus";
      delBtn.addEventListener("click", () => removeItem(item.id));

      actionsDiv.append(editBtn, delBtn);
      rightDiv.append(priceEl, actionsDiv);

      li.append(mainDiv, rightDiv);
      els.itemsList.appendChild(li);
    });
  }

  function renderSummary() {
    const calc = Calc.calculateBill(state.bill);
    const title = (state.bill.title || "").trim();
    els.summarySubtitle.textContent = title
      ? `${title} • ${Calc.formatDateId(state.bill.date)}`
      : "Perhitungan proporsional real-time";

    els.grandTotalValue.textContent = Calc.formatRp(calc.grandTotal);
    els.summarySubtotal.textContent = Calc.formatRp(calc.assignedSubtotal);
    els.summaryTaxRate.textContent = calc.taxPercent;
    els.summaryTax.textContent = Calc.formatRp(calc.taxTotal);
    els.summaryServiceRate.textContent = calc.servicePercent;
    els.summaryService.textContent = Calc.formatRp(calc.serviceTotal);

    els.summaryExtraRow.classList.toggle("hidden", calc.extraFeeAmount <= 0);
    els.summaryExtra.textContent = Calc.formatRp(calc.extraFeeAmount);

    els.summaryDiscountRow.classList.toggle("hidden", calc.discountAmount <= 0);
    els.summaryDiscount.textContent = `-${Calc.formatRp(calc.discountAmount)}`;

    if (calc.unassignedItems.length > 0) {
      els.unassignedWarning.classList.remove("hidden");
      els.unassignedWarning.textContent = `Ada ${calc.unassignedItems.length} item senilai ${Calc.formatRp(
        calc.unassignedSubtotal
      )} yang belum memiliki pemesan, sehingga belum masuk ke total per orang.`;
    } else {
      els.unassignedWarning.classList.add("hidden");
    }

    const hasPeople = calc.personBreakdowns.length > 0;
    els.personSummaryEmpty.classList.toggle("hidden", hasPeople);
    els.personSummaryList.innerHTML = "";

    calc.personBreakdowns.forEach((p) => {
      const card = document.createElement("div");
      card.className = "person-card";

      const top = document.createElement("div");
      top.className = "person-card-top";

      const identity = document.createElement("div");
      identity.className = "person-identity";

      const avatar = document.createElement("span");
      avatar.className = "avatar-dot";
      avatar.style.backgroundColor = p.friend.color;
      avatar.textContent = getInitials(p.friend.name);

      const name = document.createElement("span");
      name.className = "person-name";
      name.textContent = p.friend.name;

      identity.append(avatar, name);

      const total = document.createElement("span");
      total.className = "person-total";
      total.textContent = Calc.formatRp(p.totalPay);

      top.append(identity, total);

      const meta = document.createElement("div");
      meta.className = "person-meta";

      const row1 = document.createElement("div");
      row1.className = "person-meta-row";
      row1.innerHTML = `<span>Subtotal pesanan (${p.items.length} item)</span><span>${Calc.formatRp(
        p.subtotal
      )}</span>`;
      meta.appendChild(row1);

      const row2 = document.createElement("div");
      row2.className = "person-meta-row";
      row2.innerHTML = `<span>Porsi Pajak &amp; Service</span><span>${Calc.formatRp(
        p.taxShare + p.serviceShare
      )}</span>`;
      meta.appendChild(row2);

      if (p.extraShare > 0) {
        const rowExtra = document.createElement("div");
        rowExtra.className = "person-meta-row";
        rowExtra.innerHTML = `<span>Porsi Biaya Tambahan</span><span>${Calc.formatRp(p.extraShare)}</span>`;
        meta.appendChild(rowExtra);
      }

      if (p.discountShare > 0) {
        const rowDisc = document.createElement("div");
        rowDisc.className = "person-meta-row";
        rowDisc.style.color = "#059669";
        rowDisc.innerHTML = `<span>Porsi Diskon</span><span>-${Calc.formatRp(p.discountShare)}</span>`;
        meta.appendChild(rowDisc);
      }

      card.append(top, meta);

      if (p.items.length > 0) {
        const mini = document.createElement("div");
        mini.className = "person-items-mini";
        mini.textContent = p.items
          .map((it) => `${it.name}${it.splitCount > 1 ? ` (1/${it.splitCount})` : ""}`)
          .join(" • ");
        card.appendChild(mini);
      }

      els.personSummaryList.appendChild(card);
    });
  }

  function renderHistory() {
    const count = state.history.length;
    if (state.isPro) {
      els.historyLimitBadge.textContent = `${count} Tersimpan (Pro ∞)`;
      els.historyLimitBadge.classList.remove("at-limit");
      els.historyLimitInline.textContent = `${count} tersimpan`;
    } else {
      els.historyLimitBadge.textContent = `${count} / ${Config.FREE_MAX_HISTORY} (Free)`;
      els.historyLimitBadge.classList.toggle("at-limit", count >= Config.FREE_MAX_HISTORY);
      els.historyLimitInline.textContent = `${count}/${Config.FREE_MAX_HISTORY}`;
    }

    els.historyEmpty.classList.toggle("hidden", count > 0);
    els.historyList.innerHTML = "";

    state.history.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "history-item";

      const info = document.createElement("div");
      info.className = "history-info";

      const title = document.createElement("div");
      title.className = "history-title";
      title.textContent = entry.title || "Patungan Makan Bareng";

      const sub = document.createElement("div");
      sub.className = "history-sub";
      sub.textContent = `${Calc.formatDateId(entry.date)} • ${entry.friends.length} teman • ${Calc.formatRp(
        entry.grandTotal
      )}`;

      info.append(title, sub);

      const actions = document.createElement("div");
      actions.className = "history-actions";

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "icon-btn";
      loadBtn.textContent = "Muat";
      loadBtn.addEventListener("click", () => loadHistoryEntry(entry.id));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "icon-btn danger";
      delBtn.textContent = "Hapus";
      delBtn.addEventListener("click", () => deleteHistoryEntry(entry.id));

      actions.append(loadBtn, delBtn);
      li.append(info, actions);
      els.historyList.appendChild(li);
    });
  }

  function renderAll() {
    renderPlanStatus();
    renderEventInputs();
    renderFriends();
    renderItems();
    renderSummary();
    renderHistory();
    renderCheckoutAll();
  }

  // ---------- Friend Actions ----------
  function addFriend(name) {
    if (!validateLettersField(els.friendNameInput, els.friendNameError, "Masukkan nama teman (hanya huruf).")) {
      showToast(els.friendNameError.textContent);
      return;
    }
    const clean = els.friendNameInput.value.trim();

    if (!state.isPro && state.bill.friends.length >= Config.FREE_MAX_FRIENDS) {
      scrollToCheckout(
        `Paket Free maksimal ${Config.FREE_MAX_FRIENDS} teman. Silakan pilih paket di Checkout Manual di bawah.`
      );
      return;
    }

    const exists = state.bill.friends.some(
      (f) => f.name.toLowerCase() === clean.toLowerCase()
    );
    if (exists) {
      showToast(`Teman "${clean}" sudah ada di daftar.`);
      return;
    }

    const color =
      Config.AVATAR_COLORS[state.bill.friends.length % Config.AVATAR_COLORS.length];
    const newFriend = {
      id: generateId("fr"),
      name: clean,
      color
    };

    state.bill.friends.push(newFriend);
    state.selectedFriendIdsForForm.add(newFriend.id);
    els.friendNameInput.value = "";
    persistDraft();
    renderFriends();
    renderSummary();
  }

  function removeFriend(friendId) {
    state.bill.friends = state.bill.friends.filter((f) => f.id !== friendId);
    state.selectedFriendIdsForForm.delete(friendId);
    state.bill.items.forEach((item) => {
      if (Array.isArray(item.friendIds)) {
        item.friendIds = item.friendIds.filter((id) => id !== friendId);
      }
    });
    persistDraft();
    renderFriends();
    renderItems();
    renderSummary();
  }

  // ---------- Item Actions ----------
  function resetItemForm() {
    state.editingItemId = null;
    els.itemName.value = "";
    els.itemPrice.value = "";
    els.itemQty.value = 1;
    clearFieldError(els.itemPrice, els.itemPriceError);
    clearFieldError(els.itemQty, els.itemQtyError);
    els.btnSubmitItem.textContent = "+ Tambah Pesanan";
    els.btnCancelEditItem.classList.add("hidden");
    updateItemSubtotalPreview();
  }

  function startEditItem(itemId) {
    const item = state.bill.items.find((it) => it.id === itemId);
    if (!item) return;
    state.editingItemId = item.id;
    els.itemName.value = item.name;
    els.itemPrice.value = item.price;
    els.itemQty.value = item.qty || 1;
    state.selectedFriendIdsForForm = new Set(item.friendIds || []);
    els.btnSubmitItem.textContent = "Simpan Perubahan";
    els.btnCancelEditItem.classList.remove("hidden");
    updateItemSubtotalPreview();
    renderItemFriendSelector();
    els.itemName.focus();
  }

  function removeItem(itemId) {
    state.bill.items = state.bill.items.filter((it) => it.id !== itemId);
    if (state.editingItemId === itemId) {
      resetItemForm();
    }
    persistDraft();
    renderItems();
    renderSummary();
  }

  function submitItemForm() {
    const name = els.itemName.value.trim();
    const isPriceValid = validateDigitsField(els.itemPrice, els.itemPriceError, {
      minValue: 1,
      emptyMessage: "Masukkan harga item (hanya angka).",
      minValueMessage: "Harga item minimal Rp 1."
    });
    const isQtyValid = validateDigitsField(els.itemQty, els.itemQtyError, {
      minValue: 1,
      emptyMessage: "Jumlah wajib diisi (hanya angka).",
      minValueMessage: "Jumlah minimal 1."
    });

    if (!name) {
      showToast("Nama menu/item tidak boleh kosong.");
      return;
    }
    if (!isPriceValid || !isQtyValid) {
      showToast("Periksa kembali harga dan jumlah (hanya boleh angka).");
      return;
    }

    const price = Number(els.itemPrice.value);
    const qty = Math.max(1, parseInt(els.itemQty.value, 10) || 1);
    if (state.bill.friends.length === 0) {
      showToast("Tambahkan minimal 1 teman terlebih dahulu.");
      return;
    }
    if (state.selectedFriendIdsForForm.size === 0) {
      showToast("Pilih minimal 1 teman yang memesan item ini.");
      return;
    }

    const friendIds = Array.from(state.selectedFriendIdsForForm);

    if (state.editingItemId) {
      const idx = state.bill.items.findIndex((it) => it.id === state.editingItemId);
      if (idx !== -1) {
        state.bill.items[idx] = {
          ...state.bill.items[idx],
          name,
          price,
          qty,
          friendIds
        };
        showToast("Pesanan berhasil diperbarui.");
      }
    } else {
      state.bill.items.push({
        id: generateId("it"),
        name,
        price,
        qty,
        friendIds
      });
      showToast(`"${name}" ditambahkan.`);
    }

    resetItemForm();
    persistDraft();
    renderItems();
    renderSummary();
  }

  // ---------- Clipboard, History & Export ----------
  async function copyWhatsAppSummary() {
    if (state.bill.friends.length === 0 || state.bill.items.length === 0) {
      showToast("Tambahkan teman dan pesanan terlebih dahulu.");
      return;
    }
    const calc = Calc.calculateBill(state.bill);
    const text = Calc.formatWhatsAppMessage(state.bill, calc);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
      showToast("Rincian tagihan disalin! Siap ditempel ke WhatsApp.");
    } catch (_) {
      fallbackCopy(text);
      showToast("Rincian tagihan disalin ke clipboard.");
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  function saveCurrentToHistory() {
    if (state.bill.friends.length === 0 || state.bill.items.length === 0) {
      showToast("Lengkapi teman dan pesanan sebelum menyimpan ke riwayat.");
      return;
    }

    if (!state.isPro && state.history.length >= Config.FREE_MAX_HISTORY) {
      scrollToCheckout(
        `Paket Free maksimal ${Config.FREE_MAX_HISTORY} riwayat. Pilih paket di Checkout Manual untuk akses lebih lanjut.`
      );
      return;
    }

    const calc = Calc.calculateBill(state.bill);
    const snapshot = {
      id: generateId("hist"),
      savedAt: new Date().toISOString(),
      title: (state.bill.title || "").trim() || "Patungan Makan Bareng",
      date: state.bill.date || Storage.getTodayDate(),
      friends: JSON.parse(JSON.stringify(state.bill.friends)),
      items: JSON.parse(JSON.stringify(state.bill.items)),
      taxPercent: state.bill.taxPercent,
      servicePercent: state.bill.servicePercent,
      discountAmount: state.bill.discountAmount,
      extraFeeAmount: state.bill.extraFeeAmount,
      grandTotal: calc.grandTotal
    };

    state.history.unshift(snapshot);
    Storage.saveHistory(state.history);
    renderHistory();
    showToast("Tagihan tersimpan ke riwayat!");
  }

  function loadHistoryEntry(historyId) {
    const entry = state.history.find((h) => h.id === historyId);
    if (!entry) return;

    state.bill = {
      title: entry.title,
      date: entry.date,
      friends: JSON.parse(JSON.stringify(entry.friends)),
      items: JSON.parse(JSON.stringify(entry.items)),
      taxPercent: entry.taxPercent,
      servicePercent: entry.servicePercent,
      discountAmount: entry.discountAmount,
      extraFeeAmount: entry.extraFeeAmount
    };
    state.selectedFriendIdsForForm = new Set(state.bill.friends.map((f) => f.id));
    resetItemForm();
    persistDraft();
    renderAll();
    showToast(`Riwayat "${entry.title}" dimuat.`);
  }

  function deleteHistoryEntry(historyId) {
    state.history = state.history.filter((h) => h.id !== historyId);
    Storage.saveHistory(state.history);
    renderHistory();
    showToast("Riwayat dihapus.");
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleExport(format) {
    if (!state.isPro) {
      scrollToCheckout(
        "Fitur ekspor (.TXT / .CSV) memerlukan paket berbayar. Silakan selesaikan checkout manual di bawah."
      );
      return;
    }
    if (state.bill.friends.length === 0 || state.bill.items.length === 0) {
      showToast("Belum ada data tagihan untuk diekspor.");
      return;
    }

    const calc = Calc.calculateBill(state.bill);
    const slug = ((state.bill.title || "splitmate-tagihan").toLowerCase().replace(/[^a-z0-9]+/g, "-"));
    if (format === "txt") {
      downloadFile(`${slug}.txt`, Calc.formatTxtExport(state.bill, calc), "text/plain;charset=utf-8");
      showToast("File rincian .TXT diunduh.");
    } else {
      downloadFile(`${slug}.csv`, Calc.formatCsvExport(state.bill, calc), "text/csv;charset=utf-8");
      showToast("File rincian .CSV diunduh.");
    }
  }

  // ---------- Sample & Reset ----------
  function loadSampleBill() {
    const f1 = { id: generateId("fr"), name: "Rani", color: Config.AVATAR_COLORS[0] };
    const f2 = { id: generateId("fr"), name: "Dimas", color: Config.AVATAR_COLORS[1] };
    const f3 = { id: generateId("fr"), name: "Salsa", color: Config.AVATAR_COLORS[2] };
    const f4 = { id: generateId("fr"), name: "Bagas", color: Config.AVATAR_COLORS[3] };

    state.bill = {
      title: "Makan Malam Kedai Nusantara",
      date: Storage.getTodayDate(),
      friends: [f1, f2, f3, f4],
      items: [
        { id: generateId("it"), name: "Iga Bakar Madu", price: 68000, qty: 1, friendIds: [f1.id] },
        { id: generateId("it"), name: "Nasi Goreng Kampoeng", price: 42000, qty: 1, friendIds: [f2.id] },
        { id: generateId("it"), name: "Mie Nyemek Jawa", price: 38000, qty: 1, friendIds: [f3.id] },
        { id: generateId("it"), name: "Ayam Taliwang", price: 54000, qty: 1, friendIds: [f4.id] },
        {
          id: generateId("it"),
          name: "Platter Cemilan Sharing",
          price: 60000,
          qty: 1,
          friendIds: [f1.id, f2.id, f3.id, f4.id]
        },
        {
          id: generateId("it"),
          name: "Es Jeruk Segar",
          price: 15000,
          qty: 4,
          friendIds: [f1.id, f2.id, f3.id, f4.id]
        }
      ],
      taxPercent: 11,
      servicePercent: 5,
      discountAmount: 20000,
      extraFeeAmount: 0
    };

    state.selectedFriendIdsForForm = new Set([f1.id, f2.id, f3.id, f4.id]);
    resetItemForm();
    persistDraft();
    renderAll();
    showToast("Contoh tagihan makan bareng dimuat!");
  }

  function resetBill() {
    state.bill = Storage.createEmptyBill();
    state.selectedFriendIdsForForm.clear();
    resetItemForm();
    persistDraft();
    renderAll();
    showToast("Formulir tagihan direset.");
  }

  // ---------- Receipt Scan Simulation (PRO) ----------
  function resetScanModal() {
    state.scannedResult = null;
    els.receiptFileInput.value = "";
    els.receiptPreviewImg.src = "";
    els.receiptPreviewImg.classList.add("hidden");
    els.scanDropContent.classList.remove("hidden");
    els.scanProgress.classList.add("hidden");
    els.scanResultBox.classList.add("hidden");
    els.btnApplyScannedItems.disabled = true;
  }

  function runReceiptOcrSimulation(fileName) {
    els.scanProgress.classList.remove("hidden");
    els.scanResultBox.classList.add("hidden");
    els.btnApplyScannedItems.disabled = true;

    setTimeout(() => {
      const sample = Config.SAMPLE_RECEIPT_DATA;
      const detectedTitle = fileName
        ? `Struk: ${fileName.replace(/\.[^.]+$/, "").slice(0, 32)}`
        : sample.title;

      state.scannedResult = {
        title: detectedTitle,
        taxPercent: sample.taxPercent,
        servicePercent: sample.servicePercent,
        items: sample.items.map((it) => ({ ...it }))
      };

      els.scanProgress.classList.add("hidden");
      els.scanResultBox.classList.remove("hidden");
      els.scanDetectedList.innerHTML = "";

      state.scannedResult.items.forEach((it) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${it.name} (x${it.qty})</span><strong>${Calc.formatRp(it.price * it.qty)}</strong>`;
        els.scanDetectedList.appendChild(li);
      });

      els.scanDetectedMeta.textContent = `Terdeteksi PPN ${sample.taxPercent}% & Service ${sample.servicePercent}%. Item akan dibagikan ke seluruh teman di daftar (bisa diedit lagi).`;
      els.btnApplyScannedItems.disabled = false;
    }, 1100);
  }

  function handleReceiptFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Pilih file gambar struk (JPG, PNG, WEBP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      els.receiptPreviewImg.src = ev.target.result;
      els.receiptPreviewImg.classList.remove("hidden");
      els.scanDropContent.classList.add("hidden");
      runReceiptOcrSimulation(file.name);
    };
    reader.readAsDataURL(file);
  }

  function applyScannedItemsToBill() {
    if (!state.scannedResult) return;

    if (state.bill.friends.length === 0) {
      // Buat 2 teman default agar item hasil scan langsung dapat dihitung
      state.bill.friends = [
        { id: generateId("fr"), name: "Saya", color: Config.AVATAR_COLORS[0] },
        { id: generateId("fr"), name: "Teman 1", color: Config.AVATAR_COLORS[1] }
      ];
    }

    const allFriendIds = state.bill.friends.map((f) => f.id);
    if (!state.bill.title.trim()) {
      state.bill.title = state.scannedResult.title;
    }
    state.bill.taxPercent = state.scannedResult.taxPercent;
    state.bill.servicePercent = state.scannedResult.servicePercent;

    state.scannedResult.items.forEach((it) => {
      state.bill.items.push({
        id: generateId("it"),
        name: it.name,
        price: it.price,
        qty: it.qty,
        friendIds: [...allFriendIds]
      });
    });

    state.selectedFriendIdsForForm = new Set(allFriendIds);
    persistDraft();
    renderAll();
    closeModal(els.scanModal);
    showToast(`${state.scannedResult.items.length} item dari struk berhasil dimasukkan!`);
  }

  // ---------- Manual Checkout Flow (No Backend / Demo Mode) ----------
  function persistCheckout() {
    Storage.saveCheckoutState(state.checkout);
  }

  function getCheckoutComputation() {
    const plans = Config.CHECKOUT_PLANS;
    const plan = plans.find((p) => p.id === state.checkout.planId) || plans[0];
    const methods = Config.PAYMENT_METHODS;
    const method = methods.find((m) => m.id === state.checkout.paymentMethod) || methods[0];
    const memberCount = Math.max(1, Number(state.checkout.memberCount) || 1);
    const durationMonths = Math.max(1, Number(state.checkout.durationMonths) || 1);
    const totalAmount = plan.price * memberCount * durationMonths;
    return { plan, method, memberCount, durationMonths, totalAmount };
  }

  function populateCheckoutDropdowns() {
    els.checkoutPlanSelect.innerHTML = "";
    Config.CHECKOUT_PLANS.forEach((plan) => {
      const opt = document.createElement("option");
      opt.value = plan.id;
      opt.textContent = `${plan.name} — ${Calc.formatRp(plan.price)} ${plan.unitLabel}`;
      els.checkoutPlanSelect.appendChild(opt);
    });

    els.checkoutMemberSelect.innerHTML = "";
    Config.MEMBER_COUNT_OPTIONS.forEach((count) => {
      const opt = document.createElement("option");
      opt.value = String(count);
      opt.textContent = `${count} Anggota`;
      els.checkoutMemberSelect.appendChild(opt);
    });

    [els.checkoutMethodSelect, els.step4MethodSelect].forEach((selectEl) => {
      selectEl.innerHTML = "";
      Config.PAYMENT_METHODS.forEach((method) => {
        const opt = document.createElement("option");
        opt.value = method.id;
        opt.textContent = method.label;
        selectEl.appendChild(opt);
      });
    });
  }

  function renderPlanCards() {
    els.planCardsGrid.innerHTML = "";
    Config.CHECKOUT_PLANS.forEach((plan) => {
      const card = document.createElement("button");
      card.type = "button";
      const isActive = plan.id === state.checkout.planId;
      card.className = `plan-card${isActive ? " active" : ""}`;
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(isActive));

      const top = document.createElement("div");
      const badge = document.createElement("span");
      badge.className = "plan-card-badge";
      badge.textContent = plan.badge;

      const nameEl = document.createElement("h4");
      nameEl.className = "plan-card-name";
      nameEl.textContent = plan.name;

      const descEl = document.createElement("p");
      descEl.className = "plan-card-desc";
      descEl.textContent = plan.description;

      top.append(badge, nameEl, descEl);

      const priceEl = document.createElement("div");
      priceEl.className = "plan-card-price";
      priceEl.innerHTML = `${Calc.formatRp(plan.price)} <small>${plan.unitLabel}</small>`;

      card.append(top, priceEl);
      card.addEventListener("click", () => {
        state.checkout.planId = plan.id;
        persistCheckout();
        renderCheckoutAll();
      });

      els.planCardsGrid.appendChild(card);
    });
  }

  function syncCheckoutInputsFromState() {
    els.checkoutPlanSelect.value = state.checkout.planId;
    els.checkoutMemberSelect.value = String(state.checkout.memberCount);
    els.checkoutMethodSelect.value = state.checkout.paymentMethod;
    els.step4MethodSelect.value = state.checkout.paymentMethod;

    if (document.activeElement !== els.checkoutQtyInput) {
      els.checkoutQtyInput.value = String(state.checkout.durationMonths);
    }
    if (document.activeElement !== els.buyerName) {
      els.buyerName.value = state.checkout.buyer.name;
    }
    if (document.activeElement !== els.buyerEmail) {
      els.buyerEmail.value = state.checkout.buyer.email;
    }
    if (document.activeElement !== els.buyerWhatsapp) {
      els.buyerWhatsapp.value = state.checkout.buyer.whatsapp;
    }
  }

  function buildCheckoutWhatsAppMessage() {
    const info = getCheckoutComputation();
    const buyerName = state.checkout.buyer.name.trim() || "-";
    const buyerEmail = state.checkout.buyer.email.trim() || "-";
    const buyerWa = state.checkout.buyer.whatsapp.trim() || "-";

    return [
      "Halo Admin SplitMate, saya ingin konfirmasi pembayaran pesanan:",
      `- Paket: ${info.plan.name} (${info.memberCount} Anggota x ${info.durationMonths} Bulan)`,
      `- Total Harga: ${Calc.formatRp(info.totalAmount)}`,
      `- Nama Pembeli: ${buyerName}`,
      `- Email: ${buyerEmail}`,
      `- No. WhatsApp: ${buyerWa}`,
      `- Metode Pembayaran: ${info.method.label}`,
      "Status: Menunggu konfirmasi pembayaran (Mode demo, bukan pembayaran sungguhan)."
    ].join("\n");
  }

  function renderCheckoutSummary() {
    const info = getCheckoutComputation();
    const isPending = state.checkout.orderStatus === "Menunggu konfirmasi pembayaran";

    els.summaryPlanName.textContent = info.plan.name;
    els.summaryPlanUnitPrice.textContent = `${Calc.formatRp(info.plan.price)} ${info.plan.unitLabel}`;
    els.summaryMemberCount.textContent = `${info.memberCount} Anggota`;
    els.summaryDurationCount.textContent = `${info.durationMonths} Bulan`;
    els.summaryPaymentMethod.textContent = info.method.label;
    els.summaryCheckoutTotal.textContent = Calc.formatRp(info.totalAmount);

    const buyerName = state.checkout.buyer.name.trim();
    els.summaryBuyerRow.classList.toggle("hidden", !buyerName);
    els.summaryBuyerName.textContent = buyerName || "-";

    els.sidebarOrderStatusPill.textContent = isPending
      ? "Menunggu konfirmasi pembayaran"
      : "Draft Pesanan";
    els.sidebarOrderStatusPill.classList.toggle("pending", isPending);

    // Step 2 review detail
    els.step2SummaryDetail.innerHTML = "";
    const rows = [
      ["Paket Dipilih", info.plan.name],
      ["Harga Satuan", `${Calc.formatRp(info.plan.price)} ${info.plan.unitLabel}`],
      ["Jumlah Anggota", `${info.memberCount} Anggota`],
      ["Durasi / Jumlah", `${info.durationMonths} Bulan`],
      ["Metode Pembayaran", info.method.label],
      ["Total Harga", Calc.formatRp(info.totalAmount)]
    ];
    rows.forEach(([label, val], idx) => {
      const row = document.createElement("div");
      row.className = `review-row${idx === rows.length - 1 ? " total-row" : ""}`;
      const k = document.createElement("span");
      k.textContent = label;
      const v = document.createElement("strong");
      v.textContent = val;
      row.append(k, v);
      els.step2SummaryDetail.appendChild(row);
    });
  }

  function renderStep4Instructions() {
    const info = getCheckoutComputation();
    els.step4TotalAmount.textContent = Calc.formatRp(info.totalAmount);
    els.step4InstructionBox.innerHTML = "";

    const title = document.createElement("h4");
    title.className = "instruction-title";

    const desc = document.createElement("p");
    desc.className = "instruction-desc";

    if (info.method.id === "transfer") {
      title.textContent = "Instruksi Transfer Bank";
      desc.textContent = `Silakan transfer sesuai nominal ${Calc.formatRp(
        info.totalAmount
      )} ke rekening placeholder berikut:`;

      const tokenBox = document.createElement("div");
      tokenBox.className = "placeholder-token-box";

      const code = document.createElement("span");
      code.className = "placeholder-code";
      code.textContent = "[REKENING]";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-outline btn-xs";
      copyBtn.textContent = "Salin [REKENING]";
      copyBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText("[REKENING]");
          } else {
            fallbackCopy("[REKENING]");
          }
          showToast("Placeholder [REKENING] disalin.");
        } catch (_) {
          fallbackCopy("[REKENING]");
          showToast("Placeholder [REKENING] disalin.");
        }
      });

      tokenBox.append(code, copyBtn);
      els.step4InstructionBox.append(title, desc, tokenBox);
    } else {
      title.textContent = "Instruksi Pembayaran QRIS";
      desc.textContent = `Silakan scan placeholder QRIS berikut dengan nominal ${Calc.formatRp(
        info.totalAmount
      )}:`;

      const frame = document.createElement("div");
      frame.className = "qris-placeholder-frame";

      const code = document.createElement("span");
      code.className = "placeholder-code";
      code.textContent = "[QRIS]";

      const note = document.createElement("span");
      note.className = "qris-placeholder-note";
      note.textContent = "Placeholder QRIS demo — bukan kode pembayaran sungguhan";

      frame.append(code, note);
      els.step4InstructionBox.append(title, desc, frame);
    }
  }

  function renderStep5Confirmation() {
    els.waMessagePreview.textContent = buildCheckoutWhatsAppMessage();
    if (state.checkout.proofFileName) {
      els.proofDropText.textContent = `File terpilih: ${state.checkout.proofFileName}`;
    } else {
      els.proofDropText.textContent = "Klik untuk pilih file bukti bayar (JPG, PNG, PDF)";
    }
    if (state.proofPreviewUrl) {
      els.proofPreviewImg.src = state.proofPreviewUrl;
      els.proofPreviewImg.classList.remove("hidden");
    } else {
      els.proofPreviewImg.classList.add("hidden");
    }
  }

  function renderStep6OrderReceived() {
    const info = getCheckoutComputation();
    const statusText = state.checkout.orderStatus || "Menunggu konfirmasi pembayaran";
    els.orderStatusBadge.textContent = statusText;

    els.orderReceivedReceipt.innerHTML = "";
    const confirmLabel =
      state.checkout.proofMethod === "whatsapp"
        ? "Tombol WhatsApp (Pesan Otomatis)"
        : `Upload Bukti (${state.checkout.proofFileName || "Bukti terlampir"})`;

    const rows = [
      ["ID Pesanan (Demo)", state.checkout.orderId || "-"],
      ["Status Pesanan", statusText],
      ["Paket", `${info.plan.name} (${info.memberCount} Anggota x ${info.durationMonths} Bulan)`],
      ["Total Harga", Calc.formatRp(info.totalAmount)],
      ["Nama Pembeli", state.checkout.buyer.name || "-"],
      ["Email", state.checkout.buyer.email || "-"],
      ["Nomor WhatsApp", state.checkout.buyer.whatsapp || "-"],
      ["Metode Pembayaran", info.method.label],
      ["Konfirmasi Bukti", confirmLabel]
    ];

    if (state.checkout.proofNote) {
      rows.push(["Catatan", state.checkout.proofNote]);
    }

    rows.forEach(([label, val], idx) => {
      const row = document.createElement("div");
      row.className = `review-row${idx === 3 ? " total-row" : ""}`;
      const k = document.createElement("span");
      k.textContent = label;
      const v = document.createElement("strong");
      v.textContent = val;
      row.append(k, v);
      els.orderReceivedReceipt.appendChild(row);
    });
  }

  function renderCheckoutSteps() {
    const activeStep = state.checkout.step;
    const isFinalized = state.checkout.orderStatus === "Menunggu konfirmasi pembayaran";

    document.querySelectorAll(".stepper-item").forEach((btn) => {
      const stepNum = Number(btn.dataset.checkoutStep);
      btn.classList.toggle("active", stepNum === activeStep);
      btn.classList.toggle("completed", stepNum < activeStep);
      if (isFinalized) {
        btn.disabled = stepNum !== 6;
      } else {
        btn.disabled = stepNum > activeStep;
      }
    });

    for (let i = 1; i <= 6; i++) {
      const panel = document.getElementById(`checkoutStep${i}`);
      if (panel) {
        panel.classList.toggle("hidden", i !== activeStep);
      }
    }
  }

  function renderCheckoutAll() {
    renderPlanCards();
    syncCheckoutInputsFromState();
    renderCheckoutSummary();
    renderStep4Instructions();
    renderStep5Confirmation();
    renderStep6OrderReceived();
    renderCheckoutSteps();
  }

  function goToCheckoutStep(stepNum) {
    state.checkout.step = stepNum;
    persistCheckout();
    renderCheckoutAll();
  }

  function validateBuyerFormSubmit() {
    const nameOk = validateLettersField(
      els.buyerName,
      els.buyerNameError,
      "Nama pembeli wajib diisi."
    );

    const emailVal = els.buyerEmail.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let emailOk = true;
    if (!emailVal) {
      setFieldError(els.buyerEmail, els.buyerEmailError, "Email pembeli wajib diisi.");
      emailOk = false;
    } else if (!emailRegex.test(emailVal)) {
      setFieldError(
        els.buyerEmail,
        els.buyerEmailError,
        "Format email tidak valid (contoh: budi@email.com)."
      );
      emailOk = false;
    } else {
      clearFieldError(els.buyerEmail, els.buyerEmailError);
    }

    const waOk = validateDigitsField(els.buyerWhatsapp, els.buyerWhatsappError, {
      minLength: 9,
      emptyMessage: "Nomor WhatsApp wajib diisi.",
      minLengthMessage: "Nomor WhatsApp minimal 9 digit (hanya boleh angka)."
    });

    if (nameOk && emailOk && waOk) {
      state.checkout.buyer = {
        name: els.buyerName.value.trim(),
        email: emailVal,
        whatsapp: els.buyerWhatsapp.value.trim()
      };
      persistCheckout();
      return true;
    }
    return false;
  }

  function finalizeCheckoutOrder(proofMethod, noteText) {
    state.checkout.proofMethod = proofMethod;
    state.checkout.proofNote = (noteText || "").trim();
    state.checkout.orderId = `SM-DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    state.checkout.orderStatus = "Menunggu konfirmasi pembayaran";
    state.checkout.submittedAt = new Date().toISOString();
    state.checkout.step = 6;
    persistCheckout();
    renderPlanStatus();
    renderCheckoutAll();
    showToast("Pesanan diterima — Status: Menunggu konfirmasi pembayaran.");
  }

  function resetCheckoutOrder() {
    state.checkout = Storage.createDefaultCheckoutState();
    state.proofPreviewUrl = "";
    state.proofFileSelected = false;
    els.paymentProofInput.value = "";
    els.proofNoteInput.value = "";
    clearFieldError(els.proofDropzone, els.proofUploadError);
    clearFieldError(els.buyerName, els.buyerNameError);
    clearFieldError(els.buyerEmail, els.buyerEmailError);
    clearFieldError(els.buyerWhatsapp, els.buyerWhatsappError);
    clearFieldError(els.checkoutQtyInput, els.checkoutQtyError);
    persistCheckout();
    renderPlanStatus();
    renderCheckoutAll();
    showToast("Siap membuat pesanan demo baru.");
  }

  // ---------- Event Listeners ----------
  function bindEvents() {
    els.billTitle.addEventListener("input", () => {
      state.bill.title = els.billTitle.value;
      persistDraft();
      renderSummary();
    });

    els.billDate.addEventListener("change", () => {
      state.bill.date = els.billDate.value;
      persistDraft();
      renderSummary();
    });

    bindLettersOnlyInput(els.friendNameInput, els.friendNameError);

    els.friendForm.addEventListener("submit", (e) => {
      e.preventDefault();
      addFriend(els.friendNameInput.value);
    });

    bindDigitsOnlyInput(els.itemPrice, els.itemPriceError, updateItemSubtotalPreview);
    bindDigitsOnlyInput(els.itemQty, els.itemQtyError, updateItemSubtotalPreview);

    els.btnSelectAllFriends.addEventListener("click", () => {
      state.selectedFriendIdsForForm = new Set(state.bill.friends.map((f) => f.id));
      renderItemFriendSelector();
    });

    els.btnClearFriends.addEventListener("click", () => {
      state.selectedFriendIdsForForm.clear();
      renderItemFriendSelector();
    });

    els.itemForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitItemForm();
    });

    els.btnCancelEditItem.addEventListener("click", () => {
      clearFieldError(els.itemPrice, els.itemPriceError);
      clearFieldError(els.itemQty, els.itemQtyError);
      resetItemForm();
    });

    [
      [els.taxPercent, "taxPercent"],
      [els.servicePercent, "servicePercent"]
    ].forEach(([inputEl, key]) => {
      inputEl.addEventListener("input", () => {
        state.bill[key] = Math.max(0, Number(inputEl.value) || 0);
        persistDraft();
        renderEventInputs();
        renderSummary();
      });
    });

    bindDigitsOnlyInput(els.discountAmount, els.discountAmountError, (val) => {
      state.bill.discountAmount = Math.max(0, Number(val) || 0);
      persistDraft();
      renderSummary();
    });

    bindDigitsOnlyInput(els.extraFeeAmount, els.extraFeeAmountError, (val) => {
      state.bill.extraFeeAmount = Math.max(0, Number(val) || 0);
      persistDraft();
      renderSummary();
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.target;
        const val = Number(btn.dataset.val) || 0;
        state.bill[key] = val;
        persistDraft();
        renderEventInputs();
        renderSummary();
      });
    });

    els.btnCopyWhatsApp.addEventListener("click", copyWhatsAppSummary);
    els.btnSaveHistory.addEventListener("click", saveCurrentToHistory);
    els.btnExportTxt.addEventListener("click", () => handleExport("txt"));
    els.btnExportCsv.addEventListener("click", () => handleExport("csv"));
    els.btnLoadSample.addEventListener("click", loadSampleBill);
    els.btnResetBill.addEventListener("click", resetBill);

    // Checkout navigation triggers
    els.btnUpgradeHeader.addEventListener("click", () => scrollToCheckout());
    els.btnOpenUpgradeCard.addEventListener("click", () => scrollToCheckout());
    els.btnJumpToOrderStatus.addEventListener("click", () => scrollToCheckout());
    document.querySelectorAll("[data-open-upgrade]").forEach((el) => {
      el.addEventListener("click", () => scrollToCheckout());
    });

    // Checkout dropdowns & inputs
    els.checkoutPlanSelect.addEventListener("change", () => {
      state.checkout.planId = els.checkoutPlanSelect.value;
      persistCheckout();
      renderCheckoutAll();
    });

    els.checkoutMemberSelect.addEventListener("change", () => {
      state.checkout.memberCount = Math.max(1, Number(els.checkoutMemberSelect.value) || 1);
      persistCheckout();
      renderCheckoutAll();
    });

    [els.checkoutMethodSelect, els.step4MethodSelect].forEach((selectEl) => {
      selectEl.addEventListener("change", () => {
        state.checkout.paymentMethod = selectEl.value;
        persistCheckout();
        renderCheckoutAll();
      });
    });

    bindDigitsOnlyInput(els.checkoutQtyInput, els.checkoutQtyError, (val) => {
      const num = parseInt(val, 10);
      if (Number.isFinite(num) && num >= 1) {
        state.checkout.durationMonths = num;
        persistCheckout();
        renderCheckoutSummary();
      }
    });

    // Stepper navigation buttons
    document.querySelectorAll(".stepper-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetStep = Number(btn.dataset.checkoutStep);
        if (targetStep && targetStep < state.checkout.step && state.checkout.orderStatus !== "Menunggu konfirmasi pembayaran") {
          goToCheckoutStep(targetStep);
        }
      });
    });

    els.btnToStep2.addEventListener("click", () => {
      const qtyOk = validateDigitsField(els.checkoutQtyInput, els.checkoutQtyError, {
        minValue: 1,
        emptyMessage: "Jumlah/durasi wajib diisi (hanya angka).",
        minValueMessage: "Jumlah/durasi minimal 1 bulan."
      });
      if (!qtyOk) {
        showToast("Periksa kembali jumlah/durasi paket (hanya boleh angka).");
        return;
      }
      state.checkout.durationMonths = Math.max(1, parseInt(els.checkoutQtyInput.value, 10) || 1);
      goToCheckoutStep(2);
    });

    els.btnBackToStep1.addEventListener("click", () => goToCheckoutStep(1));
    els.btnToStep3.addEventListener("click", () => goToCheckoutStep(3));
    els.btnBackToStep2.addEventListener("click", () => goToCheckoutStep(2));

    // Buyer form validations (huruf vs angka + email)
    bindLettersOnlyInput(els.buyerName, els.buyerNameError, (val) => {
      state.checkout.buyer.name = val;
      persistCheckout();
      renderCheckoutSummary();
    });

    els.buyerEmail.addEventListener("input", () => {
      clearFieldError(els.buyerEmail, els.buyerEmailError);
      state.checkout.buyer.email = els.buyerEmail.value;
      persistCheckout();
    });

    bindDigitsOnlyInput(els.buyerWhatsapp, els.buyerWhatsappError, (val) => {
      state.checkout.buyer.whatsapp = val;
      persistCheckout();
    });

    els.buyerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateBuyerFormSubmit()) {
        showToast("Mohon periksa kembali data pembeli Anda.");
        return;
      }
      goToCheckoutStep(4);
    });

    els.btnBackToStep3.addEventListener("click", () => goToCheckoutStep(3));
    els.btnToStep5.addEventListener("click", () => goToCheckoutStep(5));
    els.btnBackToStep4.addEventListener("click", () => goToCheckoutStep(4));

    // Step 5: Upload proof & WhatsApp confirmation
    els.paymentProofInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      state.proofFileSelected = true;
      state.checkout.proofFileName = file.name;
      clearFieldError(els.proofDropzone, els.proofUploadError);

      if (file.type && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          state.proofPreviewUrl = ev.target.result;
          renderStep5Confirmation();
        };
        reader.readAsDataURL(file);
      } else {
        state.proofPreviewUrl = "";
        renderStep5Confirmation();
      }
      persistCheckout();
    });

    els.proofUploadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.proofFileSelected && !state.checkout.proofFileName) {
        setFieldError(
          els.proofDropzone,
          els.proofUploadError,
          "Silakan pilih file bukti pembayaran terlebih dahulu."
        );
        showToast("Pilih file bukti bayar sebelum mengirim konfirmasi.");
        return;
      }
      clearFieldError(els.proofDropzone, els.proofUploadError);
      finalizeCheckoutOrder("upload", els.proofNoteInput.value);
    });

    els.btnConfirmViaWhatsApp.addEventListener("click", () => {
      const msg = buildCheckoutWhatsAppMessage();
      const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      finalizeCheckoutOrder("whatsapp", "");
    });

    els.btnCopyCheckoutWa.addEventListener("click", async () => {
      const msg = buildCheckoutWhatsAppMessage();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(msg);
        } else {
          fallbackCopy(msg);
        }
        showToast("Pesan konfirmasi WhatsApp disalin!");
      } catch (_) {
        fallbackCopy(msg);
        showToast("Pesan konfirmasi WhatsApp disalin!");
      }
    });

    els.btnNewOrder.addEventListener("click", resetCheckoutOrder);
    els.btnBackToCalculator.addEventListener("click", () => {
      if (els.calculatorSection) {
        els.calculatorSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Scan receipt modal
    els.btnOpenScan.addEventListener("click", () => {
      if (!state.isPro) {
        scrollToCheckout(
          "Fitur Scan Struk memerlukan paket berbayar. Silakan selesaikan checkout manual di bawah."
        );
        return;
      }
      resetScanModal();
      openModal(els.scanModal);
    });

    els.scanDropzone.addEventListener("click", () => els.receiptFileInput.click());
    els.receiptFileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleReceiptFile(e.target.files[0]);
      }
    });

    els.scanDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      els.scanDropzone.classList.add("dragover");
    });
    els.scanDropzone.addEventListener("dragleave", () => {
      els.scanDropzone.classList.remove("dragover");
    });
    els.scanDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      els.scanDropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleReceiptFile(e.dataTransfer.files[0]);
      }
    });

    els.btnUseSampleReceipt.addEventListener("click", () => {
      els.scanDropContent.classList.remove("hidden");
      els.receiptPreviewImg.classList.add("hidden");
      runReceiptOcrSimulation("Struk_Kafe_Senja.jpg");
    });

    els.btnApplyScannedItems.addEventListener("click", applyScannedItemsToBill);

    // Close modal buttons & backdrop
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-close-modal");
        const modal = document.getElementById(targetId);
        if (modal) closeModal(modal);
      });
    });

    els.scanModal.addEventListener("click", (e) => {
      if (e.target === els.scanModal) closeModal(els.scanModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(els.scanModal);
      }
    });
  }

  // Initialize app
  state.selectedFriendIdsForForm = new Set(state.bill.friends.map((f) => f.id));
  populateCheckoutDropdowns();
  bindEvents();
  renderAll();
  updateItemSubtotalPreview();
})();
