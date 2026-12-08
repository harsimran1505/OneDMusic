/* ==========================================================================
   OneDMusic — Interactive Enhancements
   ========================================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initScrollProgress();
        initStickyHeader();
        initScrollReveal();
        initBackToTop();
        initBandMembers();
        initTrackEnhancements();
        initMiniPlayer();
        initEventReminders();
        initToastAndForms();
        initTicketModal();
        initDiscographyFeatures();
        initTourFilters();
        initContactEnhancements();
    });

    /* ---------- 1. Scroll Progress Bar ---------- */
    function initScrollProgress() {
        var bar = document.createElement('div');
        bar.className = 'od-scroll-progress';
        document.body.appendChild(bar);

        function updateProgress() {
            var scrollTop = window.scrollY || document.documentElement.scrollTop;
            var docHeight = document.documentElement.scrollHeight - window.innerHeight;
            var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
            bar.style.width = pct + '%';
        }
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    /* ---------- 2. Sticky Glass Header ---------- */
    function initStickyHeader() {
        var header = document.querySelector('.header');
        if (!header) return;

        function onScroll() {
            if (window.scrollY > 40) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---------- 3. Scroll Reveal ---------- */
    function initScrollReveal() {
        var targets = document.querySelectorAll(
            '.section-title, .event__item, .about__pic, .about__text, .service__item, .single_player_container, .youtube__item, .discography__item, .tours__item__text, .tours__item__pic, .contact__address, .contact__form'
        );
        if (!targets.length) return;

        targets.forEach(function (el) {
            el.classList.add('reveal-up');
        });

        if (!('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        targets.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ---------- 4. Back to Top Button ---------- */
    function initBackToTop() {
        var btn = document.createElement('button');
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = '<i class="fa fa-angle-up"></i>';
        document.body.appendChild(btn);

        window.addEventListener('scroll', function () {
            if (window.scrollY > 450) {
                btn.classList.add('show');
            } else {
                btn.classList.remove('show');
            }
        }, { passive: true });

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- 5. Interactive Band Members Spotlight ---------- */
    function initBandMembers() {
        var tabs = document.querySelectorAll('.member-tab');
        var nameEl = document.getElementById('memberName');
        var roleEl = document.getElementById('memberRole');
        var bioEl = document.getElementById('memberBio');
        if (!tabs.length || !nameEl || !roleEl || !bioEl) return;

        var members = {
            harry: {
                name: 'Harry Styles',
                role: 'Vocals • Showman',
                bio: 'Known for his raspy, soulful vocals and magnetic stage presence, Harry brought rock-inspired charisma to hits like "Story of My Life" and "Olivia".'
            },
            niall: {
                name: 'Niall Horan',
                role: 'Vocals • Acoustic Guitar',
                bio: 'The Irish heart of 1D—Niall’s acoustic guitar and warm harmonies anchored fan favorites like "Little Things" and "Slow Hands".'
            },
            louis: {
                name: 'Louis Tomlinson',
                role: 'Vocals • Songwriter',
                bio: 'One of the band’s primary songwriters, Louis co-wrote "Story of My Life" and "No Control", giving 1D its anthemic indie-pop edge.'
            },
            liam: {
                name: 'Liam Payne',
                role: 'Vocals • Producer',
                bio: 'Often leading live vocal arrangements, Liam co-wrote major Midnight Memories and Four tracks and brought R&B-pop precision to the group.'
            },
            zayn: {
                name: 'Zayn Malik',
                role: 'High-Note Vocals (2010–2015)',
                bio: 'Celebrated for effortless falsetto runs and soaring high notes on "You & I", "Best Song Ever", and "Night Changes".'
            }
        };

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                tabs.forEach(function (t) { t.classList.remove('active'); });
                tab.classList.add('active');
                var key = tab.getAttribute('data-member');
                var data = members[key];
                if (data) {
                    nameEl.textContent = data.name;
                    roleEl.textContent = data.role;
                    bioEl.textContent = data.bio;
                }
            });
        });
    }

    /* ---------- 6. Track Search & Favorites ---------- */
    function initTrackEnhancements() {
        var searchInput = document.getElementById('trackSearchInput');
        var favFilterBtn = document.getElementById('trackFavFilter');
        var containers = document.querySelectorAll('.single_player_container');
        if (!containers.length) return;

        var likedTracks = JSON.parse(localStorage.getItem('od_liked_tracks') || '[]');
        var showFavOnly = false;

        function saveLikes() {
            localStorage.setItem('od_liked_tracks', JSON.stringify(likedTracks));
        }

        function filterTracks() {
            var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
            containers.forEach(function (card) {
                var title = (card.querySelector('h4') ? card.querySelector('h4').textContent : '').toLowerCase();
                var album = (card.querySelector('.track-album-tag') ? card.querySelector('.track-album-tag').textContent : '').toLowerCase();
                var id = card.getAttribute('data-track-id') || title;
                var isLiked = likedTracks.indexOf(id) !== -1;

                var matchesSearch = !q || title.indexOf(q) !== -1 || album.indexOf(q) !== -1;
                var matchesFav = !showFavOnly || isLiked;
                card.style.display = (matchesSearch && matchesFav) ? '' : 'none';
            });
        }

        document.querySelectorAll('.track-like-btn').forEach(function (btn) {
            var card = btn.closest('.single_player_container');
            var id = card ? (card.getAttribute('data-track-id') || card.querySelector('h4').textContent) : '';
            if (likedTracks.indexOf(id) !== -1) {
                btn.classList.add('liked');
                btn.innerHTML = '<i class="fa fa-heart"></i>';
            }

            btn.addEventListener('click', function () {
                var idx = likedTracks.indexOf(id);
                if (idx === -1) {
                    likedTracks.push(id);
                    btn.classList.add('liked');
                    btn.innerHTML = '<i class="fa fa-heart"></i>';
                    showToast('Added to your favorite tracks');
                } else {
                    likedTracks.splice(idx, 1);
                    btn.classList.remove('liked');
                    btn.innerHTML = '<i class="fa fa-heart-o"></i>';
                    showToast('Removed from favorites');
                }
                saveLikes();
                filterTracks();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', filterTracks);
        }

        if (favFilterBtn) {
            favFilterBtn.addEventListener('click', function () {
                showFavOnly = !showFavOnly;
                favFilterBtn.classList.toggle('active', showFavOnly);
                filterTracks();
            });
        }
    }

    /* ---------- 7. Floating Mini Player (jPlayer Sync) ---------- */
    function initMiniPlayer() {
        if (typeof window.jQuery === 'undefined') return;
        var $ = window.jQuery;
        var $players = $('.jplayer');
        if (!$players.length) return;

        var mini = document.createElement('div');
        mini.className = 'od-mini-player';
        mini.innerHTML =
            '<div class="od-eq"><span></span><span></span><span></span></div>' +
            '<div class="od-mini-player__info">' +
                '<span class="od-mini-player__label">Now Playing</span>' +
                '<span class="od-mini-player__title" id="odMiniTitle">Night Changes</span>' +
            '</div>' +
            '<div class="od-mini-player__controls">' +
                '<button class="od-mini-btn" id="odMiniPrev" aria-label="Previous track"><i class="fa fa-step-backward"></i></button>' +
                '<button class="od-mini-btn od-mini-btn--play" id="odMiniPlay" aria-label="Play or pause"><i class="fa fa-pause"></i></button>' +
                '<button class="od-mini-btn" id="odMiniNext" aria-label="Next track"><i class="fa fa-step-forward"></i></button>' +
                '<button class="od-mini-btn" id="odMiniClose" aria-label="Close mini player"><i class="fa fa-times"></i></button>' +
            '</div>';
        document.body.appendChild(mini);

        var titleEl = mini.querySelector('#odMiniTitle');
        var playBtn = mini.querySelector('#odMiniPlay');
        var prevBtn = mini.querySelector('#odMiniPrev');
        var nextBtn = mini.querySelector('#odMiniNext');
        var closeBtn = mini.querySelector('#odMiniClose');

        var currentIndex = 0;
        var isPlaying = false;

        $players.each(function (idx) {
            var $p = $(this);
            $p.on($.jPlayer.event.play, function () {
                currentIndex = idx;
                isPlaying = true;
                $('.single_player_container').removeClass('is-playing');
                var $card = $p.closest('.single_player_container');
                $card.addClass('is-playing');

                var trackTitle = $card.find('h4').text() || 'One Direction';
                titleEl.textContent = trackTitle;
                playBtn.innerHTML = '<i class="fa fa-pause"></i>';
                mini.classList.add('visible', 'playing');
            });

            $p.on($.jPlayer.event.pause + ' ' + $.jPlayer.event.ended, function () {
                isPlaying = false;
                $(this).closest('.single_player_container').removeClass('is-playing');
                playBtn.innerHTML = '<i class="fa fa-play"></i>';
                mini.classList.remove('playing');
            });
        });

        playBtn.addEventListener('click', function () {
            var $target = $players.eq(currentIndex);
            if (isPlaying) {
                $target.jPlayer('pause');
            } else {
                $target.jPlayer('play');
            }
        });

        prevBtn.addEventListener('click', function () {
            var prev = (currentIndex - 1 + $players.length) % $players.length;
            $players.eq(prev).jPlayer('play');
        });

        nextBtn.addEventListener('click', function () {
            var next = (currentIndex + 1) % $players.length;
            $players.eq(next).jPlayer('play');
        });

        closeBtn.addEventListener('click', function () {
            $players.eq(currentIndex).jPlayer('pause');
            mini.classList.remove('visible', 'playing');
        });
    }

    /* ---------- 8. Event Card Reminder Toggles ---------- */
    function initEventReminders() {
        var btns = document.querySelectorAll('.event-remind-btn');
        if (!btns.length) return;

        var savedEvents = JSON.parse(localStorage.getItem('od_saved_events') || '[]');

        btns.forEach(function (btn) {
            var eventName = btn.getAttribute('data-event');
            if (savedEvents.indexOf(eventName) !== -1) {
                btn.classList.add('saved');
                btn.innerHTML = '<i class="fa fa-bell"></i> Reminder Set';
            }

            btn.addEventListener('click', function () {
                var idx = savedEvents.indexOf(eventName);
                if (idx === -1) {
                    savedEvents.push(eventName);
                    btn.classList.add('saved');
                    btn.innerHTML = '<i class="fa fa-bell"></i> Reminder Set';
                    showToast('Reminder set for ' + eventName + '!');
                } else {
                    savedEvents.splice(idx, 1);
                    btn.classList.remove('saved');
                    btn.innerHTML = '<i class="fa fa-bell-o"></i> Remind Me';
                    showToast('Reminder removed for ' + eventName);
                }
                localStorage.setItem('od_saved_events', JSON.stringify(savedEvents));
            });
        });
    }

    /* ---------- 9. Toast & Form Handlers ---------- */
    function showToast(message) {
        var toast = document.querySelector('.od-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'od-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function () {
            toast.classList.remove('show');
        }, 3400);
    }
    window.odShowToast = showToast;

    function initToastAndForms() {
        document.querySelectorAll('.footer__newslatter form').forEach(function (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var input = form.querySelector('input[type="text"], input[type="email"]');
                var val = input ? input.value.trim() : '';
                if (!val || val.indexOf('@') === -1) {
                    showToast('Please enter a valid email address.');
                    return;
                }
                showToast('Subscribed! Welcome to the One Direction fan list.');
                form.reset();
            });
        });

        var contactForm = document.querySelector('.contact__form form');
        if (contactForm) {
            contactForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var name = contactForm.querySelector('input[placeholder="Name"]');
                var email = contactForm.querySelector('input[placeholder="Email"]');
                if (!name || !name.value.trim() || !email || email.value.indexOf('@') === -1) {
                    showToast('Please fill in your name and a valid email.');
                    return;
                }
                showToast('Message sent! Thank you for reaching out.');
                contactForm.reset();
            });
        }
    }

    /* ---------- 10. Ticket Booking Modal (with Live Price) ---------- */
    function initTicketModal() {
        var triggers = document.querySelectorAll('.js-open-tickets');
        if (!triggers.length) return;

        var backdrop = document.createElement('div');
        backdrop.className = 'od-modal-backdrop';
        backdrop.innerHTML =
            '<div class="od-modal" role="dialog" aria-modal="true" aria-labelledby="odModalTitle">' +
                '<button class="od-modal__close" aria-label="Close modal">&times;</button>' +
                '<h3 id="odModalTitle">Reserve Concert Tickets</h3>' +
                '<p class="od-modal__sub">Lock in your spot for the upcoming live tribute & festival experience.</p>' +
                '<form id="odTicketForm">' +
                    '<div class="od-form-group">' +
                        '<label for="odTourSelect">Event / City</label>' +
                        '<select id="odTourSelect">' +
                            '<option value="Zomaland 2026 — Festival Pass">Zomaland 2026 — Festival Pass</option>' +
                            '<option value="Where We Are — Delhi (Dec 24)">Where We Are — Delhi (Dec 24)</option>' +
                            '<option value="On The Road Again — Mumbai (Dec 19)">On The Road Again — Mumbai (Dec 19)</option>' +
                            '<option value="Take Me Home — Bangalore (Nov 15)">Take Me Home — Bangalore (Nov 15)</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="od-form-group">' +
                        '<label for="odTierSelect">Ticket Tier</label>' +
                        '<select id="odTierSelect">' +
                            '<option value="35">General Admission — $35</option>' +
                            '<option value="75">Golden Circle — $75</option>' +
                            '<option value="140">VIP Soundcheck — $140</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="od-form-group">' +
                        '<label for="odQtyInput">Quantity</label>' +
                        '<input type="number" id="odQtyInput" min="1" max="8" value="2">' +
                    '</div>' +
                    '<div class="od-price-summary">' +
                        '<span>Estimated Total</span>' +
                        '<strong id="odTotalPrice">$70.00</strong>' +
                    '</div>' +
                    '<div class="od-form-group">' +
                        '<label for="odTicketEmail">Email for E-Ticket</label>' +
                        '<input type="email" id="odTicketEmail" placeholder="you@example.com" required>' +
                    '</div>' +
                    '<button type="submit" class="site-btn" style="width:100%">Confirm Reservation</button>' +
                '</form>' +
            '</div>';

        document.body.appendChild(backdrop);

        var closeBtn = backdrop.querySelector('.od-modal__close');
        var select = backdrop.querySelector('#odTourSelect');
        var tierSelect = backdrop.querySelector('#odTierSelect');
        var qtyInput = backdrop.querySelector('#odQtyInput');
        var totalEl = backdrop.querySelector('#odTotalPrice');
        var form = backdrop.querySelector('#odTicketForm');

        function updateTotal() {
            var price = parseFloat(tierSelect.value) || 35;
            var qty = Math.max(1, Math.min(8, parseInt(qtyInput.value, 10) || 1));
            totalEl.textContent = '$' + (price * qty).toFixed(2);
        }

        tierSelect.addEventListener('change', updateTotal);
        qtyInput.addEventListener('input', updateTotal);

        function closeModal() {
            backdrop.classList.remove('open');
        }

        triggers.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                var tour = btn.getAttribute('data-tour');
                if (tour && select) {
                    for (var i = 0; i < select.options.length; i++) {
                        if (select.options[i].value.indexOf(tour) !== -1) {
                            select.selectedIndex = i;
                            break;
                        }
                    }
                }
                updateTotal();
                backdrop.classList.add('open');
            });
        });

        closeBtn.addEventListener('click', closeModal);
        backdrop.addEventListener('click', function (e) {
            if (e.target === backdrop) closeModal();
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = form.querySelector('#odTicketEmail');
            if (!emailInput.value.trim()) return;
            closeModal();
            showToast('Reserved ' + qtyInput.value + 'x ticket(s) for ' + select.value + ' (' + totalEl.textContent + ')!');
            form.reset();
            qtyInput.value = 2;
            updateTotal();
        });
    }

    /* ---------- 11. Discography Filters, Search & Tracklist Modal ---------- */
    function initDiscographyFeatures() {
        var filterBtns = document.querySelectorAll('.disco-filter-btn');
        var items = document.querySelectorAll('.disco-card-col');
        var searchInput = document.getElementById('discoSearchInput');
        var activeEra = 'all';

        function applyDiscoFilters() {
            var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
            items.forEach(function (col) {
                var eraMatch = activeEra === 'all' || col.getAttribute('data-era') === activeEra;
                var title = (col.querySelector('h4') ? col.querySelector('h4').textContent : '').toLowerCase();
                var searchMatch = !q || title.indexOf(q) !== -1;
                col.style.display = (eraMatch && searchMatch) ? '' : 'none';
            });
        }

        if (filterBtns.length && items.length) {
            filterBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    filterBtns.forEach(function (b) { b.classList.remove('active'); });
                    btn.classList.add('active');
                    activeEra = btn.getAttribute('data-filter');
                    applyDiscoFilters();
                });
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', applyDiscoFilters);
        }

        // Album Wishlist Heart
        var likedAlbums = JSON.parse(localStorage.getItem('od_liked_albums') || '[]');
        document.querySelectorAll('.album-like-btn').forEach(function (btn) {
            var album = btn.getAttribute('data-album');
            if (likedAlbums.indexOf(album) !== -1) {
                btn.classList.add('liked');
                btn.innerHTML = '<i class="fa fa-heart"></i>';
            }
            btn.addEventListener('click', function () {
                var idx = likedAlbums.indexOf(album);
                if (idx === -1) {
                    likedAlbums.push(album);
                    btn.classList.add('liked');
                    btn.innerHTML = '<i class="fa fa-heart"></i>';
                    showToast('Saved "' + album + '" to your collection');
                } else {
                    likedAlbums.splice(idx, 1);
                    btn.classList.remove('liked');
                    btn.innerHTML = '<i class="fa fa-heart-o"></i>';
                    showToast('Removed "' + album + '" from collection');
                }
                localStorage.setItem('od_liked_albums', JSON.stringify(likedAlbums));
            });
        });

        // Tracklist Modal
        var tracklistBtns = document.querySelectorAll('.js-view-tracklist');
        if (!tracklistBtns.length) return;

        var albumTracks = {
            'Up All Night': [
                ['1. What Makes You Beautiful', '3:19'],
                ['2. Gotta Be You', '4:04'],
                ['3. One Thing', '3:17'],
                ['4. More Than This', '3:48'],
                ['5. Moments', '4:22']
            ],
            'Take Me Home': [
                ['1. Live While We\'re Young', '3:20'],
                ['2. Kiss You', '3:03'],
                ['3. Little Things', '3:39'],
                ['4. C\'mon, C\'mon', '2:45'],
                ['5. Rock Me', '3:20']
            ],
            'Midnight Memories': [
                ['1. Best Song Ever', '3:20'],
                ['2. Story of My Life', '4:05'],
                ['3. Diana', '3:04'],
                ['4. Midnight Memories', '2:56'],
                ['5. You & I', '3:57']
            ],
            'Four': [
                ['1. Steal My Girl', '3:48'],
                ['2. Ready to Run', '3:16'],
                ['3. Where Do Broken Hearts Go', '3:49'],
                ['4. 18', '4:08'],
                ['5. Night Changes', '3:46']
            ],
            'Made in the A.M.': [
                ['1. Hey Angel', '4:00'],
                ['2. Drag Me Down', '3:12'],
                ['3. Perfect', '3:50'],
                ['4. Infinity', '4:09'],
                ['5. History', '3:07']
            ],
            '1D Acoustic Sessions': [
                ['1. Little Things (Acoustic)', '3:42'],
                ['2. Night Changes (Live)', '3:51'],
                ['3. Story of My Life (Unplugged)', '4:10'],
                ['4. Moments (Acoustic)', '4:25']
            ]
        };

        var tlBackdrop = document.createElement('div');
        tlBackdrop.className = 'od-modal-backdrop';
        tlBackdrop.innerHTML =
            '<div class="od-modal" role="dialog" aria-modal="true">' +
                '<button class="od-modal__close" aria-label="Close modal">&times;</button>' +
                '<h3 id="tlAlbumTitle">Album Tracklist</h3>' +
                '<p class="od-modal__sub" id="tlAlbumMeta">Featured tracks</p>' +
                '<ul class="od-tracklist-list" id="tlTrackList"></ul>' +
            '</div>';
        document.body.appendChild(tlBackdrop);

        var tlClose = tlBackdrop.querySelector('.od-modal__close');
        var tlTitle = tlBackdrop.querySelector('#tlAlbumTitle');
        var tlMeta = tlBackdrop.querySelector('#tlAlbumMeta');
        var tlList = tlBackdrop.querySelector('#tlTrackList');

        tlClose.addEventListener('click', function () { tlBackdrop.classList.remove('open'); });
        tlBackdrop.addEventListener('click', function (e) {
            if (e.target === tlBackdrop) tlBackdrop.classList.remove('open');
        });

        tracklistBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var album = btn.getAttribute('data-album');
                var year = btn.getAttribute('data-year') || '';
                tlTitle.textContent = album;
                tlMeta.textContent = 'Released ' + year + ' • Highlighted Tracklist';
                var list = albumTracks[album] || [];
                tlList.innerHTML = list.map(function (item) {
                    return '<li><span>' + item[0] + '</span><span class="tl-dur">' + item[1] + '</span></li>';
                }).join('');
                tlBackdrop.classList.add('open');
            });
        });
    }

    /* ---------- 12. Tours City Filter ---------- */
    function initTourFilters() {
        var btns = document.querySelectorAll('.tour-filter-btn');
        var cards = document.querySelectorAll('.tour-row-group');
        if (!btns.length || !cards.length) return;

        btns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                btns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                var city = btn.getAttribute('data-city');
                cards.forEach(function (group) {
                    group.style.display = (city === 'all' || group.getAttribute('data-city') === city) ? '' : 'none';
                });
            });
        });
    }

    /* ---------- 13. Contact Inquiry Pills & Copy Buttons ---------- */
    function initContactEnhancements() {
        var pills = document.querySelectorAll('.inquiry-pill');
        var commentBox = document.querySelector('.contact__form textarea');
        if (pills.length) {
            pills.forEach(function (pill) {
                pill.addEventListener('click', function () {
                    pills.forEach(function (p) { p.classList.remove('active'); });
                    pill.classList.add('active');
                    if (commentBox && !commentBox.value.trim()) {
                        commentBox.placeholder = 'Tell us about your ' + pill.textContent.toLowerCase() + ' inquiry...';
                    }
                });
            });
        }

        document.querySelectorAll('.copy-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var text = btn.getAttribute('data-copy');
                if (!text) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(function () {
                        showToast('Copied "' + text + '" to clipboard!');
                    });
                } else {
                    showToast(text);
                }
            });
        });
    }
})();
