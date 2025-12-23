
    (function () {
        "use strict";

        /* ---------- helpers ---------- */
        const $ = (sel, root = document) => root.querySelector(sel);
        const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

        const clamp = (n, a, b) => Math.min(Math.max(n, a), b);

        function debounce(fn, wait = 250) {
            let t;
            return (...args) => {
                clearTimeout(t);
                t = setTimeout(() => fn(...args), wait);
            };
        }

        function formatMoney(n, digits = 2) {
            const num = Number(n);
            if (!Number.isFinite(num)) return "0.00";
            return num.toLocaleString(undefined, {
                minimumFractionDigits: digits,
                maximumFractionDigits: digits,
            });
        }

        function safeText(el, text) {
            if (!el) return;
            el.textContent = text;
        }

        function on(el, event, handler, opts) {
            if (!el) return;
            el.addEventListener(event, handler, opts);
        }

        function createToast(text, ms = 2200) {

            let toast = document.createElement("div");
            toast.textContent = text;
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            Object.assign(toast.style, {
                position: "fixed",
                left: "50%",
                bottom: "28px",
                transform: "translateX(-50%)",
                padding: "12px 16px",
                borderRadius: "12px",
                background: "rgba(0,0,0,.82)",
                color: "#fff",
                fontSize: "14px",
                zIndex: 99999,
                boxShadow: "0 12px 30px rgba(0,0,0,.25)",
                maxWidth: "88vw",
                textAlign: "center",
            });
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.style.transition = "opacity .25s ease, transform .25s ease";
                toast.style.opacity = "0";
                toast.style.transform = "translateX(-50%) translateY(10px)";
                setTimeout(() => toast.remove(), 260);
            }, ms);
        }

        const header = $(".header-container");

        // video
        const videoModal = $("#videoModal");
        const videoFrame = $("#videoFrame");
        const videoCloseBtn = $(".video-modal__close", videoModal || document);
        const videoOverlay = $(".video-modal__overlay", videoModal || document);
        const heroBtn = $(".hero-block__button"); // "See how we works"

        // map
        const mapFrame = $("#mapFrame");
        const countryTabsWrap = $(".country-tabs");

        // testimonials
        const tText1 = $("#testimonial-text-1");
        const tText2 = $("#testimonial-text-2");
        const tName = $("#testimonial-name");
        const tRole = $("#testimonial-role");
        const tPrev = $("#testimonial-prev");
        const tNext = $("#testimonial-next");
        const testimonialSection = $(".testimonial");

        // subscribe
        const subscribeForm = $(".subscribe__form");
        const subscribeInput = $(".subscribe__input");

        // currency
        const sendAmountInput = $("#sendAmount");
        const receiveAmountEl = $("#receiveAmount");
        const currencyBlock = $(".quo-currency__card");
        const currencySelects = $$(".quo-currency__select", currencyBlock || document);

        function setupHeaderScroll() {
            if (!header) return;
            const onScroll = () => {
                if (window.scrollY > 10) header.classList.add("is-scrolled");
                else header.classList.remove("is-scrolled");
            };
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }

        function setupSmoothAnchors() {
            const links = $$('a[href^="#"]');
            links.forEach((a) => {
                on(a, "click", (e) => {
                    const id = a.getAttribute("href");
                    if (!id || id === "#") return;
                    const target = $(id);
                    if (!target) return;
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                });
            });
        }


        function openVideoModal(url) {
            if (!videoModal || !videoFrame) return;
            videoModal.classList.add("is-open");
            videoModal.style.display = "block";
            // autoplay
            videoFrame.src = url.includes("?")
                ? url + "&autoplay=1"
                : url + "?autoplay=1";
            document.body.style.overflow = "hidden";
        }

        function closeVideoModal() {
            if (!videoModal || !videoFrame) return;
            videoModal.classList.remove("is-open");
            videoModal.style.display = "none";
            // stop video
            videoFrame.src = "";
            document.body.style.overflow = "";
        }

        function setupVideoModal() {
            if (!videoModal || !heroBtn) return;

            // если у тебя другой ролик — просто поменяй ID
            const YT = "https://www.youtube.com/embed/dQw4w9WgXcQ";

            on(heroBtn, "click", (e) => {
                e.preventDefault();
                openVideoModal(YT);
            });

            on(videoCloseBtn, "click", closeVideoModal);
            on(videoOverlay, "click", closeVideoModal);

            on(document, "keydown", (e) => {
                if (e.key === "Escape" && videoModal.classList.contains("is-open")) {
                    closeVideoModal();
                }
            });
        }

        function setActiveTab(btn) {
            const tabs = $$(".country-tab", countryTabsWrap || document);
            tabs.forEach((t) => t.classList.remove("active"));
            btn.classList.add("active");
        }

        function setMapLocation(place) {
            if (!mapFrame) return;
            const q = encodeURIComponent(place);
            // простой embed по q
            mapFrame.src = `https://www.google.com/maps?q=${q}&z=12&output=embed`;
        }

        function setupMapTabs() {
            if (!countryTabsWrap || !mapFrame) return;
            const tabs = $$(".country-tab", countryTabsWrap);

            tabs.forEach((btn) => {
                on(btn, "click", () => {
                    const place = btn.dataset.map || btn.textContent.trim();
                    setActiveTab(btn);
                    setMapLocation(place);
                });
            });
        }

        const testimonials = [
            {
                text1:
                    "Quo made my transfers ridiculously fast — it feels like sending a message.",
                text2:
                    "The tracking is super clear and I always know where my money is.",
                name: "Antor Paul",
                role: "Product Designer",
            },
            {
                text1:
                    "I stopped overpaying fees. The exchange feels simple and transparent.",
                text2: "Now I send money abroad without стресс.",
                name: "Amanda Kim",
                role: "Freelancer",
            },
            {
                text1:
                    "The interface is clean and easy. I set it up in minutes for my family.",
                text2:
                    "Love the real-time rate updates — it’s реально удобно.",
                name: "James Carter",
                role: "Entrepreneur",
            },
            {
                text1:
                    "Weekly reports are a nice touch. I finally control my spending.",
                text2:
                    "And yes — it works great on mobile too.",
                name: "Sofia Ivanova",
                role: "Marketing Specialist",
            },
        ];

        let tIndex = 0;
        let tTimer = null;

        function renderTestimonial(i) {
            const item = testimonials[i];
            if (!item) return;
            safeText(tText1, item.text1);
            safeText(tText2, item.text2);
            safeText(tName, item.name);
            safeText(tRole, item.role);
        }

        function nextTestimonial() {
            tIndex = (tIndex + 1) % testimonials.length;
            renderTestimonial(tIndex);
        }

        function prevTestimonial() {
            tIndex = (tIndex - 1 + testimonials.length) % testimonials.length;
            renderTestimonial(tIndex);
        }

        function startTestimonialAuto() {
            stopTestimonialAuto();
            tTimer = setInterval(nextTestimonial, 7000);
        }

        function stopTestimonialAuto() {
            if (tTimer) clearInterval(tTimer);
            tTimer = null;
        }

        function setupTestimonials() {
            if (!testimonialSection || !tText1 || !tPrev || !tNext) return;

            renderTestimonial(tIndex);
            startTestimonialAuto();

            on(tNext, "click", () => {
                nextTestimonial();
                startTestimonialAuto();
            });

            on(tPrev, "click", () => {
                prevTestimonial();
                startTestimonialAuto();
            });

            // клавиши
            on(document, "keydown", (e) => {
                const inView = testimonialSection.getBoundingClientRect().top < window.innerHeight &&
                    testimonialSection.getBoundingClientRect().bottom > 0;
                if (!inView) return;
                if (e.key === "ArrowRight") {
                    nextTestimonial();
                    startTestimonialAuto();
                }
                if (e.key === "ArrowLeft") {
                    prevTestimonial();
                    startTestimonialAuto();
                }
            });

            on(testimonialSection, "mouseenter", stopTestimonialAuto);
            on(testimonialSection, "mouseleave", startTestimonialAuto);

            // mobile
            let startX = 0;
            let dx = 0;
            on(testimonialSection, "touchstart", (e) => {
                startX = e.touches[0].clientX;
                dx = 0;
                stopTestimonialAuto();
            }, { passive: true });

            on(testimonialSection, "touchmove", (e) => {
                dx = e.touches[0].clientX - startX;
            }, { passive: true });

            on(testimonialSection, "touchend", () => {
                if (Math.abs(dx) > 40) {
                    if (dx < 0) nextTestimonial();
                    else prevTestimonial();
                }
                startTestimonialAuto();
            });
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(email).trim());
        }

        function setupSubscribe() {
            if (!subscribeForm || !subscribeInput) return;

            // restore last email
            const saved = localStorage.getItem("quo_email");
            if (saved) subscribeInput.value = saved;

            let lastSubmitAt = 0;

            on(subscribeForm, "submit", (e) => {
                e.preventDefault();

                const email = subscribeInput.value.trim();
                if (!isValidEmail(email)) {
                    createToast("Введите корректный email 🙂");
                    subscribeInput.focus();
                    return;
                }

                const now = Date.now();
                if (now - lastSubmitAt < 1500) {
                    createToast("Слишком быстро 🙂 Попробуй ещё раз.");
                    return;
                }
                lastSubmitAt = now;

                // имитация отправки
                localStorage.setItem("quo_email", email);

                subscribeInput.setAttribute("disabled", "disabled");
                const btn = $(".subscribe__btn", subscribeForm);
                const prevText = btn ? btn.textContent : "";
                if (btn) btn.textContent = "Sending...";

                setTimeout(() => {
                    if (btn) btn.textContent = "Sent ✓";
                    createToast("Спасибо! Письмо принято ✅");

                    setTimeout(() => {
                        subscribeInput.removeAttribute("disabled");
                        if (btn) btn.textContent = prevText || "Send Us";
                    }, 1200);
                }, 900);
            });

            on(subscribeInput, "input", debounce(() => {
                const email = subscribeInput.value.trim();
                if (!email) return;
                if (!isValidEmail(email)) {
                    subscribeInput.setAttribute("aria-invalid", "true");
                } else {
                    subscribeInput.removeAttribute("aria-invalid");
                }
            }, 200));
        }

        const currencies = [
            { code: "USD", name: "US Dollar", flag: "./img/usa.png" },
            { code: "GBP", name: "British Pound", flag: "./img/kingdo.png" },
            { code: "EUR", name: "Euro", flag: "./img/germony.png" },
            { code: "RUB", name: "Russian Ruble", flag: "./img/rus.png" },
            { code: "KGS", name: "Kyrgyz Som", flag: "./img/kgz.png" },
            { code: "KZT", name: "Kazakh Tenge", flag: "./img/kz.png" },
            { code: "JPY", name: "Japanese Yen", flag: "./img/jpy.png" },
            { code: "CNY", name: "Chinese Yuan", flag: "./img/cn.png" },
            { code: "TRY", name: "Turkish Lira", flag: "./img/tr.png" },
            { code: "CAD", name: "Canadian Dollar", flag: "./img/ca.png" },
        ];

        // базовые курсы от USD (пример, без API)
        // можно улучшить: "живые" имитации ниже.
        let baseRates = {
            USD: 1,
            GBP: 0.7485,
            EUR: 0.91,
            RUB: 92.5,
            KGS: 89.3,
            KZT: 465,
            JPY: 145,
            CNY: 7.2,
            TRY: 30.5,
            CAD: 1.36,
        };

        const state = {
            from: "USD",
            to: "GBP",
            amount: 100,
        };

        function getRate(from, to) {
            const f = baseRates[from];
            const t = baseRates[to];
            if (!f || !t) return 0;
            // from->USD->to
            return (1 / f) * t;
        }

        function calcReceive(amount, from, to) {
            const rate = getRate(from, to);
            return amount * rate;
        }

        function updateCurrencyUI() {
            if (!sendAmountInput || !receiveAmountEl || !currencyBlock) return;

            const amount = Number(sendAmountInput.value);
            state.amount = Number.isFinite(amount) ? amount : 0;

            const result = calcReceive(state.amount, state.from, state.to);
            safeText(receiveAmountEl, formatMoney(result, 2));
        }

        function buildDropdown(selectEl, which) {
            // which: "from" | "to"
            // selectEl структура: <div class="quo-currency__select"><img ...><span class=code>USD</span><span class=arrow>▾</span></div>
            const codeEl = $(".quo-currency__code", selectEl);
            const imgEl = $("img", selectEl);

            // контейнер меню
            const menu = document.createElement("div");
            menu.className = "quo-dd";
            Object.assign(menu.style, {
                position: "absolute",
                top: "calc(100% + 8px)",
                right: "0",
                width: "220px",
                background: "#fff",
                borderRadius: "14px",
                boxShadow: "0 18px 40px rgba(0,0,0,.12)",
                overflow: "hidden",
                zIndex: 9999,
                display: "none",
            });

            // элементы
            currencies.forEach((c) => {
                const item = document.createElement("button");
                item.type = "button";
                item.className = "quo-dd__item";
                item.setAttribute("data-code", c.code);
                Object.assign(item.style, {
                    width: "100%",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    padding: "10px 12px",
                    border: "0",
                    background: "transparent",
                    cursor: "pointer",
                    fontSize: "14px",
                    textAlign: "left",
                });

                const f = document.createElement("img");
                f.src = c.flag;
                f.alt = c.code;
                Object.assign(f.style, { width: "22px", height: "22px", borderRadius: "50%" });

                const txt = document.createElement("div");
                txt.innerHTML = `<strong style="font-weight:600">${c.code}</strong><div style="opacity:.7;font-size:12px">${c.name}</div>`;

                item.appendChild(f);
                item.appendChild(txt);

                item.addEventListener("click", () => {
                    const chosen = c.code;

                    if (which === "from") state.from = chosen;
                    if (which === "to") state.to = chosen;

                    if (codeEl) codeEl.textContent = chosen;
                    if (imgEl) imgEl.src = c.flag;

                    menu.style.display = "none";
                    selectEl.setAttribute("aria-expanded", "false");

                    // если выбрали одинаковые валюты — автоматически поменяем местами
                    if (state.from === state.to) {
                        const alt = currencies.find((x) => x.code !== chosen)?.code || "USD";
                        if (which === "from") state.to = alt;
                        else state.from = alt;

                        // обновить второй селект в интерфейсе
                        const selects = $$(".quo-currency__select", currencyBlock);
                        const other = which === "from" ? selects[1] : selects[0];
                        if (other) {
                            const otherCodeEl = $(".quo-currency__code", other);
                            const otherImg = $("img", other);
                            const altObj = currencies.find((x) => x.code === alt);
                            if (otherCodeEl) otherCodeEl.textContent = alt;
                            if (otherImg && altObj) otherImg.src = altObj.flag;
                        }
                    }

                    updateCurrencyUI();
                });

                menu.appendChild(item);
            });

            // позиционирование
            selectEl.style.position = "relative";
            selectEl.appendChild(menu);

            // toggle
            selectEl.setAttribute("role", "button");
            selectEl.setAttribute("tabindex", "0");
            selectEl.setAttribute("aria-expanded", "false");

            const toggle = () => {
                const open = menu.style.display === "block";
                // закрыть все другие
                $$(".quo-dd", currencyBlock).forEach((m) => (m.style.display = "none"));
                menu.style.display = open ? "none" : "block";
                selectEl.setAttribute("aria-expanded", String(!open));
            };

            selectEl.addEventListener("click", (e) => {
                e.stopPropagation();
                toggle();
            });

            selectEl.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle();
                }
            });

            // закрытие по клику вне
            document.addEventListener("click", () => {
                menu.style.display = "none";
                selectEl.setAttribute("aria-expanded", "false");
            });
        }

        function setupCurrency() {
            if (!currencyBlock || !sendAmountInput || !receiveAmountEl) return;

            // init values from DOM
            const fromCode = $(".quo-currency__input .quo-currency__select .quo-currency__code", currencyBlock);
            const allInputs = $$(".quo-currency__input", currencyBlock);

            // первый селект = from, второй = to
            const selects = $$(".quo-currency__select", currencyBlock);
            if (selects[0]) buildDropdown(selects[0], "from");
            if (selects[1]) buildDropdown(selects[1], "to");

            // amount input
            sendAmountInput.addEventListener("input", debounce(updateCurrencyUI, 80));
            sendAmountInput.addEventListener("blur", () => {
                // нормализуем значение
                const v = Number(sendAmountInput.value);
                sendAmountInput.value = String(clamp(Number.isFinite(v) ? v : 0, 0, 1000000));
                updateCurrencyUI();
            });

            // кнопки tabs "Send Money / Track Money" — просто переключение состояния
            const tabs = $$(".quo-currency__tab", currencyBlock);
            tabs.forEach((tab) => {
                on(tab, "click", () => {
                    tabs.forEach((t) => t.classList.remove("quo-currency__tab--active"));
                    tab.classList.add("quo-currency__tab--active");
                    // небольшая логика
                    if (tab.textContent.toLowerCase().includes("track")) {
                        createToast("Track mode (demo) 📍");
                    } else {
                        createToast("Send mode (demo) 💸");
                    }
                });
            });

            // initial calc
            updateCurrencyUI();

            // имитация “живого курса” — раз в 8 секунд слегка шевелим курсы
            setInterval(() => {
                // tiny random drift for non-USD
                Object.keys(baseRates).forEach((k) => {
                    if (k === "USD") return;
                    const drift = (Math.random() - 0.5) * 0.006; // ±0.3%
                    baseRates[k] = baseRates[k] * (1 + drift);
                });
                updateCurrencyUI();
            }, 8000);
        }

        /* ---------- 8) Nav active highlight (просто классом) ---------- */
        function setupNavActive() {
            const sections = [
                { id: ".hero-block", label: "Hero" },
                { id: ".quo-currency", label: "Currency" },
                { id: ".quo-how", label: "How" },
                { id: ".wf-features", label: "Features" },
                { id: ".mc-cards", label: "Cards" },
                { id: ".dr-reports", label: "Reports" },
                { id: ".map-section", label: "Map" },
                { id: ".testimonial", label: "Testimonials" },
                { id: ".subscribe", label: "Subscribe" },
            ];

            const navLinks = $$(".main-nav .nav-item");
            if (!navLinks.length) return;

            const calcActive = () => {
                let best = null;
                let bestDist = Infinity;
                sections.forEach((s) => {
                    const el = $(s.id);
                    if (!el) return;
                    const r = el.getBoundingClientRect();
                    const dist = Math.abs(r.top - 120);
                    if (r.bottom > 150 && r.top < window.innerHeight - 150 && dist < bestDist) {
                        bestDist = dist;
                        best = s;
                    }
                });

                navLinks.forEach((a) => a.classList.remove("is-active"));
                if (best) {
                    // для демо: подсветим ближайший пункт просто по индексу
                    // (так как у ссылок нет href на секции)
                    const idx = clamp(sections.indexOf(best), 0, navLinks.length - 1);
                    navLinks[idx]?.classList.add("is-active");
                }
            };

            calcActive();
            window.addEventListener("scroll", debounce(calcActive, 80), { passive: true });
        }

        /* ---------- init ---------- */
        document.addEventListener("DOMContentLoaded", () => {
            setupHeaderScroll();
            setupSmoothAnchors();
            setupVideoModal();
            setupMapTabs();
            setupTestimonials();
            setupSubscribe();
            setupCurrency();
            setupNavActive();
        });
    })();










