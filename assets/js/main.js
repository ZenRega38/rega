function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();

let certIO = null;

function applyExitDirection(el, boundingRect, rootBounds) {
    if (boundingRect.bottom < (rootBounds ? rootBounds.top : 0)) {
        el.classList.add('exited-top');
    } else {
        el.classList.remove('exited-top');
    }
}

(function () {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                el.classList.remove('exited-top');
                el.classList.add('visible');
            } else {
                el.classList.remove('visible');
                applyExitDirection(el, entry.boundingClientRect, entry.rootBounds);
            }
        });
    }, { threshold: 0.08 });

    function stagger(selector, variant, max) {
        const els = document.querySelectorAll(selector);
        els.forEach((el, i) => {
            el.classList.add('reveal-item');
            if (variant) el.classList.add(variant);
            el.dataset.delay = (i % (max || 8)) + 1;
            io.observe(el);
        });
    }

    stagger('.timeline-item', 'from-left', 5);

    stagger('.project-card', 'from-scale', 6);

    stagger('.skill-word', 'from-fade', 8);

    stagger('.cert-filter-wrap', 'from-fade', 8);

    stagger('.masonry-item', null, 8);

    stagger('.link-group a', 'from-right', 6);
})();

certIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting) {
            el.classList.remove('exited-top');
            el.classList.add('visible');
        } else {
            el.classList.remove('visible');
            applyExitDirection(el, entry.boundingClientRect, entry.rootBounds);
        }
    });
}, { threshold: 0.05 });

document.querySelectorAll('.cert-card').forEach((card, i) => {
    card.classList.add('reveal-item');
    card.dataset.delay = (i % 8) + 1;
    certIO.observe(card);
});

