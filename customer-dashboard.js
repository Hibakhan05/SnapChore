(function () {
    try {
        const raw = localStorage.getItem('snapchore_user');
        if (!raw) return;
        const user = JSON.parse(raw);
        if (!user || !user.name) return;
        const initials = user.name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'U';
        const nameChip = document.getElementById('cust-name-chip');
        const avatarChip = document.getElementById('cust-avatar-chip');
        const fNameInput = document.getElementById('f-name');
        const pageSub = document.getElementById('page-sub');
        if (nameChip) nameChip.textContent = user.name;
        if (avatarChip) avatarChip.textContent = initials;
        if (fNameInput) fNameInput.value = user.name;
        if (pageSub) pageSub.textContent = `Welcome back, ${user.name.split(' ')[0]}. Here's your booking overview.`;
    } catch (err) { /* ignore malformed session data */ }
})();

document.getElementById('logout-btn')?.addEventListener('click', () => {
    try { localStorage.removeItem('snapchore_user'); } catch (err) {}
    window.location.href = 'index.html';
});

/* ===== Data ===== */
const bookings = [
    { id: 'CUS-001', provider: 'Fatima Electric Works', service: 'Electrician', location: 'Gulshan-e-Iqbal', date: '2026-08-28', time: '3:00 PM', price: 1800, status: 'completed', description: 'Switchboard repair and wiring check', initials: 'FE', review: { text: 'Very professional and on time. Highly recommended!', rating: 5 } },
    { id: 'CUS-002', provider: 'SparkleHome Cleaners', service: 'Home Cleaning', location: 'Clifton', date: '2026-09-02', time: '10:00 AM', price: 2500, status: 'pending', description: 'Deep cleaning of entire apartment' },
    { id: 'CUS-003', provider: 'Karachi Plumbing Co.', service: 'Plumber', location: 'DHA Phase 5', date: '2026-08-25', time: '2:30 PM', price: 1200, status: 'completed', description: 'Leak repair in kitchen', initials: 'KP', review: { text: 'Fixed the issue quickly. Good work!', rating: 4.5 } },
    { id: 'CUS-004', provider: 'Master Carpentry Studio', service: 'Carpenter', location: 'PECHS', date: '2026-09-05', time: '11:00 AM', price: 2500, status: 'accepted', description: 'Door installation and frame repair' },
    { id: 'CUS-005', provider: 'CoolBreeze AC Repair', service: 'AC Repair', location: 'North Nazimabad', date: '2026-09-03', time: '4:00 PM', price: 1800, status: 'inprogress', description: 'AC unit servicing and cleaning' },
    { id: 'CUS-006', provider: 'Bright Minds Tutoring', service: 'Tutor', location: 'Bahadurabad', date: '2026-08-20', time: '5:00 PM', price: 1000, status: 'completed', description: 'Math tuition session', initials: 'BM', review: { text: 'Excellent teaching methods. Very satisfied.', rating: 5 } },
    { id: 'CUS-007', provider: 'RapidFix Electricians', service: 'Electrician', location: 'Malir', date: '2026-08-15', time: '1:00 PM', price: 1600, status: 'completed', description: 'Light fixture installation', initials: 'RF', review: { text: 'Good quality work at fair price.', rating: 4 } },
    { id: 'CUS-008', provider: 'AquaFlow Plumbers', service: 'Plumber', location: 'Gulistan-e-Jauhar', date: '2026-08-10', time: '10:30 AM', price: 1100, status: 'completed', description: 'Tap replacement', initials: 'AF', review: { text: 'Efficient and courteous service.', rating: 4.5 } },
    { id: 'CUS-009', provider: 'Fatima Electric Works', service: 'Electrician', location: 'Gulshan-e-Iqbal', date: '2026-09-01', time: '2:00 PM', price: 1500, status: 'pending', description: 'General inspection and testing' },
    { id: 'CUS-010', provider: 'SparkleHome Cleaners', service: 'Home Cleaning', location: 'Clifton', date: '2026-08-22', time: '9:00 AM', price: 1800, status: 'completed', description: 'Regular home cleaning', initials: 'SH', review: { text: 'Thorough and reliable.', rating: 4.5 } },
    { id: 'CUS-011', provider: 'Master Carpentry Studio', service: 'Carpenter', location: 'PECHS', date: '2026-08-30', time: '3:00 PM', price: 2000, status: 'pending', description: 'Cabinet modification' },
];

