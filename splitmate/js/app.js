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
    isPro: Storage.loadIsPro(),
    selectedFriendIdsForForm: new Set(),
    editingItemId: null,
    selectedPaymentMethod: "qris",
    scannedResult: null,
    toastTimer: null
  };

  // Cached DOM references
  const els = {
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
    friendsEmpty: document.getElementById("friendsEmpty"),
    friendsList: document.getElementById("friendsList"),
    freeFriendBanner: document.getElementById("freeFriendBanner"),

    itemCountBadge: document.getElementById("itemCountBadge"),
    itemForm: document.getElementById("itemForm"),
    itemName: document.getElementById("itemName"),
    itemPrice: document.getElementById("itemPrice"),
    itemQty: document.getElementById("itemQty"),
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
    extraFeeAmount: document.getElementById("extraFeeAmount"),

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
    proActiveCard: document.getElementById("proActiveCard"),
    btnDowngradeDemo: document.getElementById("btnDowngradeDemo"),

    upgradeModal: document.getElementById("upgradeModal"),
    upgradeReasonText: document.getElementById("upgradeReasonText"),
    paymentPreviewBox: document.getElementById("paymentPreviewBox"),
    midtransPaymentAnchor: document.getElementById("midtransPaymentAnchor"),
    btnPayMidtrans: document.getElementById("btnPayMidtrans"),
    btnSimulatePayment: document.getElementById("btnSimulatePayment"),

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

  // ---------- Modals ----------
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function openUpgradeModal(reasonText) {
    els.upgradeReasonText.textContent =
      reasonText ||
      "Nikmati jumlah teman tak terbatas, riwayat tanpa batas, scan foto struk, dan ekspor rincian.";
    els.midtransPaymentAnchor.href = Config.MIDTRANS_PAYMENT_LINK;
    els.midtransPaymentAnchor.textContent = Config.MIDTRANS_PAYMENT_LINK;
    els.btnPayMidtrans.href = Config.MIDTRANS_PAYMENT_LINK;
    renderPaymentPreview();
    openModal(els.upgradeModal);
  }

  function renderPaymentPreview() {
    const method = state.selectedPaymentMethod;
    document.querySelectorAll(".payment-method-card").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.method === method);
    });

    if (method === "qris") {
      els.paymentPreviewBox.innerHTML = `
        <strong>QRIS Midtrans Sandbox</strong>
        <p style="margin:4px 0 0;color:#475569;">
          Scan QR melalui aplikasi e-wallet atau mobile banking apa saja (OVO, DANA, ShopeePay, BCA, Mandiri). Nominal otomatis: <strong>Rp 15.000</strong>.
        </p>
      `;
    } else if (method === "gopay") {
      els.paymentPreviewBox.innerHTML = `
        <strong>GoPay Instant (Sandbox)</strong>
        <p style="margin:4px 0 0;color:#475569;">
          Anda akan diarahkan ke aplikasi Gojek / halaman Midtrans GoPay Simulator untuk menyelesaikan pembayaran <strong>Rp 15.000</strong>.
        </p>
      `;
    } else {
      els.paymentPreviewBox.innerHTML = `
        <strong>Virtual Account (BCA / BNI / Mandiri)</strong>
        <p style="margin:4px 0 0;color:#475569;">
          Kode VA Sandbox: <code>8801 0812 3456 7890</code> &bull; Total: <strong>Rp 15.000</strong>. Verifikasi otomatis oleh Midtrans.
        </p>
      `;
    }
  }

  // ---------- Rendering ----------
  function renderPlanStatus() {
    if (state.isPro) {
      els.planBadge.textContent = "PRO ✨";
      els.planBadge.className = "plan-badge plan-pro";
      els.btnUpgradeHeader.classList.add("hidden");
      els.proPromoCard.classList.add("hidden");
      els.proActiveCard.classList.remove("hidden");
      els.scanProBadge.classList.add("hidden");
      document.querySelectorAll(".export-pro-badge").forEach((b) => b.classList.add("hidden"));
    } else {
      els.planBadge.textContent = "FREE";
      els.planBadge.className = "plan-badge plan-free";
      els.btnUpgradeHeader.classList.remove("hidden");
      els.proPromoCard.classList.remove("hidden");
      els.proActiveCard.classList.add("hidden");
      els.scanProBadge.classList.remove("hidden");
      document.querySelectorAll(".export-pro-badge").forEach((b) => b.classList.remove("hidden"));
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
    els.discountAmount.value = state.bill.discountAmount;
    els.extraFeeAmount.value = state.bill.extraFeeAmount;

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
  }

  // ---------- Friend Actions ----------
  function addFriend(name) {
    const clean = name.trim();
    if (!clean) {
      showToast("Masukkan nama teman terlebih dahulu.");
      return;
    }

    if (!state.isPro && state.bill.friends.length >= Config.FREE_MAX_FRIENDS) {
      openUpgradeModal(
        `Paket Free maksimal ${Config.FREE_MAX_FRIENDS} teman. Upgrade ke SplitMate Pro (Rp 15.000) untuk menambah teman tanpa batas!`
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
    const price = Number(els.itemPrice.value);
    const qty = Math.max(1, parseInt(els.itemQty.value, 10) || 1);

    if (!name) {
      showToast("Nama menu/item tidak boleh kosong.");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      showToast("Masukkan harga item yang valid (> 0).");
      return;
    }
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
      openUpgradeModal(
        `Paket Free maksimal menyimpan ${Config.FREE_MAX_HISTORY} riwayat split bill. Upgrade ke Pro untuk riwayat tak terbatas!`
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
      openUpgradeModal(
        "Fitur ekspor rincian ke file (.TXT / .CSV) khusus untuk pengguna SplitMate Pro (Rp 15.000)."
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

    els.friendForm.addEventListener("submit", (e) => {
      e.preventDefault();
      addFriend(els.friendNameInput.value);
    });

    els.itemPrice.addEventListener("input", updateItemSubtotalPreview);
    els.itemQty.addEventListener("input", updateItemSubtotalPreview);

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

    els.btnCancelEditItem.addEventListener("click", resetItemForm);

    [
      [els.taxPercent, "taxPercent"],
      [els.servicePercent, "servicePercent"],
      [els.discountAmount, "discountAmount"],
      [els.extraFeeAmount, "extraFeeAmount"]
    ].forEach(([inputEl, key]) => {
      inputEl.addEventListener("input", () => {
        state.bill[key] = Math.max(0, Number(inputEl.value) || 0);
        persistDraft();
        renderEventInputs();
        renderSummary();
      });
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

    // Upgrade modal triggers
    els.btnUpgradeHeader.addEventListener("click", () => openUpgradeModal());
    els.btnOpenUpgradeCard.addEventListener("click", () => openUpgradeModal());
    document.querySelectorAll("[data-open-upgrade]").forEach((el) => {
      el.addEventListener("click", () => openUpgradeModal());
    });

    // Payment method selection
    document.querySelectorAll(".payment-method-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedPaymentMethod = card.dataset.method;
        renderPaymentPreview();
      });
    });

    // Simulate payment success (Midtrans Sandbox Mode)
    els.btnSimulatePayment.addEventListener("click", () => {
      state.isPro = true;
      Storage.saveIsPro(true);
      closeModal(els.upgradeModal);
      renderAll();
      showToast("Pembayaran Sandbox berhasil! Selamat, akun Anda kini SplitMate PRO ✨");
    });

    els.btnDowngradeDemo.addEventListener("click", () => {
      state.isPro = false;
      Storage.saveIsPro(false);
      renderAll();
      showToast("Status dikembalikan ke paket FREE (untuk demo).");
    });

    // Scan receipt modal
    els.btnOpenScan.addEventListener("click", () => {
      if (!state.isPro) {
        openUpgradeModal(
          "Fitur Scan / Upload Foto Struk otomatis tersedia di paket SplitMate Pro (Rp 15.000)."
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

    [els.upgradeModal, els.scanModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(els.upgradeModal);
        closeModal(els.scanModal);
      }
    });
  }

  // Initialize app
  state.selectedFriendIdsForForm = new Set(state.bill.friends.map((f) => f.id));
  bindEvents();
  renderAll();
  updateItemSubtotalPreview();
})();