const publications = [
    {
        url: "https://repository.ubt.ac.id/index.php?p=show_detail&id=28119",
        title: "Designing a Bioacoustics Cross-Modal AI Model to Understand Non-Human Primate Vocal Communication (Case Study: Proboscis Monkey)",
        description: "Undergraduate thesis. Mangrove ecosystem degradation and the threat of extinction facing the proboscis monkey (Nasalis larvatus) at the Tarakan Mangrove and Proboscis Monkey Conservation Area (KKMB) call for innovation...",
        image: "assets/img/publications/01-designing-a-bioacoustics-cross-modal-ai-model-to.webp",
        fit: "contain"
    },
    {
        url: "https://headlinews.id/tarakan/kkn-ubt-rancang-program-digitalisasi-layanan-administrasi-di-pantai-amal/",
        title: "UBT Community Service Team Designs Administrative Service Digitalization Program in Pantai Amal",
        description: "Group 6 of Universitas Borneo Tarakan's Community Service Program (KKN) ran a range of educational programs in Pantai Amal, from anti-bullying education to digital literacy for local residents.",
        image: "assets/img/publications/02-ubt-community-service-team-designs-administrativ.webp",
        fit: "cover"
    },
    {
        url: "https://beritaborneo.com/main/gotong-royong-di-pantai-amal-masalah-sampah-tak-bisa-ditunda/",
        title: "Community Clean-Up at Pantai Amal: The Waste Problem Can't Wait",
        description: "UBT Community Service Group 6, together with Babinsa Koramil 0907/01 East Tarakan and Bhabinkamtibmas, led a beach clean-up involving students, cross-sector partners, and residents on 17 January 2026.",
        image: "assets/img/publications/03-community-clean-up-at-pantai-amal-the-waste-prob.webp",
        fit: "cover"
    },
    {
        url: "https://headlinews.id/tarakan/aksi-bersih-pantai-amal-libatkan-babinsa-dan-masyarakat/",
        title: "Pantai Amal Clean-Up Action Involves Babinsa and Local Residents",
        description: "The Pantai Amal tourist area became the focus of a clean-up activity carried out by Group 6 of Universitas Borneo Tarakan's Community Service Program (KKN).",
        image: "assets/img/publications/04-pantai-amal-clean-up-action-involves-babinsa-and.webp",
        fit: "cover"
    },
    {
        url: "https://headlinews.id/pendidikan/cegah-bullying-hingga-kembangkan-minat-bakat-kkn-ubt-sasar-sekolah/",
        title: "From Bullying Prevention to Talent Development, UBT Community Service Team Reaches Schools",
        description: "Several schools in Pantai Amal became the focus of educational activities held by Group 6 of Universitas Borneo Tarakan's Community Service Program (KKN).",
        image: "assets/img/publications/05-from-bullying-prevention-to-talent-development-u.webp",
        fit: "cover"
    },
    {
        url: "https://kalpress.id/2025/11/21/desa-energi-berdikari-sobat-bumi-ubt-sukses-melaksanakan-serah-terima-inovasi-plts-untuk-pengering-rumput-laut-dan-gerakan-peduli-lingkungan-di-pantai-amal/",
        title: "Sobat Bumi UBT Energy-Independent Village Hands Over Solar Power Innovation for Seaweed Drying and Environmental Care Movement at Pantai Amal",
        description: "The Sobat Bumi Energy-Independent Village program by Universitas Borneo Tarakan, supported by Pertamina Foundation, delivers renewable energy solutions and raises environmental awareness in the community.",
        image: "assets/img/publications/06-sobat-bumi-ubt-energy-independent-village-hands.webp",
        fit: "cover"
    },
    {
        url: "https://www.researchgate.net/profile/Arif-Fadllullah/publication/389396639_PENINGKATAN_KETERAMPILAN_BRANDING_UMKM_TARAKAN_MELALUI_PEMANFAATAN_TEKNOLOGI_DIGITAL_DI_ERA_40/links/67c0c880207c0c20fa9aad15/PENINGKATAN-KETERAMPILAN-BRANDING-UMKM-TARAKAN-MELALUI-PEMANFAATAN-TEKNOLOGI-DIGITAL-DI-ERA-40.pdf",
        title: "Improving Branding Skills of Tarakan MSMEs Through Digital Technology in the Industry 4.0 Era",
        description: "Community service journal article on helping micro, small, and medium enterprises (MSMEs) in Tarakan strengthen their branding through digital technology.",
        image: "assets/img/publications/07-improving-branding-skills-of-tarakan-msmes-throu.webp",
        fit: "cover"
    },
    {
        url: "https://www.instagram.com/p/C4xJrTCLwQd/?img_index=2",
        title: "Congratulations on Being an IISMA 2024 Awardee to the University of Sussex, Brighton, England",
        description: "BEM UBT congratulates Rega Rizkan Azizan, Computer Engineering student, the first UBT student ever to pass the Indonesian International Student Mobility Awards (IISMA) 2024 selection.",
        image: "assets/img/publications/08-congratulations-on-being-an-iisma-2024-awardee-t.webp",
        fit: "contain"
    },
    {
        url: "https://ce.ubt.ac.id/2024/04/01/membanggakan-satu-mahasiswa-teknik-komputer-lolos-pertukaran-mahasiswa-internasional/",
        title: "Proud Moment: Computer Engineering Student Selected for International Student Exchange",
        description: "Rega Rizkan Azizan, Computer Engineering class of 2022, is the first and only UBT student selected for IISMA 2024, heading to the University of Sussex in Brighton, England.",
        image: "assets/img/publications/09-proud-moment-computer-engineering-student-select.webp",
        fit: "cover"
    },
    {
        url: "https://www.instagram.com/p/DI5pAUXpuRC/",
        title: "Sobat Bumi Pertamina Scholarship & Energy-Independent Village (DEB) 2025 Awardees",
        description: "Universitas Borneo Tarakan congratulates the students selected for the Sobat Bumi 2025 scholarship and Pertamina Foundation's Energy-Independent Village (DEB) funding, including Rega Rizkan Azizan.",
        image: "assets/img/publications/10-sobat-bumi-pertamina-scholarship-energy-independ.webp",
        fit: "contain"
    },
    {
        url: "https://ce.ubt.ac.id/2024/05/27/google-developer-expert-asal-korsel-hadir-menjadi-keynote-speaker-di-acara-ormawa-tekom-ubt/",
        title: "Google Developer Expert from South Korea Delivers Keynote at UBT Computer Engineering Student Event",
        description: "On 26 May 2024, GDSC UBT and HMTK UBT hosted Tech Fest, the first offline international event organized by Universitas Borneo Tarakan students.",
        image: "assets/img/publications/11-google-developer-expert-from-south-korea-deliver.webp",
        fit: "cover"
    },
    {
        url: "https://ce.ubt.ac.id/2024/05/01/gdsc-ubt-mengadakan-pelatihan-flutter-multiplatform-bersama-idn-solo/",
        title: "GDSC UBT Holds Flutter Multiplatform Training with IDN Solo",
        description: "From 27 to 30 March 2024, GDSC UBT held 'Coding & Chill: Ngabuburit Edition', combining Ramadan evening gatherings with intensive Flutter multiplatform programming sessions.",
        image: "assets/img/publications/12-gdsc-ubt-holds-flutter-multiplatform-training-wi.webp",
        fit: "cover"
    },
    {
        url: "https://ce.ubt.ac.id/2023/11/18/gdsc-ubt-melaksanakan-event-pertama-bertajuk-info-session-1/",
        title: "GDSC UBT Holds Its First Event: Info Session #1",
        description: "On 28 October 2023, the first GDSC UBT core team, made up of Computer Engineering class of 2022 students, held its first event themed 'Igniting the Spirit of Paguntaka Youth to Create Digital Innovation'.",
        image: "assets/img/publications/13-gdsc-ubt-holds-its-first-event-info-session-1.webp",
        fit: "cover"
    },
    {
        url: "https://ce.ubt.ac.id/2023/10/10/dari-perbatasan-sampai-diundang-google/",
        title: "From the Border to Being Invited by Google",
        description: "Rega Rizkan Azizan was selected by the Google Community Manager as the Google Developer Student Clubs (GDSC) Lead & Initiator at Universitas Borneo Tarakan for 2023-2024.",
        image: "assets/img/publications/14-from-the-border-to-being-invited-by-google.webp",
        fit: "cover"
    },
    {
        url: "https://ce.ubt.ac.id/2023/01/01/refleksi-dua-tahun-teknik-komputer-mahasiswa-dan-dosen-mulai-menunjukkan-bakat-dan-prestasi/",
        title: "Two Years of Computer Engineering: Students and Lecturers Begin to Show Talent and Achievement",
        description: "A young study program accredited 'Good' by BAN-PT in February 2022, UBT Computer Engineering reflects on the talents and achievements of its students and lecturers.",
        image: "assets/img/publications/15-two-years-of-computer-engineering-students-and-l.webp",
        fit: "cover"
    },
    {
        url: "https://facesia.com/tim-sobat-bumi-ubt-bersama-kpal-tarakan-lakukan-penanaman-mangrove/",
        title: "Sobat Bumi UBT Team and KPAL Tarakan Plant Mangroves",
        description: "As an island city surrounded by water, Tarakan is no stranger to mangroves. Sobat Bumi UBT and KPAL Tarakan planted mangroves along the coast of Amal Lama, Tarakan.",
        image: "assets/img/publications/16-sobat-bumi-ubt-team-and-kpal-tarakan-plant-mangr.webp",
        fit: "contain"
    },
    {
        url: "https://www.kompasiana.com/sobatbumiindonesia/65013a3608a8b540f4496b53/aksi-tanam-mangrove-pantai-amal-tarakan-oleh-sobat-bumi-universitas-borneo",
        title: "Mangrove Planting Action at Pantai Amal Tarakan by Sobat Bumi Universitas Borneo",
        description: "Sobat Bumi Universitas Borneo Tarakan planted 200 mangroves at Pantai Amal, Tarakan, to commemorate Indonesia's 78th Independence Day.",
        image: "assets/img/publications/17-mangrove-planting-action-at-pantai-amal-tarakan.webp",
        fit: "cover"
    },
    {
        url: "https://ce.ubt.ac.id/2022/10/14/membanggakan-tiga-mahasiswa-teknik-komputer-lolos-seleksi-mengikuti-kegiatan-bali-fab-fest-2022/",
        title: "Proud Moment: Three Computer Engineering Students Selected for Bali Fab Fest 2022",
        description: "After a competitive selection against students from other programs and universities, Bisma Baghas Waluyo, Alfanda Febe Valentcya Suganda, and Rega Rizkan Azizan were chosen to represent UBT.",
        image: "assets/img/publications/18-proud-moment-three-computer-engineering-students.webp",
        fit: "cover"
    },
    {
        url: "https://www.instagram.com/p/CgVsLJUBWQO/",
        title: "Accepted to Computer Engineering at Universitas Borneo Tarakan via SMUBT 2022",
        description: "IDN Boarding School congratulates Rega Rizkan Azizan, SMK IDN Batch 3 alumnus, on passing the first stage of the 2022 Universitas Borneo Tarakan admission selection (SMUBT) for Computer Engineering.",
        image: "assets/img/logos_real/idn_boarding_school.webp",
        fit: "logo"
    },
    {
        url: "https://www.linkedin.com/posts/idn-boarding-school_bismillah-masyaaallah-tabaarokallah-activity-6902474305570000896-KbLE/",
        title: "Conditional Offer from Dundalk Institute of Technology, Ireland",
        description: "IDN Boarding School congratulates Rega Rizkan Azizan, SMK IDN Batch 3 Software Engineering student, on receiving a Conditional Letter of Offer for the International Foundation Programme, BSc (Hons) in Computing Software Development.",
        image: "assets/img/publications/20-conditional-offer-from-dundalk-institute-of-tech.webp",
        fit: "contain"
    }
];