const savedProviders = [
    { name: 'Fatima Electric Works', service: 'Electrician', location: 'Gulshan-e-Iqbal', rating: 4.8, initials: 'FE', booked: 3 },
    { name: 'Karachi Plumbing Co.', service: 'Plumber', location: 'DHA Phase 5', rating: 4.6, initials: 'KP', booked: 1 },
    { name: 'SparkleHome Cleaners', service: 'Home Cleaning', location: 'Clifton', rating: 4.9, initials: 'SH', booked: 2 },
    { name: 'Master Carpentry Studio', service: 'Carpenter', location: 'PECHS', rating: 4.9, initials: 'MC', booked: 2 },
    { name: 'Bright Minds Tutoring', service: 'Tutor', location: 'Bahadurabad', rating: 4.5, initials: 'BM', booked: 1 },
    { name: 'RapidFix Electricians', service: 'Electrician', location: 'Malir', rating: 4.4, initials: 'RF', booked: 1 },
    { name: 'AquaFlow Plumbers', service: 'Plumber', location: 'Gulistan-e-Jauhar', rating: 4.6, initials: 'AF', booked: 1 },
    { name: 'CoolBreeze AC Repair', service: 'AC Repair', location: 'North Nazimabad', rating: 4.7, initials: 'CB', booked: 0 },
    { name: 'Elite Painters', service: 'Painter', location: 'Zamzama', rating: 4.8, initials: 'EP', booked: 0 },
    { name: 'Professional Movers', service: 'Moving', location: 'Tariq Road', rating: 4.7, initials: 'PM', booked: 0 },
    { name: 'Garden Design Co', service: 'Gardening', location: 'Clifton', rating: 4.5, initials: 'GD', booked: 0 },
    { name: 'Tech Support Hub', service: 'Tech Support', location: 'Gulshan-e-Iqbal', rating: 4.9, initials: 'TS', booked: 0 },
];

const reviews = [
    { provider: 'Fatima Electric Works', service: 'Electrician', rating: 5, text: 'Very professional and on time. Highly recommended!', date: '28 Aug 2026', avatar: 'FE' },
    { provider: 'SparkleHome Cleaners', service: 'Home Cleaning', rating: 4.5, text: 'Thorough and reliable. Did excellent work!', date: '22 Aug 2026', avatar: 'SH' },
    { provider: 'Karachi Plumbing Co.', service: 'Plumber', rating: 4.5, text: 'Fixed the issue quickly. Good work!', date: '25 Aug 2026', avatar: 'KP' },
    { provider: 'Bright Minds Tutoring', service: 'Tutor', rating: 5, text: 'Excellent teaching methods. Very satisfied.', date: '20 Aug 2026', avatar: 'BM' },
    { provider: 'RapidFix Electricians', service: 'Electrician', rating: 4, text: 'Good quality work at fair price.', date: '15 Aug 2026', avatar: 'RF' },
    { provider: 'AquaFlow Plumbers', service: 'Plumber', rating: 4.5, text: 'Efficient and courteous service.', date: '10 Aug 2026', avatar: 'AF' },
];

const statusMeta = {
    'pending': { label: 'Awaiting Response', class: 'pending' },
    'accepted': { label: 'Accepted', class: 'accepted' },
    'inprogress': { label: 'In Progress', class: 'inprogress' },
    'completed': { label: 'Completed', class: 'completed' },
    'cancelled': { label: 'Cancelled', class: 'cancelled' }
};

let activeStatus = 'all';
let searchTerm = '';

