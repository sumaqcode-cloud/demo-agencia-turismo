/* =========================================================
   catalog.js — Tours, próximas salidas y reserva
   Sillar Expediciones · lee todo de config/site-config.js
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC;
    if (!SC) return;
    var cfg = SC.cfg;
    var tours = cfg.tours || [];
    var byId = {};
    tours.forEach(function (t) { byId[t.id] = t; });

    /* ---------- Ilustraciones de cada tour (SVG propio) ---------- */
    var SKY = {
        city: ['#f9d7a8', '#f2b98c'], valley: ['#cfe6f2', '#a9d1e6'], condor: ['#fbd3a4', '#e98d6b'],
        canyon: ['#f6c79b', '#d9786a'], lagoon: ['#d7ecf6', '#b5dbef'], stones: ['#fbe3b4', '#f0c07d'], volcano: ['#2e3a6b', '#e98d6b']
    };
    function art(key) {
        var s = SKY[key] || SKY.city;
        var g = 'g' + Math.random().toString(36).slice(2, 7);
        var sky = '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[0] + '"/><stop offset="1" stop-color="' + s[1] + '"/></linearGradient></defs>' +
            '<rect width="400" height="240" fill="url(#' + g + ')"/>';
        var condor = function (x, y, k) { k = k || 1; return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 0c14-6 26-2 34 6 8-8 20-12 34-6-12 0-22 4-30 12l-4 6-4-6C22 4 12 0 0 0z" fill="#2b2a33"/>'; };
        var scenes = {
            city: '<circle cx="320" cy="60" r="26" fill="#fff3d6"/><path d="M0 170 120 70l50 40 40-30 190 110z" fill="#8a8494" opacity=".55"/>' +
                '<g fill="#f5f1ea" stroke="#d8cfc2" stroke-width="2"><rect x="120" y="120" width="160" height="90"/><rect x="140" y="96" width="30" height="40"/><rect x="230" y="96" width="30" height="40"/><path d="M140 96l15-16 15 16M230 96l15-16 15 16"/></g>' +
                '<g fill="#d8cfc2"><path d="M150 210v-40a10 10 0 0 1 20 0v40zM190 210v-40a10 10 0 0 1 20 0v40zM230 210v-40a10 10 0 0 1 20 0v40z"/></g><rect y="208" width="400" height="32" fill="#c8bba8"/>',
            valley: '<circle cx="80" cy="54" r="22" fill="#fff6d8"/><path d="M0 150 90 80l70 50 70-60 170 90v80H0z" fill="#7aa58a"/>' +
                '<g fill="none" stroke="#3f7d5a" stroke-width="5"><path d="M0 180c80-14 160-14 240 0s120 12 160 4"/><path d="M0 204c80-14 160-14 240 0s120 12 160 4"/><path d="M0 228c80-14 160-14 240 0s120 12 160 4"/></g>' +
                '<g fill="#fff"><ellipse cx="300" cy="150" rx="16" ry="11"/><rect x="310" y="128" width="6" height="18" rx="3"/><ellipse cx="330" cy="158" rx="13" ry="9"/></g>',
            condor: '<circle cx="300" cy="70" r="30" fill="#fde6b8"/><path d="M0 240V120l90 40 60-70 80 60 90-50 80 60v80z" fill="#6b5a62"/><path d="M0 240V170l120 30 90-40 190 60v20z" fill="#3e3442"/>' + condor(120, 70, 1.4) + condor(230, 100, .8),
            canyon: '<circle cx="80" cy="60" r="24" fill="#fde6b8"/><path d="M0 90h150l20 150H0z" fill="#8a5a4a"/><path d="M400 80H240l-30 160h190z" fill="#a06a55"/>' +
                '<path d="M150 90h90l-30 150h-40z" fill="#4a3a3f"/><path d="M175 240c5-40 25-80 35-110" stroke="#9cc7e0" stroke-width="5" fill="none"/>' +
                '<g fill="none" stroke="#6f4a3c" stroke-width="3"><path d="M0 130h140M0 165h145M0 200h150M260 130h140M250 165h150M245 200h155"/></g>' + condor(270, 40, .9),
            lagoon: '<path d="M0 140 100 60l60 40 60-50 80 50 100-40v80z" fill="#c3b8c9"/><path d="M90 66l10-6 10 8-10 4z" fill="#fff"/>' +
                '<ellipse cx="200" cy="190" rx="220" ry="46" fill="#f2f6f7"/><ellipse cx="200" cy="190" rx="160" ry="26" fill="#bfe0ec"/>' +
                '<g stroke="#e8708a" stroke-width="3" fill="#f19aac"><path d="M150 180v-26M150 154c0-10 10-10 10-2" fill="none"/><ellipse cx="146" cy="180" rx="9" ry="5" stroke="none"/><path d="M250 186v-22M250 164c0-9 9-9 9-2" fill="none"/><ellipse cx="246" cy="186" rx="8" ry="4.5" stroke="none"/></g>',
            stones: '<circle cx="320" cy="56" r="30" fill="#fff2cc"/><rect y="170" width="400" height="70" fill="#e2b77a"/>' +
                '<g fill="#a1724a"><ellipse cx="90" cy="178" rx="56" ry="30"/><ellipse cx="230" cy="186" rx="70" ry="34"/><ellipse cx="340" cy="178" rx="44" ry="24"/></g>' +
                '<g fill="none" stroke="#f5e3c3" stroke-width="3" stroke-linecap="round"><circle cx="90" cy="172" r="10"/><path d="M76 190l8-6 8 6 8-6"/><path d="M210 176h24M222 166v22M246 172l10 10"/><path d="M330 172c6-8 14-8 20 0"/></g>',
            volcano: '<g fill="#fff" opacity=".8"><circle cx="60" cy="40" r="1.5"/><circle cx="140" cy="22" r="1.2"/><circle cx="330" cy="30" r="1.5"/><circle cx="260" cy="60" r="1"/></g>' +
                '<path d="M0 240 170 50h60l170 190z" fill="#3b3a46"/><path d="M170 50h60l30 34-25 12-20-12-25 14-25-14z" fill="#f5f1ea"/>' +
                '<path d="M0 240v-30c100-20 300-20 400 0v30z" fill="#2b2a33"/><g fill="#e8622c"><path d="M196 48l4-14 4 14z"/></g>'
        };
        return '<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + sky + (scenes[key] || scenes.city) + '</svg>';
    }

    var LEVEL = ['', 'Fácil', 'Moderado', 'Exigente'];
    // Precios sin decimales cuando son enteros (S/ 45 en vez de S/ 45.00)
    var money = function (v) { return SC.money(v).replace(/\.00$/, ''); };

    /* ---------- Tarjetas de tours ---------- */
    var grid = document.querySelector('[data-tours]');
    function renderTours(filter) {
        if (!grid) return;
        var list = tours.filter(function (t) { return filter === 'all' || t.cat === filter; });
        grid.innerHTML = list.map(function (t) {
            return '<article class="tour reveal">' +
                '<div class="tour-art">' + (t.photo ? '<img src="' + SC.esc(t.photo) + '" alt="' + SC.esc(t.name) + '" loading="lazy" width="800" height="480">' : art(t.art)) + '<span class="tour-length">' + SC.esc(t.length) + '</span></div>' +
                '<div class="tour-body">' +
                '<h3>' + SC.esc(t.name) + '</h3>' +
                '<p>' + SC.esc(t.text) + '</p>' +
                '<ul class="tour-meta">' +
                '<li><span class="lvl lvl-' + t.level + '" aria-hidden="true"><i></i><i></i><i></i></span>' + LEVEL[t.level] + '</li>' +
                '<li>Hasta ' + SC.esc(t.altitude) + '</li>' +
                '<li>Sale ' + SC.esc(t.start) + '</li>' +
                '</ul>' +
                '<ul class="tour-inc">' + t.includes.map(function (i) { return '<li>' + SC.esc(i) + '</li>'; }).join('') + '</ul>' +
                '<div class="tour-foot"><div class="price"><strong>' + money(t.price) + '</strong> <small>por persona</small></div>' +
                '<button type="button" class="btn btn-noche btn-sm" data-book="' + t.id + '">Reservar</button></div>' +
                '</div></article>';
        }).join('');
        SC.observeReveal(grid);
    }
    document.querySelectorAll('[data-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
            document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
            renderTours(b.getAttribute('data-filter'));
        });
    });
    renderTours('all');

    /* ---------- Próximas salidas (7 días) ---------- */
    var DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    var MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    // Cupos de ejemplo, siempre iguales para el mismo día y tour
    function seats(dateIso, id) {
        var h = 0, s = dateIso + id;
        for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
        return h % (cfg.maxGroup || 12);
    }
    // "9:00 a.m. o 2:00 p.m. (recojo)" -> "09:00 / 14:00", como en un tablero de salidas
    function hora(s) {
        return s.split(' (')[0].split(' o ').map(function (x) {
            var m = x.match(/(\d+):(\d+)\s*(a|p)/i);
            if (!m) return x;
            var h = +m[1] % 12 + (m[3].toLowerCase() === 'p' ? 12 : 0);
            return pad(h) + ':' + m[2];
        }).join(' / ');
    }
    var daysBox = document.querySelector('[data-days]');
    var depBox = document.querySelector('[data-departures]');
    var week = [];
    for (var i = 0; i < 7; i++) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); week.push(d); }

    function renderDay(idx) {
        var d = week[idx], key = iso(d);
        daysBox.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-selected', String(j === idx)); });
        var out = tours.filter(function (t) { return (cfg.departures[t.id] || []).indexOf(d.getDay()) > -1; });
        depBox.innerHTML = out.map(function (t) {
            var n = seats(key, t.id);
            var state = n === 0 ? 'full' : n <= 3 ? 'low' : 'ok';
            var label = n === 0 ? 'Completo' : n <= 3 ? '¡Quedan ' + n + '!' : n + ' cupos';
            return '<li class="dep dep-' + state + '">' +
                '<span class="dep-time">' + SC.esc(hora(t.start)) + '</span>' +
                '<span class="dep-name">' + SC.esc(t.name) + '<small>' + SC.esc(t.length) + ' · ' + money(t.price) + '</small></span>' +
                '<span class="dep-seats">' + label + '</span>' +
                (n === 0 ? '<span class="dep-btn is-off">Sin cupos</span>' :
                    '<button type="button" class="dep-btn" data-book="' + t.id + '" data-date="' + key + '">Elegir</button>') +
                '</li>';
        }).join('') || '<li class="dep-empty">No hay salidas este día. Escríbenos para un tour privado.</li>';
    }
    if (daysBox && depBox) {
        daysBox.innerHTML = week.map(function (d, j) {
            return '<button type="button" role="tab" aria-selected="false" data-day="' + j + '">' +
                '<span>' + (j === 0 ? 'Hoy' : j === 1 ? 'Mañana' : DAYS[d.getDay()]) + '</span>' +
                '<strong>' + d.getDate() + '</strong><small>' + MONTHS[d.getMonth()] + '</small></button>';
        }).join('');
        daysBox.addEventListener('click', function (e) {
            var b = e.target.closest('[data-day]');
            if (b) renderDay(+b.getAttribute('data-day'));
        });
        renderDay(1);
    }

    /* ---------- Reserva ---------- */
    var form = document.querySelector('[data-booking]');
    var sel = document.querySelector('[data-tour-select]');
    var dateIn = document.getElementById('b-date');
    var peopleOut = document.querySelector('[data-people]');
    var totalOut = document.querySelector('[data-total]');
    var noteOut = document.querySelector('[data-total-note]');
    var people = 2;

    if (sel) {
        sel.innerHTML = '<option value="">Elige un tour</option>' + tours.map(function (t) {
            return '<option value="' + t.id + '">' + SC.esc(t.name) + ' — ' + money(t.price) + '</option>';
        }).join('');
    }
    function updateTotal() {
        var t = byId[sel && sel.value];
        peopleOut.textContent = people;
        if (!t) { totalOut.textContent = money(0); noteOut.textContent = 'Elige un tour para ver el total'; return; }
        totalOut.textContent = money(t.price * people);
        noteOut.textContent = people + (people === 1 ? ' persona' : ' personas') + ' × ' + money(t.price) + ' · adelanto 30%: ' + money(Math.round(t.price * people * 0.3));
    }
    document.querySelectorAll('[data-step]').forEach(function (b) {
        b.addEventListener('click', function () {
            people = Math.min(cfg.maxGroup || 12, Math.max(1, people + +b.getAttribute('data-step')));
            updateTotal();
        });
    });
    if (sel) sel.addEventListener('change', updateTotal);
    updateTotal();

    // "Reservar" o "Elegir" en cualquier parte → completa el formulario
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-book]');
        if (!b || !sel) return;
        sel.value = b.getAttribute('data-book');
        if (b.getAttribute('data-date')) dateIn.value = b.getAttribute('data-date');
        updateTotal();
        document.getElementById('reserva').scrollIntoView({ behavior: SC.reduceMotion ? 'auto' : 'smooth' });
        setTimeout(function () { (dateIn.value ? document.getElementById('b-name') : dateIn).focus({ preventScroll: true }); }, 500);
    });

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.checkValidity()) { form.reportValidity(); return; }
            var t = byId[sel.value];
            var dp = dateIn.value.split('-');
            var lang = form.querySelector('input[name="lang"]:checked');
            var hotel = document.getElementById('b-hotel').value.trim();
            var lines = [
                'Hola, quiero reservar en Sillar Expediciones:',
                '• Tour: ' + t.name,
                '• Fecha: ' + dp[2] + '/' + dp[1] + '/' + dp[0],
                '• Personas: ' + people,
                '• Idioma: ' + (lang ? lang.value : 'Español'),
                hotel ? '• Recojo: ' + hotel : '',
                '• Nombre: ' + document.getElementById('b-name').value.trim(),
                '• Total estimado: ' + money(t.price * people)
            ].filter(Boolean);
            window.open(SC.waUrl(lines.join('\n')), '_blank', 'noopener');
            form.querySelector('.form-status').textContent = 'Abrimos WhatsApp con tu reserva lista. Solo presiona enviar.';
        });
    }
})();
