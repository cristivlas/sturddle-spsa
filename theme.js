var forceHour = null;
function applyTimeTheme() {
    var h = (forceHour !== null) ? forceHour : new Date().getHours();
    var s, e;
    if      (h >= 6  && h < 12) { s = '#5ba0b5'; e = '#82c4d8'; }
    else if (h >= 12 && h < 18) { s = '#667eea'; e = '#764ba2'; }
    else if (h >= 18 && h < 22) { s = '#c0766d'; e = '#8e6399'; }
    else                        { s = '#3d4f7c'; e = '#1a1a2e'; }
    document.documentElement.style.setProperty('--accent-start', s);
    document.documentElement.style.setProperty('--accent-end', e);
    if (typeof setThetaView === 'function') setThetaView(thetaViewMode);
    if (typeof updateLegendBtn === 'function') updateLegendBtn();
}
applyTimeTheme();
setInterval(applyTimeTheme, 3600000);
// Shift+T cycles the time-of-day theme (debug)
document.addEventListener('keydown', function(ev) {
    if (ev.key !== 'T' || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    var cycle = [null, 6, 12, 18, 0];
    var i = cycle.indexOf(forceHour);
    forceHour = cycle[(i + 1) % cycle.length];
    console.log('[theme] forceHour =', forceHour);
    applyTimeTheme();
    ev.preventDefault();
});

// dark mode: auto, light or dark
function currentThemeMode() { return localStorage.getItem('themeMode') || 'auto'; }
function resolvedTheme() {
    var m = currentThemeMode();
    if (m === 'light' || m === 'dark') return m;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function applyTheme() {
    var t = resolvedTheme();
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    var tog = document.getElementById('themeToggle');
    if (tog) {
        var mode = currentThemeMode();
        tog.querySelectorAll('span').forEach(function(el) {
            el.classList.toggle('active', el.getAttribute('data-mode') === mode);
        });
    }
    if (typeof applyChartTheme === 'function') applyChartTheme();
}
function setTheme(mode) {
    if (mode === 'auto') localStorage.removeItem('themeMode');
    else localStorage.setItem('themeMode', mode);
    applyTheme();
}
applyTheme();
document.addEventListener('DOMContentLoaded', applyTheme);
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
        if (currentThemeMode() === 'auto') applyTheme();
    });
}
