// ── PRELOADER ──
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.add('hide');
    }, 2200);
});

// ── NAVBAR ──
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const btt = document.getElementById('btt');

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
    if (btt) btt.classList.toggle('show', scrollY > 400);
});

// Mobile Menu
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
    menuToggle.onclick = () => mobileMenu.classList.add('open');
}

if (closeMenu && mobileMenu) {
    closeMenu.onclick = () => mobileMenu.classList.remove('open');
}

function closeMM() {
    if (mobileMenu) mobileMenu.classList.remove('open');
}

// ── REVEAL ANIMATIONS ──
if ('IntersectionObserver' in window) {
    const rio = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                rio.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.reveal').forEach(el => rio.observe(el));
}

// ── COUNTERS ──
if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                const el = entry.target;
                const target = +el.dataset.t;

                let current = 0;
                const step = Math.ceil(target / 55);

                const timer = setInterval(() => {
                    current += step;

                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }

                    el.textContent =
                        target === 49 ?
                        current / 10 + '★' :
                        current + (target === 850 || target === 200 ? '+' : '');

                }, 22);

                cio.unobserve(el);
            }
        });
    }, {
        threshold: 0.4
    });

    document.querySelectorAll('.stat-num[data-t]').forEach(el => cio.observe(el));
}

// ── PORTFOLIO FILTER ──
document.querySelectorAll('.filter-btn').forEach(btn => {

    btn.addEventListener('click', function() {

        document.querySelectorAll('.filter-btn')
            .forEach(b => b.classList.remove('active'));

        this.classList.add('active');

        const filter = this.dataset.f;

        document.querySelectorAll('.portfolio-item').forEach(item => {

            item.style.display =
                (filter === 'all' || item.dataset.c === filter) ?
                '' :
                'none';

        });
    });

});

// ── TESTIMONIAL SLIDER ──
const testTrack = document.getElementById('testTrack');
const nextT = document.getElementById('nextT');
const prevT = document.getElementById('prevT');

if (nextT && testTrack) {
    nextT.onclick = () =>
        testTrack.scrollBy({
            left: 360,
            behavior: 'smooth'
        });
}

if (prevT && testTrack) {
    prevT.onclick = () =>
        testTrack.scrollBy({
            left: -360,
            behavior: 'smooth'
        });
}

// ── LIGHTBOX ──
function openLB(title, sub, desc) {

    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbSub').textContent = sub;
    document.getElementById('lbDesc').textContent = desc;

    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLB(e) {

    const lightbox = document.getElementById('lightbox');

    if (!e || e.target === lightbox) {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }
}

// ── TOAST ──
function toast(msg) {

    const toastEl = document.getElementById('toast');

    if (!toastEl) return;

    toastEl.textContent = msg;
    toastEl.classList.add('show');

    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

// ── EMAILJS CONFIG ──
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

// ── INIT EMAILJS ──
(function() {

    if (typeof emailjs !== 'undefined') {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY
        });
    }

})();

// ── CONTACT FORM ──
function submitForm() {

    const fn = document.getElementById('fn').value.trim();
    const ln = document.getElementById('ln').value.trim();
    const ph = document.getElementById('ph').value.trim();
    const em = document.getElementById('em').value.trim();
    const et = document.getElementById('et').value;
    const ed = document.getElementById('ed').value;
    const gc = document.getElementById('gc').value;
    const msg = document.getElementById('msg').value.trim();

    if (!fn) {
        toast('Please enter your first name.');
        return;
    }

    if (!ph) {
        toast('Please enter your phone number.');
        return;
    }

    if (!et) {
        toast('Please select an event type.');
        return;
    }

    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        showSetupGuide();
        return;
    }

    const btn = document.querySelector('.form-submit');

    btn.disabled = true;
    btn.textContent = 'Sending...';
    btn.style.opacity = '.7';

    const params = {
        from_name: fn + (ln ? ' ' + ln : ''),
        phone: ph || 'Not provided',
        email: em || 'Not provided',
        event_type: et,
        event_date: ed || 'Not specified',
        guest_count: gc || 'Not specified',
        message: msg || 'No additional message.',
        to_name: 'AVK Events Team',
        reply_to: em || ph
    };

    emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            params
        )

        .then(() => {

            document.getElementById('contactFormEl').style.display = 'none';
            document.getElementById('form-success').style.display = 'block';

            toast('✓ Enquiry sent to avkevents@gmail.com!');

        })

        .catch(err => {

            console.error('EmailJS error:', err);

            btn.disabled = false;
            btn.textContent = 'Send Enquiry →';
            btn.style.opacity = '1';

            toast('Failed to send. Please call us directly: +91 81252 95885');

        });
}

// ── EMAILJS GUIDE ──
function showSetupGuide() {

    const guide = document.getElementById('emailjs-guide');

    if (!guide) return;

    guide.style.display = 'block';

    guide.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// ── EMAILJS SAFETY INIT ──
if (
    typeof emailjs !== 'undefined' &&
    EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'
) {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}