let currentIndex = 0;

function renderPublications() {
    const container = document.getElementById('pub-container');
    container.innerHTML = '';

    publications.forEach((item) => {
        const card = document.createElement('a');
        card.href = item.url;
        card.target = '_blank';
        card.rel = 'noopener';
        card.className = 'pub-card';
        card.innerHTML = `
            <img src="${item.image}" alt="" class="pub-img pub-img-${item.fit}" loading="lazy" decoding="async">
            <div class="pub-info">
                <h3></h3>
                <p></p>
                <span class="pub-domain">${new URL(item.url).hostname.replace('www.', '')}</span>
            </div>`;
        card.querySelector('h3').textContent = item.title;
        card.querySelector('p').textContent = item.description;
        container.appendChild(card);
    });

    generateDots(publications.length);
    setupPubLoop(container);

    setTimeout(() => {
        scrollToCard(pubRealCount > 1 ? pubRealCount : 0, true);
        updateCenterCard();
    }, 100);
}

let pubRealCount = 0;

function setupPubLoop(container) {
    const realCards = Array.from(container.querySelectorAll('.pub-card'));
    pubRealCount = realCards.length;
    realCards.forEach((card, i) => { card.dataset.index = i; });
    if (pubRealCount < 2) return;

    const makeClone = card => {
        const clone = card.cloneNode(true);
        clone.dataset.clone = 'true';
        clone.setAttribute('aria-hidden', 'true');
        clone.tabIndex = -1;
        return clone;
    };
    const before = document.createDocumentFragment();
    realCards.forEach(card => before.appendChild(makeClone(card)));
    container.insertBefore(before, realCards[0]);
    realCards.forEach(card => container.appendChild(makeClone(card)));
}

function settlePubLoop() {
    const wrapper = document.getElementById('pub-container');
    const cards = wrapper.querySelectorAll('.pub-card');
    if (pubRealCount < 2 || cards.length < pubRealCount * 3) return;
    updateCenterCard();
    const pos = currentIndex;
    if (pos >= pubRealCount && pos < pubRealCount * 2) return;

    const target = Number(cards[pos].dataset.index) + pubRealCount;
    wrapper.classList.add('no-anim');
    wrapper.scrollTo({ left: wrapper.scrollLeft + cards[target].offsetLeft - cards[pos].offsetLeft, behavior: 'instant' });
    updateCenterCard();
    requestAnimationFrame(() => requestAnimationFrame(() => wrapper.classList.remove('no-anim')));
}

function updateCenterCard() {
    const wrapper = document.getElementById('pub-container');
    const cards = wrapper.querySelectorAll('.pub-card');
    if (cards.length === 0) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const wrapperCenter = wrapperRect.left + (wrapperRect.width / 2);

    let closestCard = null;
    let minDistance = Infinity;
    let activeIndex = 0;

    cards.forEach((card, index) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + (cardRect.width / 2);
        const distance = Math.abs(wrapperCenter - cardCenter);

        if (distance < minDistance) {
            minDistance = distance;
            closestCard = card;
            activeIndex = index;
        }
    });

    cards.forEach(card => {
        if (card === closestCard) card.classList.add('active-center');
        else card.classList.remove('active-center');
    });

    currentIndex = activeIndex;
    updateDotsUI(Number(closestCard.dataset.index) || 0);
}

function updateDotsUI(index) {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        if (i === index) dot.classList.add('active-dot');
        else dot.classList.remove('active-dot');
    });
}

function generateDots(total) {
    const dotsContainer = document.getElementById('dots-container');
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.addEventListener('click', () => scrollToCard(pubRealCount > 1 ? pubRealCount + i : i));
        dotsContainer.appendChild(dot);
    }
}

