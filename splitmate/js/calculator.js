/**
 * SplitMate Calculation & Formatting Engine
 */
window.SplitMateCalculator = (function () {
  function formatRp(amount) {
    const rounded = Math.round(Number(amount) || 0);
    const absStr = Math.abs(rounded).toLocaleString("id-ID");
    return rounded < 0 ? `-Rp ${absStr}` : `Rp ${absStr}`;
  }

  function formatDateId(dateStr) {
    if (!dateStr) return "-";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    const months = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const monthName = months[monthIndex] || parts[1];
    return `${parseInt(parts[2], 10)} ${monthName} ${parts[0]}`;
  }

  /**
   * Menghitung pembagian tagihan secara proporsional per teman.
   * Rumus:
   * - Subtotal tiap item = price * qty, dibagi rata kepada teman yang memilih item tsb.
   * - Pajak = assignedSubtotal * (taxPercent / 100)
   * - Service = assignedSubtotal * (servicePercent / 100)
   * - Penyesuaian (pajak, service, biaya tambahan, diskon) dibagi proporsional
   *   berdasarkan rasio (personSubtotal / assignedSubtotal).
   */
  function calculateBill(bill) {
    const friends = Array.isArray(bill.friends) ? bill.friends : [];
    const items = Array.isArray(bill.items) ? bill.items : [];
    const taxPercent = Math.max(0, Number(bill.taxPercent) || 0);
    const servicePercent = Math.max(0, Number(bill.servicePercent) || 0);
    const discountAmount = Math.max(0, Number(bill.discountAmount) || 0);
    const extraFeeAmount = Math.max(0, Number(bill.extraFeeAmount) || 0);

    const friendMap = new Map();
    friends.forEach((friend) => {
      friendMap.set(friend.id, {
        friend,
        subtotal: 0,
        taxShare: 0,
        serviceShare: 0,
        extraShare: 0,
        discountShare: 0,
        totalPay: 0,
        items: []
      });
    });

    let assignedSubtotal = 0;
    let unassignedSubtotal = 0;
    const unassignedItems = [];

    items.forEach((item) => {
      const qty = Math.max(1, Number(item.qty) || 1);
      const unitPrice = Math.max(0, Number(item.price) || 0);
      const itemTotal = unitPrice * qty;
      const validFriendIds = (Array.isArray(item.friendIds) ? item.friendIds : []).filter((id) =>
        friendMap.has(id)
      );

      if (validFriendIds.length === 0) {
        unassignedSubtotal += itemTotal;
        unassignedItems.push(item);
        return;
      }

      assignedSubtotal += itemTotal;
      const splitCount = validFriendIds.length;
      const perPersonItemShare = itemTotal / splitCount;

      validFriendIds.forEach((fid) => {
        const entry = friendMap.get(fid);
        entry.subtotal += perPersonItemShare;
        entry.items.push({
          name: item.name,
          qty,
          itemTotal,
          splitCount,
          share: perPersonItemShare
        });
      });
    });

    const taxTotal = assignedSubtotal * (taxPercent / 100);
    const serviceTotal = assignedSubtotal * (servicePercent / 100);
    const rawGrandTotal = assignedSubtotal + taxTotal + serviceTotal + extraFeeAmount - discountAmount;
    const grandTotal = Math.max(0, rawGrandTotal);

    const effectiveDiscount =
      rawGrandTotal < 0
        ? assignedSubtotal + taxTotal + serviceTotal + extraFeeAmount
        : discountAmount;

    const personBreakdowns = [];
    friendMap.forEach((entry) => {
      const ratio = assignedSubtotal > 0 ? entry.subtotal / assignedSubtotal : 0;
      const taxShare = taxTotal * ratio;
      const serviceShare = serviceTotal * ratio;
      const extraShare = extraFeeAmount * ratio;
      const discountShare = effectiveDiscount * ratio;
      const totalPay = Math.max(0, entry.subtotal + taxShare + serviceShare + extraShare - discountShare);

      personBreakdowns.push({
        friend: entry.friend,
        subtotal: entry.subtotal,
        taxShare,
        serviceShare,
        extraShare,
        discountShare,
        totalPay,
        items: entry.items
      });
    });

    return {
      assignedSubtotal,
      unassignedSubtotal,
      unassignedItems,
      taxPercent,
      servicePercent,
      taxTotal,
      serviceTotal,
      extraFeeAmount,
      discountAmount: effectiveDiscount,
      grandTotal,
      personBreakdowns
    };
  }

  function formatWhatsAppMessage(bill, calc) {
    const title = (bill.title || "").trim() || "Patungan Makan Bareng";
    const dateLabel = formatDateId(bill.date);
    const lines = [
      `*SplitMate — ${title}*`,
      `Tanggal: ${dateLabel}`,
      `--------------------------------`,
      `Subtotal Pesanan: ${formatRp(calc.assignedSubtotal)}`
    ];

    if (calc.taxPercent > 0) {
      lines.push(`Pajak (${calc.taxPercent}%): ${formatRp(calc.taxTotal)}`);
    }
    if (calc.servicePercent > 0) {
      lines.push(`Service (${calc.servicePercent}%): ${formatRp(calc.serviceTotal)}`);
    }
    if (calc.extraFeeAmount > 0) {
      lines.push(`Biaya Tambahan: ${formatRp(calc.extraFeeAmount)}`);
    }
    if (calc.discountAmount > 0) {
      lines.push(`Diskon: -${formatRp(calc.discountAmount)}`);
    }
    lines.push(`*Total Tagihan: ${formatRp(calc.grandTotal)}*`);
    lines.push(`--------------------------------`);
    lines.push(`*Rincian Per Orang:*`);

    calc.personBreakdowns.forEach((p, idx) => {
      const taxAndService = p.taxShare + p.serviceShare;
      lines.push(`${idx + 1}. *${p.friend.name}*: *${formatRp(p.totalPay)}*`);
      lines.push(
        `   (Pesanan ${formatRp(p.subtotal)} + Pajak/Service ${formatRp(taxAndService)}` +
          (p.extraShare > 0 ? ` + Tambahan ${formatRp(p.extraShare)}` : "") +
          (p.discountShare > 0 ? ` - Diskon ${formatRp(p.discountShare)}` : "") +
          `)`
      );
    });

    lines.push(`--------------------------------`);
    lines.push(`Dihitung otomatis dengan SplitMate`);

    return lines.join("\n");
  }

  function formatTxtExport(bill, calc) {
    const title = (bill.title || "").trim() || "Patungan Makan Bareng";
    const lines = [
      "============================================",
      `SPLITMATE - RINCIAN TAGIHAN`,
      `Acara   : ${title}`,
      `Tanggal : ${formatDateId(bill.date)}`,
      "============================================",
      "",
      "DAFTAR PESANAN:"
    ];

    const friendNameById = new Map(bill.friends.map((f) => [f.id, f.name]));
    bill.items.forEach((item, index) => {
      const total = (Number(item.price) || 0) * (Number(item.qty) || 1);
      const owners = (item.friendIds || [])
        .map((id) => friendNameById.get(id))
        .filter(Boolean)
        .join(", ");
      lines.push(
        `${index + 1}. ${item.name} (x${item.qty || 1}) - ${formatRp(total)} [${owners || "Belum dipilih"}]`
      );
    });

    lines.push("");
    lines.push("RINGKASAN TOTAL:");
    lines.push(`Subtotal        : ${formatRp(calc.assignedSubtotal)}`);
    lines.push(`Pajak (${calc.taxPercent}%)    : ${formatRp(calc.taxTotal)}`);
    lines.push(`Service (${calc.servicePercent}%)  : ${formatRp(calc.serviceTotal)}`);
    if (calc.extraFeeAmount > 0) {
      lines.push(`Biaya Tambahan  : ${formatRp(calc.extraFeeAmount)}`);
    }
    if (calc.discountAmount > 0) {
      lines.push(`Diskon          : -${formatRp(calc.discountAmount)}`);
    }
    lines.push(`TOTAL TAGIHAN   : ${formatRp(calc.grandTotal)}`);
    lines.push("");
    lines.push("RINCIAN PER ORANG:");

    calc.personBreakdowns.forEach((p) => {
      lines.push(
        `- ${p.friend.name}: ${formatRp(p.totalPay)} ` +
          `(Subtotal: ${formatRp(p.subtotal)}, Pajak: ${formatRp(p.taxShare)}, Service: ${formatRp(p.serviceShare)}` +
          (p.extraShare > 0 ? `, Tambahan: ${formatRp(p.extraShare)}` : "") +
          (p.discountShare > 0 ? `, Diskon: -${formatRp(p.discountShare)}` : "") +
          `)`
      );
    });

    return lines.join("\n");
  }

  function escapeCsv(value) {
    const str = String(value ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function formatCsvExport(bill, calc) {
    const rows = [
      ["Nama", "Subtotal Pesanan", "Porsi Pajak", "Porsi Service", "Porsi Biaya Tambahan", "Porsi Diskon", "Total Bayar"]
    ];

    calc.personBreakdowns.forEach((p) => {
      rows.push([
        p.friend.name,
        Math.round(p.subtotal),
        Math.round(p.taxShare),
        Math.round(p.serviceShare),
        Math.round(p.extraShare),
        Math.round(p.discountShare),
        Math.round(p.totalPay)
      ]);
    });

    rows.push([]);
    rows.push(["Acara", (bill.title || "").trim() || "Patungan Makan Bareng"]);
    rows.push(["Tanggal", bill.date || ""]);
    rows.push(["Grand Total", Math.round(calc.grandTotal)]);

    return rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  }

  return {
    formatRp,
    formatDateId,
    calculateBill,
    formatWhatsAppMessage,
    formatTxtExport,
    formatCsvExport
  };
})();
