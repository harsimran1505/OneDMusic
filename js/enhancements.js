/* ==========================================================================
   OneDMusic — Interactive Enhancements
   ========================================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initStickyHeader();
        initScrollReveal();
        initBackToTop();
        initTrackHighlight();
        initToastAndForms();
        initTicketModal();
        initDiscographyFilters();
    });

    /* ---------- 1. Sticky Glass Header ---------- */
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

    /* ---------- 2. Scroll Reveal ---------- */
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

    /* ---------- 3. Back to Top Button ---------- */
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

    /* ---------- 4. Active Track Highlight (jPlayer) ---------- */
    function initTrackHighlight() {
        if (typeof window.jQuery === 'undefined') return;
        var $ = window.jQuery;

        $('.jplayer').on($.jPlayer.event.play, function () {
            $('.single_player_container').removeClass('is-playing');
            $(this).closest('.single_player_container').addClass('is-playing');
        });

        $('.jplayer').on($.jPlayer.event.pause + ' ' + $.jPlayer.event.ended, function () {
            $(this).closest('.single_player_container').removeClass('is-playing');
        });
    }

    /* ---------- 5. Toast & Form Handlers ---------- */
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
        // Newsletter forms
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

        // Contact page form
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

    /* ---------- 6. Ticket Booking Modal ---------- */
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
                            '<option value="Take Me Home — Bengaluru (Nov 15)">Take Me Home — Bengaluru (Nov 15)</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="od-form-group">' +
                        '<label for="odTierSelect">Ticket Tier</label>' +
                        '<select id="odTierSelect">' +
                            '<option value="General Admission — $35">General Admission — $35</option>' +
                            '<option value="Golden Circle — $75">Golden Circle — $75</option>' +
                            '<option value="VIP Soundcheck — $140">VIP Soundcheck — $140</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="od-form-group">' +
                        '<label for="odTicketEmail">Email for E-Ticket</label>' +
                        '<input type="email" id="odTicketEmail" placeholder="you@example.com" required>' +
                    '</div>' +
                    '<button type="submit" class="site-btn">Confirm Reservation</button>' +
                '</form>' +
            '</div>';

        document.body.appendChild(backdrop);

        var closeBtn = backdrop.querySelector('.od-modal__close');
        var select = backdrop.querySelector('#odTourSelect');
        var form = backdrop.querySelector('#odTicketForm');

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
            showToast('Reservation confirmed for ' + select.value + '!');
            form.reset();
        });
    }

    /* ---------- 7. Discography Era Filters ---------- */
    function initDiscographyFilters() {
        var filterBtns = document.querySelectorAll('.disco-filter-btn');
        var items = document.querySelectorAll('.disco-card-col');
        if (!filterBtns.length || !items.length) return;

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                var era = btn.getAttribute('data-filter');

                items.forEach(function (col) {
                    if (era === 'all' || col.getAttribute('data-era') === era) {
                        col.style.display = '';
                    } else {
                        col.style.display = 'none';
                    }
                });
            });
        });
    }
})();