function scrollToCard(index, instant) {
    const wrapper = document.getElementById('pub-container');
    const cards = wrapper.querySelectorAll('.pub-card');

    if (index >= 0 && index < cards.length) {
        const targetCard = cards[index];
        const scrollPos = targetCard.offsetLeft - (wrapper.clientWidth / 2) + (targetCard.clientWidth / 2);

        if (instant) wrapper.classList.add('no-anim');
        wrapper.scrollTo({
            left: scrollPos,
            behavior: instant ? 'instant' : 'smooth'
        });
        if (instant) requestAnimationFrame(() => requestAnimationFrame(() => wrapper.classList.remove('no-anim')));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderPublications();

    const wrapper = document.getElementById('pub-container');

    let pubSettleTimer;
    wrapper.addEventListener('scroll', () => {
        updateCenterCard();
        clearTimeout(pubSettleTimer);
        pubSettleTimer = setTimeout(settlePubLoop, 140);
    });
    window.addEventListener('resize', () => {
        updateCenterCard();
        clearTimeout(pubSettleTimer);
        pubSettleTimer = setTimeout(() => scrollToCard(currentIndex, true), 140);
    });

    document.getElementById('prev-btn').addEventListener('click', () => {
        settlePubLoop();
        scrollToCard(currentIndex - 1);
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        settlePubLoop();
        scrollToCard(currentIndex + 1);
    });
});

function switchTab(targetId) {
    const header = document.querySelector('.resume-header');
    const tabs = Array.from(header.querySelectorAll('.resume-tab'));
    const clickedTab = document.querySelector(`.resume-tab[onclick="switchTab('${targetId}')"]`);

    if (clickedTab.classList.contains('active-tab')) return;

    const firstPositions = tabs.map(tab => tab.getBoundingClientRect().left);

    tabs.forEach(tab => {
        tab.classList.remove('active-tab');
        tab.classList.add('inactive-tab');
    });
    clickedTab.classList.remove('inactive-tab');
    clickedTab.classList.add('active-tab');

    const lastPositions = tabs.map(tab => tab.getBoundingClientRect().left);

    tabs.forEach((tab, index) => {
        const deltaX = firstPositions[index] - lastPositions[index];

        tab.style.transition = 'none';
        tab.style.transform = `translateX(${deltaX}px)`;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                tab.style.transition = 'transform 1.5s cubic-bezier(0.22, 1, 0.36, 1), font-size 1.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.5s ease, color 1.5s ease';
                tab.style.transform = 'translateX(0)';
            });
        });
    });

    document.querySelectorAll('.resume-pane').forEach(pane => {
        pane.classList.remove('active-pane');
        pane.style.animation = 'none';
    });

    const targetPane = document.getElementById(targetId);
    targetPane.classList.add('active-pane');
    void targetPane.offsetWidth;
    targetPane.style.animation = 'slideUpFade 1.5s ease forwards';
}

let isGalleryExpanded = false;

function handleGalleryMobile(e) {
    const items = document.querySelectorAll('.masonry-item');
    const toggleBtn = document.getElementById('gallery-toggle-btn');
    const wrapper = document.querySelector('.gallery-toggle-wrapper');

    const isMobile = window.innerWidth <= 768;

    if (!isMobile) {
        items.forEach(item => {
            item.classList.remove('hidden-on-mobile');
            item.style.animation = 'none';
        });
        if (wrapper) wrapper.style.display = 'none';
        return;
    }

    if (wrapper) wrapper.style.display = 'flex';

    if (isGalleryExpanded) {
        items.forEach(item => {
            if (item.classList.contains('hidden-on-mobile')) {
                item.classList.remove('hidden-on-mobile');

                item.style.animation = 'none';
                void item.offsetWidth;
                item.style.animation = 'slideUpFade 0.6s ease forwards';
            }
        });
        toggleBtn.innerHTML = '&larr; See less';

        if (e && e.type === 'click') {
            setTimeout(() => {
                const gallerySection = document.getElementById('gallery');
                if (gallerySection) {
                    const y = gallerySection.getBoundingClientRect().top + window.scrollY - 80;
                    smoothScrollTo(y);
                }
            }, 50);
        }
    } else {
        const seenAlts = new Set();

        items.forEach(item => {
            const img = item.querySelector('img');
            const altText = img ? img.getAttribute('alt') : '';

            if (seenAlts.has(altText)) {
                item.classList.add('hidden-on-mobile');
                item.style.animation = 'none';
            } else {
                seenAlts.add(altText);
                item.classList.remove('hidden-on-mobile');
            }
        });
        toggleBtn.innerHTML = 'See more &rarr;';

        if (e && e.type === 'click') {
            setTimeout(() => {
                const gallerySection = document.getElementById('gallery');
                if (gallerySection) {
                    const y = gallerySection.getBoundingClientRect().top + window.scrollY - 80;
                    smoothScrollTo(y);
                }
            }, 50);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('gallery-toggle-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            isGalleryExpanded = !isGalleryExpanded;
            handleGalleryMobile(e);
        });
    }

    handleGalleryMobile();
    window.addEventListener('resize', () => {
        handleGalleryMobile();
    });
});

let isProjectExpanded = false;

function handleProjectToggle(e) {
    const projects = document.querySelectorAll('.project-card');
    const toggleBtn = document.getElementById('project-toggle-btn');
    if (!toggleBtn) return;

    if (isProjectExpanded) {
        projects.forEach((project, index) => {
            if (project.classList.contains('hidden-project')) {
                project.classList.remove('hidden-project');

                project.style.animation = 'none';
                void project.offsetWidth;
                project.style.animation = 'slideUpFade 0.6s ease forwards';
            }
        });
        toggleBtn.innerHTML = '&larr; See less';
    } else {
        projects.forEach((project, index) => {
            if (index >= 4) {
                project.classList.add('hidden-project');
                project.style.animation = 'none';
            } else {
                project.classList.remove('hidden-project');
            }
        });
        toggleBtn.innerHTML = 'See more &rarr;';

        if (e && e.type === 'click') {
            setTimeout(() => {
                const projectSection = document.getElementById('projects');
                if (projectSection) {
                    const y = projectSection.getBoundingClientRect().top + window.scrollY - 80;
                    smoothScrollTo(y);
                }
            }, 50);
        }
    }
}

