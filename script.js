/* ---- Navbar scroll effect ---- */
window.addEventListener('scroll', () => {
    document.getElementById('mainNavbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* ---- Toast ---- */
function showToast(msg){
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
}
function openAuthModal(kind, mode = 'register'){
    const role = kind === 'provider' ? 'provider' : 'customer';
    window.location.href = `auth.html?role=${role}&mode=${mode}`;
}

function closeJoinMenu(){
    const menu = document.getElementById('joinMenu');
    const toggle = document.getElementById('joinToggle');
    const dropdown = document.getElementById('joinDropdown');
    if (!menu || !toggle || !dropdown) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    dropdown.setAttribute('aria-hidden', 'true');
}

function toggleJoinMenu(){
    const menu = document.getElementById('joinMenu');
    const toggle = document.getElementById('joinToggle');
    const dropdown = document.getElementById('joinDropdown');
    if (!menu || !toggle || !dropdown) return;
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    dropdown.setAttribute('aria-hidden', String(!open));
}

document.addEventListener('DOMContentLoaded', () => {
    const joinToggle = document.getElementById('joinToggle');
    const joinMenu = document.getElementById('joinMenu');
    const mobileToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    joinToggle?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleJoinMenu();
    });

    document.addEventListener('click', (event) => {
        if (joinMenu && !joinMenu.contains(event.target)) closeJoinMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeJoinMenu();
    });

    mobileToggle?.addEventListener('click', () => navLinks?.classList.toggle('open'));
    mobileToggle?.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            navLinks?.classList.toggle('open');
        }
    });
});
function scrollToServices(){
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

/* ---- Nav active link on scroll ---- */
const sections = ['home','why-us','how-it-works','services'];
window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
});

/* ---- Providers (mandatory: at least 6 cards + category filter) ---- */
const providers = [
    { name: 'Fatima Electric Works', cat: 'Electrician', icon: 'fa-bolt', color: '#10B981', location: 'Gulshan-e-Iqbal', experience: 6, price: 1500, rating: 4.8, available: true },
    { name: 'Karachi Plumbing Co.', cat: 'Plumber', icon: 'fa-wrench', color: '#0284C7', location: 'DHA Phase 5', experience: 8, price: 1200, rating: 4.6, available: true },
    { name: 'SparkleHome Cleaners', cat: 'Home Cleaning', icon: 'fa-broom', color: '#F59E0B', location: 'Clifton', experience: 4, price: 2000, rating: 4.9, available: true },
    { name: 'CoolBreeze AC Repair', cat: 'AC Repair', icon: 'fa-snowflake', color: '#38BDF8', location: 'North Nazimabad', experience: 5, price: 1800, rating: 4.7, available: false },
    { name: 'Master Carpentry Studio', cat: 'Carpenter', icon: 'fa-hammer', color: '#A16207', location: 'PECHS', experience: 10, price: 2500, rating: 4.9, available: true },
    { name: 'Bright Minds Tutoring', cat: 'Tutor', icon: 'fa-book', color: '#7C3AED', location: 'Bahadurabad', experience: 3, price: 1000, rating: 4.5, available: true },
    { name: 'RapidFix Electricians', cat: 'Electrician', icon: 'fa-bolt', color: '#10B981', location: 'Malir', experience: 7, price: 1600, rating: 4.4, available: true },
    { name: 'AquaFlow Plumbers', cat: 'Plumber', icon: 'fa-wrench', color: '#0284C7', location: 'Gulistan-e-Jauhar', experience: 5, price: 1100, rating: 4.6, available: true },
];

function renderProviders(filter){
    const grid = document.getElementById('providersGrid');
    const list = filter === 'all' ? providers : providers.filter(p => p.cat === filter);
    grid.innerHTML = list.map(p => `
        <div class="provider-card">
            <div class="provider-cover" style="background:linear-gradient(135deg, ${p.color}, ${p.color}99);">
                <i class="fa-solid ${p.icon}"></i>
                <span class="provider-avail" style="${p.available ? '' : 'background:rgba(148,163,184,0.85); color:#0B0F17;'}">${p.available ? 'Available' : 'Busy'}</span>
            </div>
            <div class="provider-body">
                <div class="provider-cat">${p.cat}</div>
                <h3 class="provider-name">${p.name}</h3>
                <div class="provider-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${p.location}</span>
                    <span><i class="fa-solid fa-briefcase"></i> ${p.experience} yrs exp.</span>
                </div>
                <div class="provider-foot">
                    <div class="provider-rating"><i class="fa-solid fa-star"></i> ${p.rating}</div>
                    <div class="provider-price">from Rs ${p.price.toLocaleString()}</div>
                </div>
            </div>
        </div>
    `).join('');
}

document.getElementById('filterRow').addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderProviders(chip.dataset.cat);
});

document.getElementById('heroSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyHeroSearch();
});
function applyHeroSearch(){
    const q = document.getElementById('heroSearch').value.trim().toLowerCase();
    const cat = document.getElementById('heroCategory').value;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    let list = cat === 'all' ? providers : providers.filter(p => p.cat === cat);
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    const grid = document.getElementById('providersGrid');
    grid.innerHTML = list.length ? list.map(p => `
        <div class="provider-card">
            <div class="provider-cover" style="background:linear-gradient(135deg, ${p.color}, ${p.color}99);">
                <i class="fa-solid ${p.icon}"></i>
                <span class="provider-avail" style="${p.available ? '' : 'background:rgba(148,163,184,0.85); color:#0B0F17;'}">${p.available ? 'Available' : 'Busy'}</span>
            </div>
            <div class="provider-body">
                <div class="provider-cat">${p.cat}</div>
                <h3 class="provider-name">${p.name}</h3>
                <div class="provider-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${p.location}</span>
                    <span><i class="fa-solid fa-briefcase"></i> ${p.experience} yrs exp.</span>
                </div>
                <div class="provider-foot">
                    <div class="provider-rating"><i class="fa-solid fa-star"></i> ${p.rating}</div>
                    <div class="provider-price">from Rs ${p.price.toLocaleString()}</div>
                </div>
            </div>
        </div>
    `).join('') : `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">No providers matched your search.</div>`;
    scrollToServices();
}
document.querySelector('.hero-search button').setAttribute('onclick', 'applyHeroSearch()');

renderProviders('all');
 function initAmbientOrbs() {
            gsap.to('.orb-1', {
                x: 45,
                y: 35,
                scale: 1.12,
                duration: 9,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            gsap.to('.orb-2', {
                x: -35,
                y: -45,
                scale: 1.18,
                duration: 11,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

            gsap.to('.orb-3', {
                x: 30,
                y: -30,
                scale: 1.1,
                duration: 10,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }

        // Automatic run once DOM is ready
        document.addEventListener("DOMContentLoaded", function() {
            if (typeof gsap !== 'undefined') {
                console.log("GSAP Connected Successfully! Starting Orbs...");
                initAmbientOrbs();
            } else {
                console.error("GSAP Library is missing!");
            }
        });