(function () {
    try {
        const raw = localStorage.getItem('snapchore_user');
        if (!raw) return;
        const user = JSON.parse(raw);
        if (!user || !user.name) return;
        const initials = user.name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'U';
        const nameChip = document.getElementById('prov-name-chip');
        const avatarChip = document.getElementById('prov-initials');
        const fNameInput = document.getElementById('f-name');
        if (nameChip) nameChip.textContent = user.name;
        if (avatarChip) avatarChip.textContent = initials;
        if (fNameInput) fNameInput.value = user.name;
    } catch (err) { /* ignore malformed session data */ }
})();

document.getElementById('logout-btn')?.addEventListener('click', () => {
    try { localStorage.removeItem('snapchore_user'); } catch (err) {}
    window.location.href = 'index.html';
});
const STORAGE_KEY = 'snapchore_provider_bookings_v1';

        const seedBookings = [
            { id: genId(), customer: 'Ahmed Raza', initials: 'AR', service: 'Wiring Inspection', date: '2026-09-02', time: '10:30 AM', location: 'DHA Phase 5, Karachi', description: 'Flickering lights in two rooms, need a full inspection before it gets worse.', price: 2000, status: 'pending', review: null },
            { id: genId(), customer: 'Sara Khan', initials: 'SK', service: 'Switchboard Repair', date: '2026-08-30', time: '3:00 PM', location: 'Clifton Block 4, Karachi', description: 'Switchboard sparking near the kitchen, needs urgent attention.', price: 1800, status: 'pending', review: null },
            { id: genId(), customer: 'Bilal Ahmed', initials: 'BA', service: 'Fan Installation', date: '2026-08-29', time: '5:00 PM', location: 'Gulistan-e-Jauhar, Karachi', description: 'Install 3 ceiling fans, wiring already in place.', price: 2500, status: 'accepted', review: null },
            { id: genId(), customer: 'Hina Malik', initials: 'HM', service: 'Full House Rewiring', date: '2026-08-28', time: '11:00 AM', location: 'North Nazimabad, Karachi', description: 'Old wiring throughout a 3-bed house, needs replacement.', price: 12000, status: 'inprogress', review: null },
            { id: genId(), customer: 'Usman Tariq', initials: 'UT', service: 'Socket Replacement', date: '2026-08-24', time: '9:00 AM', location: 'PECHS, Karachi', description: '4 wall sockets replaced, all working fine now.', price: 1200, status: 'completed', review: { stars: 5, text: 'Very professional, on time and neat work.' } },
            { id: genId(), customer: 'Zainab Iqbal', initials: 'ZI', service: 'Generator Wiring', date: '2026-08-20', time: '1:00 PM', location: 'Bahadurabad, Karachi', description: 'Connected backup generator to main panel with auto-changeover.', price: 5000, status: 'completed', review: { stars: 4, text: 'Good job, took a bit longer than expected.' } },
            { id: genId(), customer: 'Kamran Shah', initials: 'KS', service: 'AC Point Wiring', date: '2026-08-18', time: '4:00 PM', location: 'Malir, Karachi', description: 'New AC point wired for split unit.', price: 1600, status: 'rejected', review: null },
        ];

        function genId(){
            return 'SC-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Date.now().toString().slice(-4);
        }

        function loadBookings(){
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) return JSON.parse(raw);
            } catch(e) { /* fall through to seed */ }
            saveBookings(seedBookings);
            return seedBookings;
        }

        function saveBookings(data){
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }

        let bookings = loadBookings();
        let activeStatus = 'all';
        let searchTerm = '';

        const statusMeta = {
            pending:    { label: 'Pending',     class: 'pending' },
            accepted:   { label: 'Accepted',    class: 'accepted' },
            inprogress: { label: 'In Progress', class: 'inprogress' },
            completed:  { label: 'Completed',   class: 'completed' },
            rejected:   { label: 'Rejected',    class: 'rejected' },
        };

        function showToast(msg){
            const t = document.getElementById('toast');
            document.getElementById('toast-msg').textContent = msg;
            t.classList.add('show');
            clearTimeout(showToast._timer);
            showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
        }

        function updateStats(){
            const pending = bookings.filter(b => b.status === 'pending').length;
            const active = bookings.filter(b => b.status === 'accepted' || b.status === 'inprogress').length;
            const completed = bookings.filter(b => b.status === 'completed').length;
            const reviewed = bookings.filter(b => b.review);
            const avgRating = reviewed.length ? (reviewed.reduce((s,b) => s + b.review.stars, 0) / reviewed.length).toFixed(1) : '—';

            document.getElementById('stat-pending').textContent = pending;
            document.getElementById('stat-active').textContent = active;
            document.getElementById('stat-completed').textContent = completed;
            document.getElementById('stat-rating').textContent = avgRating === '—' ? '—' : avgRating + ' ★';
            document.getElementById('pending-badge').textContent = pending;

            document.getElementById('count-all').textContent = bookings.length;
            document.getElementById('count-pending').textContent = bookings.filter(b => b.status==='pending').length;
            document.getElementById('count-accepted').textContent = bookings.filter(b => b.status==='accepted').length;
            document.getElementById('count-inprogress').textContent = bookings.filter(b => b.status==='inprogress').length;
            document.getElementById('count-completed').textContent = bookings.filter(b => b.status==='completed').length;
        }

        function renderStars(n){
            let out = '';
            for (let i=1;i<=5;i++) out += i <= n ? '★' : '☆';
            return out;
        }

        function actionsForBooking(b){
            switch(b.status){
                case 'pending':
                    return `
                        <button class="btn btn-ok btn-sm" onclick="acceptBooking('${b.id}')">Accept</button>
                        <button class="btn btn-danger btn-sm" onclick="rejectBooking('${b.id}')">Reject</button>`;
                case 'accepted':
                    return `<button class="btn btn-primary btn-sm" onclick="startBooking('${b.id}')">Start Job</button>`;
                case 'inprogress':
                    return `<button class="btn btn-ok btn-sm" onclick="completeBooking('${b.id}')">Mark Completed</button>`;
                case 'completed':
                    return b.review
                        ? `<span class="review-stars" title="Customer review">${renderStars(b.review.stars)}</span>`
                        : `<span style="font-size:11px; color:var(--text-muted);">Awaiting customer review</span>`;
                case 'rejected':
                    return `<span style="font-size:11px; color:var(--text-muted);">No further action</span>`;
                default:
                    return '';
            }
        }

        function formatDate(iso){
            const d = new Date(iso);
            return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        }

        function renderBookings(){
            const grid = document.getElementById('bookings-grid');
            let list = activeStatus === 'all' ? bookings : bookings.filter(b => b.status === activeStatus);

            if (searchTerm){
                const q = searchTerm.toLowerCase();
                list = list.filter(b =>
                    b.customer.toLowerCase().includes(q) ||
                    b.service.toLowerCase().includes(q) ||
                    b.location.toLowerCase().includes(q) ||
                    b.id.toLowerCase().includes(q)
                );
            }

            list = [...list].sort((a,b) => new Date(b.date) - new Date(a.date));

            if (!list.length){
                grid.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-clipboard-list"></i>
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
                            <div class="entity-avatar">${b.initials}</div>
                            <div>
                                <div class="entity-name">${b.customer}</div>
                                <div class="entity-sub">${b.service}</div>
                            </div>
                        </div>
                        <div class="ticket-details">
                            <div class="detail-row"><i class="fa-solid fa-calendar"></i><span>${formatDate(b.date)}</span><span class="muted-txt">·</span><span>${b.time}</span></div>
                            <div class="detail-row"><i class="fa-solid fa-location-dot"></i><span>${b.location}</span></div>
                        </div>
                        <div class="ticket-desc">${b.description}</div>
                        ${b.review ? `<div class="ticket-desc" style="border-top:none; padding-top:6px;"><em>"${b.review.text}"</em></div>` : ''}
                    </div>
                    <div class="ticket-perf">
                        <div class="ticket-price">Rs ${b.price.toLocaleString()}</div>
                        <div class="ticket-actions">${actionsForBooking(b)}</div>
                    </div>
                </div>`;
            }).join('');
        }

        function persistAndRender(){
            saveBookings(bookings);
            updateStats();
            renderBookings();
        }

        function acceptBooking(id){
            const b = bookings.find(x => x.id === id);
            if (!b || b.status !== 'pending') return;
            b.status = 'accepted';
            persistAndRender();
            showToast(`Booking #${id} accepted`);
        }
        function rejectBooking(id){
            const b = bookings.find(x => x.id === id);
            if (!b || b.status !== 'pending') return;
            b.status = 'rejected';
            persistAndRender();
            showToast(`Booking #${id} rejected`);
        }
        function startBooking(id){
            const b = bookings.find(x => x.id === id);
            if (!b || b.status !== 'accepted') return;
            b.status = 'inprogress';
            persistAndRender();
            showToast(`Booking #${id} marked In Progress`);
        }
        function completeBooking(id){
            const b = bookings.find(x => x.id === id);
            if (!b || b.status !== 'inprogress') return;
            b.status = 'completed';
            persistAndRender();
            showToast(`Booking #${id} marked Completed`);
        }

        document.getElementById('status-tabs').addEventListener('click', (e) => {
            const tab = e.target.closest('.tab');
            if (!tab) return;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeStatus = tab.dataset.status;
            renderBookings();
        });

        document.getElementById('search-input').addEventListener('input', (e) => {
            searchTerm = e.target.value.trim();
            renderBookings();
        });

        document.getElementById('reset-data-btn').addEventListener('click', () => {
            bookings = JSON.parse(JSON.stringify(seedBookings)).map(b => ({...b, id: genId()}));
            persistAndRender();
            showToast('Demo data reset');
        });

        document.getElementById('avail-switch')?.addEventListener('click', function(){
            this.classList.toggle('off');
            const sub = document.getElementById('avail-sub');
            if (sub) sub.textContent = this.classList.contains('off') ? "You're hidden from new customers" : "You're visible to new customers";
        });

        function switchView(view){
            const supported = ['dashboard','bookings','profile'];
            if (!supported.includes(view)){
                showToast('This section is coming soon');
                return;
            }
            document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
            document.getElementById('profile-panel').classList.toggle('show', view === 'profile');
            document.getElementById('bookings-section').style.display = view === 'profile' ? 'none' : 'block';
            document.querySelector('.stats-grid').style.display = view === 'profile' ? 'none' : 'grid';
            const titles = {
                dashboard: ['Provider Dashboard', 'Manage your incoming service requests.'],
                bookings: ['My Bookings', 'Track every request from request to completion.'],
                profile: ['My Profile', 'Keep your provider details up to date.'],
            };
            document.getElementById('page-title').textContent = titles[view][0];
            document.getElementById('page-sub').textContent = titles[view][1];
            if (window.innerWidth <= 780) document.getElementById('sidebar').classList.remove('open');
        }
        document.querySelectorAll('.nav-item[data-view]').forEach(item => {
            item.addEventListener('click', () => switchView(item.dataset.view));
        });

        document.getElementById('save-profile-btn').addEventListener('click', () => {
            const name = document.getElementById('f-name').value.trim();
            if (!name){ showToast('Business name is required'); return; }
            document.getElementById('prov-name-chip').textContent = name;
            document.getElementById('prov-initials').textContent = name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
            showToast('Profile updated');
            switchView('dashboard');
        });

        updateStats();
        renderBookings();
document.getElementById('menu-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
});