function initSkillsCloud() {
    const cloud = document.getElementById('skills-cloud');
    const caption = document.getElementById('skills-caption');
    if (!cloud) return;

    const groups = Array.from(cloud.querySelectorAll('.skill-group')).map(el => ({
        name: el.dataset.group || '',
        words: Array.from(el.querySelectorAll('.skill-word'))
            .map(w => ({ el: w, weight: Number(w.dataset.w) || 1 }))
            .sort((a, b) => b.weight - a.weight)
    }));
    if (groups.length === 0) return;

    const overlaps = (a, b) =>
        a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

    function place(scale, width) {
        cloud.style.setProperty('--cloud-scale', scale);
        const gapX = 18 * Math.max(scale, 0.4);
        const gapY = 9 * Math.max(scale, 0.4);

        groups.forEach(g => g.words.forEach(w => {
            w.w = w.el.offsetWidth + gapX;
            w.h = w.el.offsetHeight + gapY;
        }));

        const stretch = Math.sqrt(width < 640 ? 1 : 2.4);
        const groupGap = 8 * Math.max(scale, 0.5);
        const half = width / 2;
        const clampX = (x, halfSize) => {
            const limit = Math.max(half - halfSize, 0);
            return Math.max(-limit, Math.min(limit, x));
        };
        const placed = [];
        const packed = [];

        if (width < 640) {
            groups.forEach(g => {
                let sumX = 0, sumY = 0, n = 0;
                g.words.forEach(w => {
                    const ax = n ? sumX / n : 0, ay = n ? sumY / n : 0;
                    let spot = null;
                    for (let t = 0; t < 4000 && !spot; t += 0.08) {
                        const rad = t * 1.6;
                        const cx = clampX(ax + Math.cos(t) * rad * 1.3, w.w / 2);
                        const cy = ay + Math.sin(t) * rad;
                        const rect = { x: cx - w.w / 2, y: cy - w.h / 2, w: w.w, h: w.h };
                        if (!placed.some(p => overlaps(p, rect))) spot = rect;
                    }
                    w.rect = spot || { x: -w.w / 2, y: placed.length * w.h, w: w.w, h: w.h };
                    placed.push(w.rect);
                    sumX += w.rect.x + w.w / 2;
                    sumY += w.rect.y + w.h / 2;
                    n++;
                });
            });
        }

        if (width >= 640) groups.forEach(g => {
            const area = g.words.reduce((sum, w) => sum + w.w * w.h, 0);
            const widest = Math.max(...g.words.map(w => w.w));
            g.r = Math.max(Math.sqrt(area * 1.15 / Math.PI), widest * 0.5);
            const fits = (x, y) => packed.every(p => Math.hypot(p.x - x, p.y - y) >= p.r + g.r + groupGap);

            g.x = 0;
            g.y = 0;
            for (let t = 0; t < 2000; t += 0.05) {
                const rad = t * 3;
                const x = clampX(Math.cos(t) * rad * stretch, g.r);
                const y = Math.sin(t) * rad / stretch;
                if (fits(x, y)) {
                    g.x = x;
                    g.y = y;
                    break;
                }
            }
            packed.push(g);
        });

        if (width >= 640) groups.forEach(g => {
            const others = groups.filter(o => o !== g);
            g.words.forEach(w => {
                let spot = null;
                for (let strict = 1; strict >= 0 && !spot; strict--) {
                    const maxRad = strict ? g.r * 2.2 : Infinity;
                    for (let t = 0, rad = 0; rad < maxRad && t < 1500; t += 0.1) {
                        rad = t * 2;
                        const cx = clampX(g.x + Math.cos(t) * rad * 1.5, w.w / 2);
                        const cy = g.y + Math.sin(t) * rad * 0.75;
                        if (strict) {
                            const own = Math.hypot(cx - g.x, cy - g.y) / g.r;
                            if (others.some(o => Math.hypot(cx - o.x, cy - o.y) / o.r < own)) continue;
                        }
                        const rect = { x: cx - w.w / 2, y: cy - w.h / 2, w: w.w, h: w.h };
                        if (!placed.some(p => overlaps(p, rect))) {
                            spot = rect;
                            break;
                        }
                    }
                }
                w.rect = spot || { x: g.x - w.w / 2, y: g.y - w.h / 2, w: w.w, h: w.h };
                placed.push(w.rect);
            });
        });

        const pullX = width < 640 ? 1 : 1 / (stretch * stretch);
        const targetY = 0;
        const STEP = 1.5;
        const hits = (r, x, y) => placed.some(o =>
            o !== r && x < o.x + o.w && x + r.w > o.x && y < o.y + o.h && y + r.h > o.y);
        const pullDist = r => Math.hypot((r.x + r.w / 2) * pullX, r.y + r.h / 2 - targetY);
        for (let pass = 0; pass < (width < 640 ? 3 : 2); pass++) {
            placed.slice().sort((a, b) => pullDist(a) - pullDist(b)).forEach(r => {
                for (let i = 0; i < 600; i++) {
                    const vx = -(r.x + r.w / 2) * pullX;
                    const vy = targetY - (r.y + r.h / 2);
                    const len = Math.hypot(vx, vy);
                    if (len < STEP) break;
                    const sx = vx / len * STEP, sy = vy / len * STEP;
                    if (!hits(r, r.x + sx, r.y + sy)) { r.x += sx; r.y += sy; continue; }

                    if (Math.abs(sy) > STEP * 0.3 && !hits(r, r.x, r.y + Math.sign(sy) * STEP)) {
                        r.y += Math.sign(sy) * STEP;
                        continue;
                    }
                    if (Math.abs(sx) > STEP * 0.3 && !hits(r, r.x + Math.sign(sx) * STEP, r.y)) {
                        r.x += Math.sign(sx) * STEP;
                        continue;
                    }
                    break;
                }
            });
        }

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        placed.forEach(p => {
            minX = Math.min(minX, p.x);
            minY = Math.min(minY, p.y);
            maxX = Math.max(maxX, p.x + p.w);
            maxY = Math.max(maxY, p.y + p.h);
        });
        return { minX, minY, width: maxX - minX, height: maxY - minY, gapX, gapY };
    }

    let lastWidth = 0;

    function layout() {
        const width = cloud.clientWidth;
        if (!width) return;
        lastWidth = width;
        cloud.classList.add('is-cloud');

        let scale = Math.min(1, Math.max(0.45, width / 1150));
        let box = place(scale, width);
        for (let i = 0; i < 30 && box.width > width; i++) {
            scale *= 0.96;
            box = place(scale, width);
        }

        const offsetX = (width - box.width) / 2 - box.minX;
        groups.forEach(g => g.words.forEach(w => {
            w.el.style.left = Math.round(w.rect.x + offsetX + box.gapX / 2) + 'px';
            w.el.style.top = Math.round(w.rect.y - box.minY + box.gapY / 2) + 'px';
        }));
        cloud.style.height = Math.ceil(box.height) + 'px';
    }

    layout();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (cloud.clientWidth !== lastWidth) layout();
        }, 150);
    });

    const allWords = groups.flatMap(g => g.words.map(w => w.el));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeWord = null;

    function setOffset(el, dx, dy, scale, delayMs) {
        const span = el.firstElementChild;
        if (!span) return;
        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
            span.style.setProperty('--dx', dx.toFixed(1) + 'px');
            span.style.setProperty('--dy', dy.toFixed(1) + 'px');
        } else {
            span.style.removeProperty('--dx');
            span.style.removeProperty('--dy');
        }
        if (scale && scale < 0.995) span.style.setProperty('--s', scale.toFixed(3));
        else span.style.removeProperty('--s');
        span.style.transitionDelay = delayMs ? Math.round(delayMs) + 'ms' : '';
    }

    function pushNeighbors(target) {
        const hoverScale = parseFloat(getComputedStyle(cloud).getPropertyValue('--hover-scale')) || 1.3;
        const tw = target.offsetWidth, th = target.offsetHeight;
        const tx = target.offsetLeft + tw / 2, ty = target.offsetTop + th / 2;
        const growX = tw * (hoverScale - 1) / 2 + 10;
        const growY = th * (hoverScale - 1) / 2 + 6;

        const EDGE = 6, cw = cloud.clientWidth;
        const clampOx = (it, ox) => Math.max(-EDGE - it.x, Math.min(cw + EDGE - it.w - it.x, ox));
        const fitsOx = (it, ox) => it.x + ox >= -EDGE && it.x + ox + it.w <= cw + EDGE;

        const strength = (hoverScale - 1) * 1.25 * (0.6 + 0.4 * Math.min(1, tw / 250));
        const sigmaX = 90 + tw * 0.6, sigmaY = 45 + th * 1.5;
        const items = allWords.filter(el => el !== target).map(el => {
            const w = el.offsetWidth, h = el.offsetHeight;
            const x = el.offsetLeft, y = el.offsetTop;
            const dx = x + w / 2 - tx, dy = y + h / 2 - ty;
            const rho = Math.hypot(dx / sigmaX, dy / sigmaY);
            const g = strength * Math.exp(-rho * rho / 2);
            return { el, x, y, w, h, rho, k: g / strength, dist: Math.hypot(dx, dy), ox: dx * g, oy: dy * g };
        });
        items.forEach(it => { it.ox = clampOx(it, it.ox); });

        const PAD = 3;
        const fixed = {
            x: target.offsetLeft - growX + 10, y: target.offsetTop - growY + 6,
            w: tw + (growX - 10) * 2, h: th + (growY - 6) * 2, ox: 0, oy: 0, dist: -1
        };
        const solids = [fixed, ...items];
        for (let pass = 0; pass < 24; pass++) {
            let moved = false;
            for (let i = 0; i < solids.length; i++) {
                for (let j = i + 1; j < solids.length; j++) {
                    const a = solids[i], b = solids[j];
                    const ax = a.x + a.ox, ay = a.y + a.oy, bx = b.x + b.ox, by = b.y + b.oy;
                    const overX = Math.min(ax + a.w, bx + b.w) - Math.max(ax, bx) + PAD;
                    const overY = Math.min(ay + a.h, by + b.h) - Math.max(ay, by) + PAD;
                    if (overX <= 0 || overY <= 0) continue;
                    if (!(a.ox || a.oy || b.ox || b.oy) && a !== fixed) continue;
                    const outer = a.dist > b.dist ? a : b;
                    const inner = outer === a ? b : a;

                    const sx = Math.sign(outer.x + outer.w / 2 - tx) || 1;
                    const sy = Math.sign(outer.y + outer.h / 2 - ty) || 1;
                    const ix = inner.x + inner.ox, iy = inner.y + inner.oy;
                    const ux = outer.x + outer.ox, uy = outer.y + outer.oy;
                    const shiftX = sx > 0 ? ix + inner.w + PAD - ux : ix - PAD - (ux + outer.w);
                    const shiftY = sy > 0 ? iy + inner.h + PAD - uy : iy - PAD - (uy + outer.h);
                    if (Math.abs(shiftX) < Math.abs(shiftY) && fitsOx(outer, outer.ox + shiftX)) outer.ox += shiftX;
                    else outer.oy += shiftY;
                    moved = true;
                }
            }
            if (!moved) break;
        }

        setOffset(target, 0, 0);

        items.forEach(it => setOffset(it.el, it.ox, it.oy, 1 - 0.1 * it.k, Math.min(90, it.rho * 30)));
    }

    function clearActiveClasses() {
        cloud.classList.remove('has-active');
        cloud.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
    }

    function activate(word) {
        if (word === activeWord) return;
        clearActiveClasses();
        activeWord = word;
        const group = word.closest('.skill-group');
        cloud.classList.add('has-active');
        word.classList.add('is-active');
        if (group) group.classList.add('is-active');
        if (cloud.classList.contains('is-cloud') && !reduceMotion.matches) pushNeighbors(word);
        if (caption) {
            caption.textContent = group ? group.dataset.group : '';
            caption.classList.add('show');
        }
    }

    function release() {
        if (!activeWord) return;
        activeWord = null;
        clearActiveClasses();
        allWords.forEach(el => setOffset(el, 0, 0));
        if (caption) caption.classList.remove('show');
    }

    let lastPointer = 'mouse';
    cloud.addEventListener('pointerdown', e => { lastPointer = e.pointerType; });
    cloud.addEventListener('pointerover', e => {
        if (e.pointerType === 'touch') return;
        const word = e.target.closest('.skill-word');
        if (word) activate(word);
    });
    cloud.addEventListener('pointerout', e => {
        if (e.pointerType === 'touch') return;
        const to = e.relatedTarget;
        if (!to || !to.closest || !to.closest('.skill-word')) release();
    });
    cloud.addEventListener('click', e => {
        if (lastPointer === 'mouse') return;
        const word = e.target.closest('.skill-word');
        if (!word || word === activeWord) release();
        else activate(word);
    });
    document.addEventListener('click', e => {
        if (activeWord && lastPointer !== 'mouse' && !cloud.contains(e.target)) release();
    });

    window.addEventListener('resize', () => {
        if (cloud.clientWidth !== lastWidth) release();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const projectBtn = document.getElementById('project-toggle-btn');
    if (projectBtn) {
        projectBtn.addEventListener('click', (e) => {
            e.preventDefault();
            isProjectExpanded = !isProjectExpanded;
            handleProjectToggle(e);
        });
    }

    handleProjectToggle();

    initSkillsCloud();

    initCertCards();
    initCertFilter();

    updateCertMobileCols();
});

