/* ==========================================================================
   ReceiptBox — Visit, Click & Purchase Insight Tracker
   All localStorage keys use the "receiptbox_" prefix.
   Supports optional central webhook URL (e.g. Google Apps Script / Worker).
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_ANALYTICS_KEY = 'receiptbox_analytics_v1';
  const STORAGE_ORDERS_KEY = 'receiptbox_orders_v1';
  const STORAGE_WEBHOOK_KEY = 'receiptbox_webhook_url_v1';
  const SESSION_VISIT_KEY = 'receiptbox_session_visited_v1';
  const SESSION_SOURCE_KEY = 'receiptbox_session_source_v1';

  function detectTrafficSource() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const utm = (params.get('utm_source') || params.get('ref') || params.get('src') || '').trim().toLowerCase();
      if (utm) {
        if (utm.includes('tiktok')) return 'TikTok';
        if (utm.includes('ig') || utm.includes('instagram')) return 'Instagram';
        if (utm.includes('thread')) return 'Threads';
        if (utm.includes('wa') || utm.includes('whatsapp')) return 'WhatsApp';
        return utm.slice(0, 32);
      }

      const ref = (document.referrer || '').toLowerCase();
      if (ref.includes('tiktok.com')) return 'TikTok';
      if (ref.includes('instagram.com')) return 'Instagram';
      if (ref.includes('threads.net')) return 'Threads';

      const cached = sessionStorage.getItem(SESSION_SOURCE_KEY);
      if (cached) return cached;
    } catch (e) {
      // ignore
    }
    return 'Langsung';
  }

  function persistSessionSource(source) {
    try {
      sessionStorage.setItem(SESSION_SOURCE_KEY, source);
    } catch (e) {
      // ignore
    }
  }

  function getDefaultAnalytics() {
    return {
      visits: 0,
      orderClicks: 0,
      purchases: 0,
      sources: {},
      events: []
    };
  }

  function loadAnalytics() {
    try {
      const raw = localStorage.getItem(STORAGE_ANALYTICS_KEY);
      if (!raw) return getDefaultAnalytics();
      const parsed = JSON.parse(raw);
      return {
        visits: Number(parsed.visits) || 0,
        orderClicks: Number(parsed.orderClicks) || 0,
        purchases: Number(parsed.purchases) || 0,
        sources: parsed.sources && typeof parsed.sources === 'object' ? parsed.sources : {},
        events: Array.isArray(parsed.events) ? parsed.events : []
      };
    } catch (e) {
      return getDefaultAnalytics();
    }
  }

  function saveAnalytics(data) {
    try {
      // Keep last 250 events so localStorage stays compact
      const trimmed = {
        ...data,
        events: Array.isArray(data.events) ? data.events.slice(0, 250) : []
      };
      localStorage.setItem(STORAGE_ANALYTICS_KEY, JSON.stringify(trimmed));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getWebhookUrl() {
    try {
      return localStorage.getItem(STORAGE_WEBHOOK_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function setWebhookUrl(url) {
    const clean = String(url || '').trim();
    if (!clean) {
      localStorage.removeItem(STORAGE_WEBHOOK_KEY);
      return { ok: true, url: '' };
    }
    if (!/^https?:\/\//i.test(clean)) {
      return { ok: false, message: 'URL webhook harus diawali http:// atau https://' };
    }
    localStorage.setItem(STORAGE_WEBHOOK_KEY, clean);
    return { ok: true, url: clean };
  }

  function sendToWebhook(payload) {
    const url = getWebhookUrl();
    if (!url || typeof fetch !== 'function') return;
    try {
      fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (e) {
      // Non-blocking telemetry
    }
  }

  function ensureSourceBucket(sources, sourceName) {
    if (!sources[sourceName]) {
      sources[sourceName] = { visits: 0, orderClicks: 0, purchases: 0 };
    }
    return sources[sourceName];
  }

  function recordEvent(type, meta = {}) {
    const source = meta.source || detectTrafficSource();
    persistSessionSource(source);

    const data = loadAnalytics();
    const bucket = ensureSourceBucket(data.sources, source);

    if (type === 'visit') {
      data.visits += 1;
      bucket.visits += 1;
    } else if (type === 'click_order') {
      data.orderClicks += 1;
      bucket.orderClicks += 1;
    } else if (type === 'purchase_submitted') {
      data.purchases += 1;
      bucket.purchases += 1;
    }

    const eventRecord = {
      id: 'evt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      type,
      source,
      page: meta.page || (window.location.pathname || 'index.html'),
      planId: meta.planId || '',
      billing: meta.billing || '',
      amount: Number(meta.amount) || 0,
      orderId: meta.orderId || '',
      timestamp: new Date().toISOString()
    };

    data.events.unshift(eventRecord);
    saveAnalytics(data);
    sendToWebhook(eventRecord);
    return eventRecord;
  }

  function trackPageVisit(pageName) {
    const source = detectTrafficSource();
    persistSessionSource(source);
    try {
      const markerKey = `${SESSION_VISIT_KEY}_${pageName}`;
      if (sessionStorage.getItem(markerKey)) {
        return null;
      }
      sessionStorage.setItem(markerKey, '1');
    } catch (e) {
      // continue even if sessionStorage is unavailable
    }
    return recordEvent('visit', { page: pageName, source });
  }

  function trackOrderClick(planId, billing, amount) {
    return recordEvent('click_order', {
      planId,
      billing,
      amount
    });
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveOrder(order) {
    const orders = loadOrders();
    const source = detectTrafficSource();
    const record = {
      ...order,
      source,
      status: 'Menunggu Konfirmasi Pembayaran',
      createdAt: order.createdAt || new Date().toISOString()
    };
    const updated = [record, ...orders].slice(0, 100);
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updated));
    } catch (e) {
      // ignore quota error
    }
    recordEvent('purchase_submitted', {
      page: 'checkout.html',
      planId: record.planId,
      billing: record.billing,
      amount: record.amount,
      orderId: record.orderId,
      source
    });
    return record;
  }

  function resetAnalytics() {
    try {
      localStorage.removeItem(STORAGE_ANALYTICS_KEY);
      localStorage.removeItem(STORAGE_ORDERS_KEY);
      Object.keys(sessionStorage).forEach((k) => {
        if (k.startsWith(SESSION_VISIT_KEY)) {
          sessionStorage.removeItem(k);
        }
      });
    } catch (e) {
      // ignore
    }
    return getDefaultAnalytics();
  }

  global.ReceiptBoxAnalytics = {
    STORAGE_ANALYTICS_KEY,
    STORAGE_ORDERS_KEY,
    STORAGE_WEBHOOK_KEY,
    detectTrafficSource,
    loadAnalytics,
    loadOrders,
    saveOrder,
    trackPageVisit,
    trackOrderClick,
    getWebhookUrl,
    setWebhookUrl,
    resetAnalytics
  };
})(window);
