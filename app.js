/* Điều hướng SPA bằng hash; nội dung HTML nằm trong index.html để dễ sửa. */
(() => {
    const E = ECO, { $, data, esc } = E;
    const views = [...document.querySelectorAll('.view')];
    const routes = new Set(views.map(x => x.id));
    function render() {
        const requested = location.hash.slice(1) || 'home';
     const aliases = {
    materials:'scan',
    carbon:'decomp',
    school:'solutions',
    report:'solutions'
};
        let target = aliases[requested] || requested;
        if (!routes.has(target))
            target = 'home';
        views.forEach(x => x.hidden = x.id !== target);
        document.querySelectorAll('.sidebar nav a').forEach(a => {
            const active = a.getAttribute('href') === '#' + target;
            a.classList.toggle('active', active);
            if (active)
                a.setAttribute('aria-current', 'page');
            else
                a.removeAttribute('aria-current');
        });
        $('sidebar').classList.remove('open');
        $('menu-toggle').setAttribute('aria-expanded', 'false');
        if (target !== 'scan')
            E.scan.stopCamera();
        if (target === 'solutions') { E.school.render(); E.report.render(); }
        if (aliases[requested]) {
            const extra = $('extra-' + requested); if (extra) extra.open = true;
            $(requested).scrollIntoView({block:'start'});
        } else window.scrollTo(0, 0);
    }
    $('menu-toggle').onclick = () => {
        const open = $('sidebar').classList.toggle('open');
        $('menu-toggle').setAttribute('aria-expanded', String(open));
    };
    $('source-list').innerHTML = Object.values(data.sources).map(x => `<div class="library-item"><h3>${esc(x.title)}</h3><p>${esc(x.note)}</p><a class="source-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Đọc nguồn gốc ↗</a></div>`).join('');
    $('material-count').textContent = data.items.length;
    window.addEventListener('hashchange', render);
    window.addEventListener('pagehide', () => E.scan.stopCamera());
    E.save();
    render();
})();
