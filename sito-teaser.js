/* sito-teaser.js — безопасный клиентский виджет предварительной сводки (/api/teaser) для sverka-smet.ru */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRub(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function renderTeaserInto(el, data, zakupka) {
    if (!el || !data || !data.teaser) return;
    var t = data.teaser;
    var buckets = Array.isArray(t.buckets) ? t.buckets : [];
    var tariff = t.tariff || { price_rub: 9900, label: 'Полная сверка объекта' };
    var rows = buckets.length
      ? buckets.map(function (b) {
          return '<div style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #e2e6ec">'
            + '<span>' + esc(b.label) + '</span>'
            + '<strong style="background:#fff4e5;color:#9a3412;border-radius:999px;padding:2px 10px">' + esc(b.count) + '</strong>'
            + '</div>';
        }).join('')
      : '<div style="padding:8px 0">Грубых машинных расхождений на первом экране не найдено.</div>';

    el.innerHTML =
      '<div style="border:1px solid #e2e6ec;border-radius:12px;padding:16px;background:#fff;margin-top:12px">'
      + '<div style="font-size:13px;color:#5b6472;margin-bottom:4px">Предварительная сводка · закупка ' + esc(zakupka || '—') + '</div>'
      + '<div style="font-size:18px;font-weight:700;margin-bottom:10px">Найдено сигналов для проверки: ' + esc(t.total_signals || 0) + '</div>'
      + rows
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:12px">'
      + '<div><strong>' + formatRub(tariff.price_rub) + ' ₽</strong> <span style="font-size:13px;color:#5b6472">' + esc(tariff.label) + ' · без созвонов</span></div>'
      + '</div>'
      + '<div style="font-size:12px;color:#5b6472;margin-top:8px">Сигналы предварительной сводки — повод для инженерной сверки, не обещание доплат.</div>'
      + '</div>';
  }

  function fetchTeaser(payload, targetEl, zakupka, endpoint) {
    var url = endpoint || '/api/teaser';
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json && json.ok) renderTeaserInto(targetEl, json, zakupka);
        return json;
      });
  }

  global.SitoTeaser = { renderTeaserInto: renderTeaserInto, fetchTeaser: fetchTeaser };
})(window);
