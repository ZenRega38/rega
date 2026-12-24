(function () {
    const root = document.documentElement;
    const loader = document.getElementById('zen-loader');
    const ring = loader.querySelector('circle');
    const ARC = 92;
    const WRITE_MS = 1684;
    const MIN_MS = WRITE_MS + 350, MAX_MS = 6000;
    const start = performance.now();
    let total = 1, done = 0, finished = false, shown = 0;

    (function inkRing() {
        if (!loader.isConnected) return;
        const goal = finished ? ARC : ARC * 0.95 * (done / total);
        shown += (goal - shown) * 0.12;
        ring.style.strokeDasharray = shown.toFixed(2) + ' 100';
        requestAnimationFrame(inkRing);
    })();
    const settled = (img) => new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
    });

    function finish() {
        if (finished) return;
        finished = true;
        done = total;
        setTimeout(() => {
            loader.classList.add('done');
            root.classList.remove('is-loading');
            document.dispatchEvent(new Event('zen:ready'));
            setTimeout(() => loader.remove(), 900);
        }, Math.max(600, MIN_MS - (performance.now() - start)));
    }
    setTimeout(finish, MAX_MS);

    function placeholder(img) {
        if (img.complete || img.classList.contains('preview-img') || img.closest('.univ-preview, .book-viewer')) return;
        img.classList.add('img-wait');
        img.addEventListener('load', () => { img.classList.remove('img-wait'); img.classList.add('img-in'); }, { once: true });
        img.addEventListener('error', () => img.classList.remove('img-wait'), { once: true });
    }

    let started = false;
    const begin = () => {
        if (started || document.readyState === 'loading') return;
        started = true;
        const imgs = [...document.images];
        imgs.forEach(placeholder);
        new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach((n) => {
            if (n.nodeType !== 1) return;
            if (n.tagName === 'IMG') placeholder(n);
            else n.querySelectorAll('img').forEach(placeholder);
        }))).observe(document.body, { childList: true, subtree: true });

        const firstScreen = imgs.filter((img) => {
            if (img.complete || img.closest('.univ-preview')) return false;
            const r = img.getBoundingClientRect();
            return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
        });
        const waits = firstScreen.map(settled);
        if (document.fonts) waits.push(document.fonts.ready);

        if (!domReady) waits.push(new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve, { once: true })));
        total = waits.length + 1;
        done = 1;
        waits.forEach((w) => w.then(() => { done++; }));
        Promise.all(waits).then(finish);
    };
    let domReady = false;
    document.addEventListener('DOMContentLoaded', () => { domReady = true; begin(); });
    document.addEventListener('readystatechange', begin);
})();