function initCertCards() {
    const cards = document.querySelectorAll('.cert-card');
    cards.forEach(card => {
        const inner = card.querySelector('.cert-card-inner');
        const img = card.querySelector('img');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            const tiltX = dy * -10;
            const tiltY = dx * 10;
            inner.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
        });

        card.addEventListener('mouseleave', () => {
            inner.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
        });

        card.addEventListener('click', () => {
            const src = img ? img.src : '';
            const title = card.dataset.title || '';
            const pages = parseInt(card.dataset.pages) || 1;
            const folder = card.dataset.folder || '';
            openCertLightbox(src, title, pages, folder);
        });
    });
}

function updateCertMobileCols() {
    const certGrid = document.getElementById('cert-grid');
    if (!certGrid) return;
    const visible = certGrid.querySelectorAll('.cert-card:not(.cert-hidden)').length;
    certGrid.classList.toggle('cert-grid-2col', visible > 3);
}

function setCertFilterOpen(open) {
    const filter = document.getElementById('cert-filter');
    const trigger = document.getElementById('cert-filter-trigger');
    if (!filter || !trigger) return;
    filter.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function initCertFilter() {
    const filter = document.getElementById('cert-filter');
    const trigger = document.getElementById('cert-filter-trigger');
    if (!filter || !trigger) return;

    const cards = Array.from(document.querySelectorAll('.cert-card'));
    document.querySelectorAll('.cert-tab').forEach((tab, i) => {
        tab.dataset.label = tab.textContent.trim();
        tab.style.setProperty('--i', i);
        const count = tab.dataset.cat === 'all'
            ? cards.length
            : cards.filter(card => card.dataset.cat === tab.dataset.cat).length;
        const badge = document.createElement('span');
        badge.className = 'cert-tab-count';
        badge.textContent = count;
        tab.appendChild(badge);
    });

    trigger.addEventListener('click', () => setCertFilterOpen(!filter.classList.contains('open')));
    document.addEventListener('click', e => {
        if (filter.classList.contains('open') && !filter.contains(e.target)) setCertFilterOpen(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && filter.classList.contains('open')) {
            setCertFilterOpen(false);
            trigger.focus();
        }
    });
}

function filterCerts(cat) {
    document.querySelectorAll('.cert-tab').forEach(tab => {
        const isActive = tab.dataset.cat === cat;
        tab.classList.toggle('active', isActive);
        if (isActive) {
            const current = document.getElementById('cert-filter-current');
            if (current) current.textContent = tab.dataset.label || tab.textContent.trim();
        }
    });
    setCertFilterOpen(false);

    const cards = document.querySelectorAll('.cert-card');
    let visibleIdx = 0;
    cards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        if (match) {
            card.classList.remove('cert-hidden');

            card.classList.remove('visible');
            card.style.transitionDelay = '0s';

            const capturedCard = card;
            const capturedDelay = (visibleIdx % 8) * 0.09;
            visibleIdx++;

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    capturedCard.style.transitionDelay = capturedDelay + 's';
                    capturedCard.classList.add('visible');
                });
            });

            if (certIO) certIO.observe(capturedCard);
        } else {
            card.classList.add('cert-hidden');
            card.classList.remove('visible');
            card.style.transitionDelay = '0s';
            if (certIO) certIO.unobserve(card);
        }
    });

    updateCertMobileCols();
}

