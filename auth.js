const urlParams = new URLSearchParams(window.location.search);
let selectedRole = urlParams.get('role') === 'provider' ? 'provider' : 'customer';

const roleCustomerBtn = document.getElementById('roleCustomerBtn');
const roleProviderBtn = document.getElementById('roleProviderBtn');
const authSubtitle = document.getElementById('authSubtitle');
const loginSubmitLabel = document.getElementById('loginSubmitLabel');
const registerSubmitLabel = document.getElementById('registerSubmitLabel');

function applyRoleUI() {
    const isCustomer = selectedRole === 'customer';

    if (roleCustomerBtn) {
        roleCustomerBtn.classList.toggle('active', isCustomer);
        roleCustomerBtn.setAttribute('aria-checked', String(isCustomer));
    }
    if (roleProviderBtn) {
        roleProviderBtn.classList.toggle('active', !isCustomer);
        roleProviderBtn.setAttribute('aria-checked', String(!isCustomer));
    }

    const roleLabel = isCustomer ? 'Customer' : 'Provider';
    if (loginSubmitLabel) loginSubmitLabel.textContent = `Sign In as ${roleLabel}`;
    if (registerSubmitLabel) registerSubmitLabel.textContent = `Create ${roleLabel} Account`;
}

function updateAuthSubtitle(tab) {
    if (!authSubtitle) return;
    const isCustomer = selectedRole === 'customer';
    const isLogin = tab === 'login';

    if (isLogin) {
        authSubtitle.textContent = isCustomer
            ? 'Sign in to book trusted local services'
            : 'Sign in to manage your service requests';
    } else {
        authSubtitle.textContent = isCustomer
            ? 'Create an account to book trusted local services'
            : 'Create an account to offer your services';
    }
}

function setRole(role) {
    selectedRole = role;
    applyRoleUI();
    const isRegisterTab = registerFormContainer && !registerFormContainer.classList.contains('d-none');
    updateAuthSubtitle(isRegisterTab ? 'register' : 'login');
}

if (roleCustomerBtn) roleCustomerBtn.addEventListener('click', () => setRole('customer'));
if (roleProviderBtn) roleProviderBtn.addEventListener('click', () => setRole('provider'));

const tabLoginBtn = document.getElementById('tabLoginBtn');
const tabRegisterBtn = document.getElementById('tabRegisterBtn');
const loginFormContainer = document.getElementById('loginFormContainer');
const registerFormContainer = document.getElementById('registerFormContainer');
const modalTitle = document.getElementById('authModalTitle');

applyRoleUI();

function switchTab(isLogin) {
    if (isLogin) {
        if (tabLoginBtn) tabLoginBtn.classList.add('active');
        if (tabRegisterBtn) tabRegisterBtn.classList.remove('active');
        if (loginFormContainer) loginFormContainer.classList.remove('d-none');
        if (registerFormContainer) registerFormContainer.classList.add('d-none');
        if (modalTitle) modalTitle.textContent = 'Welcome Back';
        updateAuthSubtitle('login');
    } else {
        if (tabRegisterBtn) tabRegisterBtn.classList.add('active');
        if (tabLoginBtn) tabLoginBtn.classList.remove('active');
        if (registerFormContainer) registerFormContainer.classList.remove('d-none');
        if (loginFormContainer) loginFormContainer.classList.add('d-none');
        if (modalTitle) modalTitle.textContent = 'Join SnapChore';
        updateAuthSubtitle('register');
    }

    if (typeof gsap !== 'undefined') {
        gsap.fromTo('.form-floating-custom',
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: "power2.out" }
        );
    }
}

if (tabLoginBtn) tabLoginBtn.addEventListener('click', () => switchTab(true));
if (tabRegisterBtn) tabRegisterBtn.addEventListener('click', () => switchTab(false));

const goToRegister = document.getElementById('switchToRegisterLink');
const goToLogin = document.getElementById('switchToLoginLink');

if (goToRegister) {
    goToRegister.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(false);
    });
}
if (goToLogin) {
    goToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(true);
    });
}

const authMode = urlParams.get('mode');
if (authMode === 'register') {
    switchTab(false);
} else if (authMode === 'login') {
    switchTab(true);
} else {
    updateAuthSubtitle('login');
}

document.querySelectorAll('.password-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = btn.parentElement.querySelector('input');
        const icon = btn.querySelector('i');

        if (input && icon) {
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fa-solid fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fa-solid fa-eye';
            }
        }
    });
});


function triggerCardEntrance() {
    const container = document.getElementById('authBoxLayer');
    if (container && typeof gsap !== 'undefined') {
        gsap.fromTo(container,
            { scale: 0.85, opacity: 0, y: 30 },
            { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.65)' }
        );
    } else if (container) {
        container.style.opacity = 1;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    triggerCardEntrance();
});


function showToast(msg) {
    const t = document.getElementById('toast');
    const m = document.getElementById('toastMsg');
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
}


const DASHBOARD_BY_ROLE = {
    customer: 'customer-dashboard.html',
    provider: 'provider-panel.html'
};

function saveSession({ name, email, role }) {
    try {
        localStorage.setItem('snapchore_user', JSON.stringify({ name, email, role }));
    } catch (err) {
        console.error("Failed to save session.", err);
    }
}

function goToDashboard(role) {
    const target = DASHBOARD_BY_ROLE[role] || DASHBOARD_BY_ROLE.customer;
    setTimeout(() => { window.location.href = target; }, 500);
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        if (!email || !password) return;

        saveSession({ name: email.split('@')[0], email, role: selectedRole });
        showToast(`Signed in as ${selectedRole === 'customer' ? 'Customer' : 'Provider'}. Redirecting…`);
        goToDashboard(selectedRole);
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regFullName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        if (!name || !email || password.length < 6) return;

        saveSession({ name, email, role: selectedRole });
        showToast(`Account created as ${selectedRole === 'customer' ? 'Customer' : 'Provider'}. Redirecting…`);
        goToDashboard(selectedRole);
    });
}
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
document.addEventListener("DOMContentLoaded", function () {
    if (typeof gsap !== 'undefined') {
        console.log("GSAP Connected Successfully! Starting Orbs...");
        initAmbientOrbs();
    } else {
        console.error("GSAP Library is missing!");
    }
});