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
          return '<div class="sito-teaser-row">'
            + '<span>' + esc(b.label) + '</span>'
            + '<strong class="sito-teaser-badge">' + esc(b.count) + '</strong>'
            + '</div>';
        }).join('')
      : '<div class="sito-teaser-row"><span>Грубых машинных расхождений на первом экране не найдено.</span></div>';

    el.innerHTML =
      '<div class="sito-teaser-card">'
      + '<div class="sito-teaser-meta">Предварительная сводка · закупка ' + esc(zakupka || '—') + '</div>'
      + '<div class="sito-teaser-title">Найдено сигналов для проверки: ' + esc(t.total_signals || 0) + '</div>'
      + rows
      + '<div class="sito-teaser-foot">'
      + '<div><strong class="mono">' + formatRub(tariff.price_rub) + ' ₽</strong> <span style="font-size:13px;color:var(--muted)">' + esc(tariff.label) + ' · без созвонов</span></div>'
      + '</div>'
      + '<div class="sito-teaser-note">Сигналы предварительной сводки — повод для инженерной сверки, не обещание доплат.</div>'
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