/* ===== Utility Functions ===== */
function showToast(msg){
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

function formatDate(iso){
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function detailIcon(type){
    const icons = {
        'calendar': '<i class="fas fa-calendar-alt"></i>',
        'pin': '<i class="fas fa-map-pin"></i>',
        'clock': '<i class="fas fa-clock"></i>'
    };
    return icons[type] || '';
}

/* ===== Render Bookings ===== */
function renderBookings(){
    const grid = document.getElementById('bookings-grid');
    let list = activeStatus === 'all' ? bookings : bookings.filter(b => b.status === activeStatus);

    if (searchTerm){
        const q = searchTerm.toLowerCase();
        list = list.filter(b =>
            b.provider.toLowerCase().includes(q) ||
            b.service.toLowerCase().includes(q) ||
            b.location.toLowerCase().includes(q) ||
            b.id.toLowerCase().includes(q)
        );
    }

    list = [...list].sort((a,b) => new Date(b.date) - new Date(a.date));

    if (!list.length){
        grid.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
                <p>No bookings here yet.</p>
            </div>`;
        return;
    }

    grid.innerHTML = list.map(b => {
        const meta = statusMeta[b.status];
        return `
        <div class="ticket">
            <div class="ticket-main">
                <div class="ticket-top">
                    <div class="ticket-id">#${b.id}</div>
                    <div class="status-pill ${meta.class}">${meta.label}</div>
                </div>
                <div class="ticket-provider">
                    <div class="entity-avatar">${b.initials || b.provider.substring(0,2).toUpperCase()}</div>
                    <div>
                        <div class="entity-name">${b.provider}</div>
                        <div class="entity-sub">${b.service}</div>
                    </div>
                </div>
                <div class="ticket-details">
                    <div class="detail-row">${detailIcon('calendar')}<span>${formatDate(b.date)}</span><span class="muted-txt">·</span><span>${b.time}</span></div>
                    <div class="detail-row">${detailIcon('pin')}<span>${b.location}</span></div>
                </div>
                <div class="ticket-desc">${b.description}</div>
                ${b.review ? `<div class="ticket-review">"${b.review.text}" ⭐ ${b.review.rating}</div>` : ''}
            </div>
            <div class="ticket-perf">
                <div class="ticket-price">Rs ${b.price.toLocaleString()}</div>
                <div class="ticket-actions">
                    ${b.status === 'completed' && !b.review ? `<button class="btn btn-primary" onclick="showToast('Leave a review')">Review</button>` : ''}
                    ${b.status === 'pending' ? `<button class="btn btn-danger" onclick="showToast('Booking cancelled')">Cancel</button>` : ''}
                    ${b.status === 'inprogress' ? `<button class="btn btn-primary" onclick="showToast('Tracking booking...')">Track</button>` : ''}
                    ${b.status === 'accepted' || b.status === 'inprogress' ? `<button class="btn btn-ghost" onclick="showToast('Message sent')">Message</button>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
}

/* ===== Render Saved Providers ===== */
function renderSaved(){
    const grid = document.getElementById('saved-grid');
    grid.innerHTML = savedProviders.map(p => {
        const colors = ['#10B981', '#0284C7', '#F59E0B', '#7C3AED', '#EC4899'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return `
        <div class="provider-item">
            <div class="provider-header" style="background:linear-gradient(135deg, ${color}, ${color}99);">
                <i class="fas fa-${p.service === 'Electrician' ? 'bolt' : p.service === 'Plumber' ? 'wrench' : p.service === 'Home Cleaning' ? 'broom' : p.service === 'Carpenter' ? 'hammer' : 'briefcase'}"></i>
                ${p.booked > 0 ? `<div class="provider-badge">${p.booked} booked</div>` : ''}
            </div>
            <div class="provider-body">
                <div class="provider-cat">${p.service}</div>
                <div class="provider-name">${p.name}</div>
                <div class="provider-location">
                    <i class="fas fa-map-pin"></i> ${p.location}
                </div>
                <div class="provider-rating">
                    <span class="star">★</span> ${p.rating}
                </div>
                <div class="provider-actions">
                    <button class="btn btn-primary">Book Again</button>
                    <button class="btn btn-ghost">View Profile</button>
                </div>
            </div>
        </div>`;
    }).join('');
}

/* ===== Render Reviews ===== */
function renderReviews(){
    const grid = document.getElementById('reviews-grid');
    grid.innerHTML = reviews.map(r => `
        <div class="review-card">
            <div class="review-top">
                <div class="review-provider">
                    <div class="review-provider-avatar">${r.avatar}</div>
                    <div>
                        <div class="review-provider-name">${r.provider}</div>
                        <div class="review-provider-service">${r.service}</div>
                    </div>
                </div>
                <div class="review-stars">
                    ${Array(5).fill('').map((_, i) => `<span class="star" style="opacity:${i < r.rating ? 1 : 0.3};">★</span>`).join('')}
                </div>
            </div>
            <div class="review-text">"${r.text}"</div>
            <div class="review-date">${r.date}</div>
            <div class="review-helpful">
                <button><i class="fas fa-thumbs-up"></i> Helpful</button>
                <button><i class="fas fa-flag"></i> Report</button>
            </div>
        </div>
    `).join('');
}

/* ===== Tab Switching ===== */
document.getElementById('status-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeStatus = tab.dataset.status;
    renderBookings();
});

/* ===== Search ===== */
document.getElementById('search-input').addEventListener('input', (e) => {
    searchTerm = e.target.value.trim();
    renderBookings();
});

/* ===== View Switching ===== */
function switchView(view){
    document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
    document.getElementById('profile-panel').classList.toggle('show', view === 'profile');
    document.getElementById('preferences-panel').classList.toggle('show', view === 'preferences');
    document.getElementById('bookings-section').style.display = view === 'bookings' || view === 'dashboard' ? 'block' : 'none';
    document.getElementById('saved-section').style.display = view === 'saved' ? 'block' : 'none';
    document.getElementById('reviews-section').style.display = view === 'reviews' ? 'block' : 'none';
    document.querySelector('.stats-grid').style.display = (view === 'profile' || view === 'preferences') ? 'none' : 'grid';

    const titles = {
        dashboard: ['Dashboard', 'Welcome back, Amina. Here\'s your booking overview.'],
        bookings: ['My Bookings', 'Manage and track all your service bookings'],
        saved: ['Saved Providers', 'Quick access to your favorite service providers'],
        reviews: ['My Reviews', 'See all the reviews you\'ve left for providers'],
        profile: ['My Profile', 'Keep your customer details up to date'],
        preferences: ['Preferences', 'Choose how you want to be notified'],
    };
    if (view === 'preferences') loadPreferences();
    document.getElementById('page-title').textContent = titles[view][0];
    document.getElementById('page-sub').textContent = titles[view][1];
}
/* ===== Preferences (settings table) ===== */
async function loadPreferences(){
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: row } = await supabase.from('settings').select('*').eq('user_id', user.id).single();

    document.getElementById('pref-email').checked = row ? row.email_notifications : true;
    document.getElementById('pref-sms').checked = row ? row.sms_notifications : false;
    document.getElementById('pref-push').checked = row ? row.push_notifications : true;
}

document.getElementById('save-preferences-btn')?.addEventListener('click', async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from('settings').upsert({
        user_id: user.id,
        email_notifications: document.getElementById('pref-email').checked,
        sms_notifications: document.getElementById('pref-sms').checked,
        push_notifications: document.getElementById('pref-push').checked,
        updated_at: new Date().toISOString()
    });

    if (error) { showToast('Could not save preferences: ' + error.message); return; }
    showToast('Preferences saved');
});
document.querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.addEventListener('click', () => switchView(item.dataset.view));
});

/* ===== Profile Save ===== */
document.getElementById('save-profile-btn').addEventListener('click', () => {
    const name = document.getElementById('f-name').value.trim();
    if (!name){ showToast('Name is required'); return; }
    document.getElementById('cust-name-chip').textContent = name;
    showToast('Profile updated');
    switchView('dashboard');
});

document.getElementById('save-preferences-btn').addEventListener('click', () => {
    showToast('Preferences saved');
    switchView('dashboard');
});

/* ===== Init ===== */
renderBookings();
renderSaved();
renderReviews();