function openCertLightbox(src, title, pages = 1, folder = '') {
    const lb = document.getElementById('cert-lightbox');
    const lbScroll = document.getElementById('cert-lightbox-scroll');
    const lbDots = document.getElementById('cert-lightbox-dots');
    const lbTit = document.getElementById('cert-lightbox-title');

    lbScroll.innerHTML = '';
    lbDots.innerHTML = '';

    lbTit.textContent = title;

    if (pages > 1 && folder) {
        for (let i = 1; i <= pages; i++) {
            const wrapper = document.createElement('div');
            wrapper.className = 'cert-img-wrapper';

            const img = document.createElement('img');
            img.src = `${folder}/page_${i}.webp`;
            img.alt = `${title} Page ${i}`;

            wrapper.appendChild(img);
            lbScroll.appendChild(wrapper);

            const dot = document.createElement('div');
            dot.className = 'cert-dot' + (i === 1 ? ' active' : '');
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            lbDots.appendChild(dot);
        }

        lbScroll.onscroll = () => {
            const center = lbScroll.clientHeight / 2;
            let closestIdx = 0;
            let minDiff = Infinity;
            const wrappers = lbScroll.querySelectorAll('.cert-img-wrapper');
            wrappers.forEach((wrapper, index) => {
                const rect = wrapper.getBoundingClientRect();
                const scrollRect = lbScroll.getBoundingClientRect();
                const imgCenter = rect.top - scrollRect.top + rect.height / 2;
                const diff = Math.abs(imgCenter - center);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIdx = index;
                }
            });
            document.querySelectorAll('.cert-dot').forEach((d, i) => {
                d.classList.toggle('active', i === closestIdx);
            });
        };
    } else {
        const wrapper = document.createElement('div');
        wrapper.className = 'cert-img-wrapper';

        const img = document.createElement('img');
        img.src = src;
        img.alt = title;
        img.id = 'cert-lightbox-img';

        wrapper.appendChild(img);
        lbScroll.appendChild(wrapper);
        lbScroll.onscroll = null;
    }

    lb.classList.add('open');
    document.body.style.overflow = 'hidden';

    lbScroll.scrollTop = 0;
}

