/* Flipbook viewer for the resume and portfolio (StPageFlip).
   index.html loads this file, its CSS and the library on the first click only,
   and inside a book only the pages around the open spread are fetched. */
(function () {
    const FLIP_SRC = 'https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js';
    const AHEAD = 4;  // pages fetched past the open spread
    const BEHIND = 2; // pages kept fetched before it

    let flipLib = null;
    const linkCache = {};
    // Web links from the PDF (tools/build_books.py), as [left, top, width, height, url] in % of the page
    function loadLinks(dir) {
        if (!linkCache[dir]) {
            linkCache[dir] = fetch(dir + '/links.json')
                .then((r) => (r.ok ? r.json() : {}))
                .catch(() => ({}));
        }
        return linkCache[dir];
    }

    function loadFlip() {
        if (window.St) return Promise.resolve(window.St);
        if (!flipLib) {
            flipLib = new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = FLIP_SRC;
                s.onload = () => resolve(window.St);
                s.onerror = () => { flipLib = null; reject(new Error('page-flip failed to load')); };
                document.head.appendChild(s);
            });
        }
        return flipLib;
    }

    let viewer, stage, titleEl, countEl, pdfEl, prevBtn, nextBtn;
    let flip = null;
    let book = null;
    let current = 0;
    let loaded = new Set();
    let resizeTimer = null;

    function build() {
        viewer = document.createElement('div');
        viewer.className = 'book-viewer';
        viewer.setAttribute('role', 'dialog');
        viewer.setAttribute('aria-modal', 'true');
        viewer.setAttribute('data-lenis-prevent', '');
        viewer.innerHTML =
            '<div class="book-bar">' +
            '<span class="book-title"></span>' +
            '<span class="book-count" aria-live="polite"></span>' +
            '<div class="book-actions">' +
            '<a class="book-pdf" rel="noopener" download>' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span>Download PDF</span><small></small></a>' +
            '<button class="book-close" type="button" aria-label="Close">&times;</button>' +
            '</div></div>' +
            '<div class="book-stage"></div>' +
            '<button class="book-nav book-prev" type="button" aria-label="Previous page">&#10094;</button>' +
            '<button class="book-nav book-next" type="button" aria-label="Next page">&#10095;</button>';
        document.body.appendChild(viewer);

        stage = viewer.querySelector('.book-stage');
        titleEl = viewer.querySelector('.book-title');
        countEl = viewer.querySelector('.book-count');
        pdfEl = viewer.querySelector('.book-pdf');
        prevBtn = viewer.querySelector('.book-prev');
        nextBtn = viewer.querySelector('.book-next');

        viewer.querySelector('.book-close').addEventListener('click', close);
        prevBtn.addEventListener('click', () => flip && flip.flipPrev());
        nextBtn.addEventListener('click', () => flip && flip.flipNext());

        document.addEventListener('keydown', (e) => {
            if (!viewer.classList.contains('open')) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft' && flip) flip.flipPrev();
            else if (e.key === 'ArrowRight' && flip) flip.flipNext();
        });

        window.addEventListener('resize', () => {
            if (!viewer.classList.contains('open') || !flip) return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => render(current), 250);
        });
    }

    function status(html) {
        stage.innerHTML = '<p class="book-status">' + html + '</p>';
    }

    // Two pages side by side when they stay large enough, otherwise one page (phones, portrait tablets)
    function layout() {
        const cs = getComputedStyle(stage);
        const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        const single = Math.min(availH * book.ratio, availW);
        const spread = Math.min(availH * book.ratio, availW / 2);
        const twoUp = spread >= single * 0.75;
        const w = Math.floor(twoUp ? spread : single);
        return { w, h: Math.floor(w / book.ratio), twoUp };
    }

    function pageSrc(i) {
        return book.dir + '/page_' + (i + 1) + '.webp';
    }

    function fetchAround(i) {
        const from = Math.max(0, i - BEHIND);
        const to = Math.min(book.pages - 1, i + AHEAD);
        for (let p = from; p <= to; p++) loaded.add(p);
        stage.querySelectorAll('.book-page img').forEach((img, p) => {
            if (loaded.has(p) && !img.getAttribute('src')) img.src = pageSrc(p);
        });
    }

    function update() {
        const n = book.pages;
        const twoUp = flip.getOrientation() === 'landscape';
        const pair = twoUp && current > 0 && current + 1 < n;
        countEl.textContent = (pair ? (current + 1) + '–' + (current + 2) : (current + 1)) + ' / ' + n;
        prevBtn.disabled = current <= 0;
        nextBtn.disabled = current >= n - (pair ? 2 : 1);
        fetchAround(current);
    }

    function render(startPage) {
        if (flip) { flip.destroy(); flip = null; }
        stage.innerHTML = '';

        const { w, h, twoUp } = layout();
        const host = document.createElement('div');
        host.className = 'book-host';
        for (let i = 0; i < book.pages; i++) {
            const page = document.createElement('div');
            page.className = 'book-page';
            if (i === 0 || i === book.pages - 1) page.setAttribute('data-density', 'hard');
            const img = document.createElement('img');
            img.alt = book.title + ', page ' + (i + 1);
            img.decoding = 'async';
            img.draggable = false;
            page.appendChild(img);
            (book.links[i + 1] || []).forEach(([x, y, lw, lh, url]) => {
                const a = document.createElement('a');
                a.className = 'book-link';
                a.href = url;
                if (!url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
                a.title = url.replace(/^mailto:/, '');
                a.setAttribute('aria-label', a.title);
                a.style.cssText = `left:${x}%;top:${y}%;width:${lw}%;height:${lh}%`;
                page.appendChild(a);
            });
            host.appendChild(page);
        }
        stage.appendChild(host);

        flip = new window.St.PageFlip(host, {
            width: w,
            height: h,
            size: 'fixed',
            minWidth: w,
            maxWidth: w,
            minHeight: h,
            maxHeight: h,
            showCover: true,
            usePortrait: true,
            mobileScrollSupport: false,
            maxShadowOpacity: 0.35,
            flippingTime: 800,
            startPage: Math.min(startPage, book.pages - 1),
        });
        // One page wide in single mode, so the book's height follows the page and not the screen width
        host.style.maxWidth = (twoUp ? 2 * w : w) + 'px';
        flip.loadFromHTML(host.querySelectorAll('.book-page'));

        current = flip.getCurrentPageIndex();
        flip.on('flip', (e) => { current = e.data; update(); });
        flip.on('changeOrientation', update);
        update();
    }

    function close() {
        viewer.classList.remove('open');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (viewer.classList.contains('open')) return;
            if (flip) { flip.destroy(); flip = null; }
            stage.innerHTML = '';
        }, 300);
    }

    window.openBook = function (link) {
        if (!viewer) build();
        const d = link.dataset;
        const next = { dir: 'assets/books/' + d.book, pages: +d.pages, ratio: +d.ratio, title: d.title, links: {} };
        if (!book || book.dir !== next.dir) { current = 0; loaded = new Set(); }
        book = next;

        titleEl.textContent = book.title;
        countEl.textContent = '';
        pdfEl.href = d.download || link.href;
        pdfEl.querySelector('small').textContent = d.size || '';
        pdfEl.setAttribute('aria-label', 'Download ' + book.title + ' PDF' + (d.size ? ', ' + d.size : ''));
        viewer.setAttribute('aria-label', book.title);
        status('Opening ' + book.title.toLowerCase() + '…');
        viewer.classList.add('open');
        document.body.style.overflow = 'hidden';

        const opening = book;
        Promise.all([loadFlip(), loadLinks(book.dir)])
            .then(([, links]) => {
                opening.links = links;
                if (viewer.classList.contains('open') && book === opening) render(current);
            })
            .catch(() => status('The page viewer could not load. <a href="' + link.href + '" target="_blank" rel="noopener">Open the PDF instead</a>.'));
    };
})();