function closeCertLightbox(e) {
    if (e && e.target.tagName.toLowerCase() === 'img') return;
    if (e && e.target.classList.contains('cert-dot')) return;
    if (e && e.target.id === 'cert-lightbox-scroll') return;

    const lb = document.getElementById('cert-lightbox');
    lb.classList.remove('open');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertLightbox();
});

(function () {
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('mobile-menu-overlay');
    const menuLinks = overlay.querySelectorAll('.mobile-menu-links a');

    function toggleMenu() {
        const isOpen = overlay.classList.contains('is-open');

        if (isOpen) {
            overlay.classList.remove('is-open');
            hamburger.classList.remove('is-active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        } else {
            overlay.classList.add('is-open');
            hamburger.classList.add('is-active');
            hamburger.setAttribute('aria-expanded', 'true');
            document.body.classList.add('menu-open');
        }
    }

    hamburger.addEventListener('click', toggleMenu);

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            overlay.classList.remove('is-open');
            hamburger.classList.remove('is-active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            toggleMenu();
        }
    });
})();

(function () {
    const sticker = document.getElementById('sticker-flip');
    if (!sticker) return;
    const canHover = window.matchMedia('(hover: hover)');

    sticker.addEventListener('click', (e) => {
        if (e.target.closest('.sticker-ig') || canHover.matches) return;
        sticker.classList.toggle('is-flipped');
    });

    sticker.addEventListener('keydown', (e) => {
        if (e.target !== sticker || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        sticker.classList.toggle('is-flipped');
    });
})();

(function () {
    const pane = document.getElementById('pane-experience');
    const btn = document.getElementById('exp-toggle-btn');
    if (!pane || !btn) return;
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const expand = !pane.classList.contains('show-all');
        pane.classList.toggle('show-all', expand);
        btn.innerHTML = expand ? '&larr; See less' : 'See more &rarr;';
        if (expand) {
            pane.querySelectorAll('.timeline-item:nth-child(n+4)').forEach((item) => {
                item.style.animation = 'none';
                void item.offsetWidth;
                item.style.animation = 'slideUpFade 0.6s ease forwards';
            });
        } else {
            const section = document.getElementById('resume');
            smoothScrollTo(section.getBoundingClientRect().top + window.scrollY - 80);
        }
    });
})();

(function () {
    let viewerReady = null;
    const load = (el) => new Promise((resolve, reject) => {
        el.onload = resolve;
        el.onerror = reject;
        document.head.appendChild(el);
    });
    document.querySelectorAll('a[data-book]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            if (!viewerReady) {
                const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'assets/css/book-viewer.css' });
                const js = Object.assign(document.createElement('script'), { src: 'assets/js/book-viewer.js' });
                viewerReady = Promise.all([load(css), load(js)]);
            }
            viewerReady
                .then(() => window.openBook(link))
                .catch(() => { viewerReady = null; window.open(link.href, '_blank', 'noopener'); });
        });
    });
})();

function smoothScrollTo(y) {
    if (window.lenis) window.lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    if (!window.Lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,

        virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaY) >= Math.abs(deltaX),
    });
    window.lenis = lenis;
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        a.addEventListener('click', (e) => {
            const target = document.querySelector(id);
            if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
        });
    });

    const syncLock = () => {
        const locked = document.documentElement.classList.contains('is-loading') ||
            document.body.classList.contains('menu-open') || document.body.style.overflow === 'hidden';
        locked ? lenis.stop() : lenis.start();
    };
    new MutationObserver(syncLock).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
    document.addEventListener('zen:ready', syncLock);
    syncLock();
});

document.querySelectorAll('.univ-link').forEach((link) => {
    const media = link.querySelectorAll('.univ-preview [data-src]');
    if (!media.length) return;
    const load = () => media.forEach((el) => {
        if (!el.dataset.src) return;
        el.src = el.dataset.src;
        el.removeAttribute('data-src');
    });
    ['mouseenter', 'focus', 'touchstart'].forEach((type) => link.addEventListener(type, load, { once: true, passive: true }));
});

document.querySelectorAll('.zen-title-ink').forEach((ink) => {
    new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.6) ink.classList.add('is-written');
        else if (!entry.isIntersecting) ink.classList.remove('is-written');
    }, { threshold: [0, 0.6] }).observe(ink);
});
