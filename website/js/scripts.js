/* ============================================
   Shawn Kanungo Digital — Scripts
   ============================================ */

// ==========================================
// CONFIGURATION
// ==========================================
const CONFIG = {
    // Stripe Publishable Key (TEST MODE — replace with live key for production)
    stripePublishableKey: 'pk_test_51QwEXAMPLE1234567890abcdef',

    // Product price IDs (replace with your actual Stripe Price IDs)
    prices: {
        'prod_strategy':   { name: 'Content Strategy Template Pack',     amount: 4700,  currency: 'usd' },
        'prod_calendar':   { name: 'Content Calendar System',            amount: 2700,  currency: 'usd' },
        'prod_swipe':      { name: 'Swipe File Bundle',                  amount: 3700,  currency: 'usd' },
        'bundle_starter':  { name: 'Complete Creator Starter Bundle',    amount: 6700,  currency: 'usd' },
        'coaching_audit':  { name: 'Brand Audit & Strategy Session',     amount: 19700, currency: 'usd' },
        'coaching_accel':  { name: 'Growth Accelerator (3-Session Pack)',amount: 49700, currency: 'usd' }
    },

    // Email capture endpoint (replace with your API/webhook URL)
    emailEndpoint: '/api/waitlist',

    // Toast duration in ms
    toastDuration: 4000
};

// ==========================================
// STRIPE INITIALIZATION
// ==========================================
let stripe = null;

function initStripe() {
    if (typeof Stripe !== 'undefined') {
        try {
            stripe = Stripe(CONFIG.stripePublishableKey);
        } catch (e) {
            console.warn('Stripe init failed:', e.message);
        }
    }
}

// ==========================================
// PURCHASE HANDLING
// ==========================================
function handlePurchase(productKey) {
    const product = CONFIG.prices[productKey];
    if (!product) {
        showToast('Product not found. Please try again.', 'error');
        return;
    }

    // Use Stripe Checkout if available
    if (stripe) {
        redirectToCheckout(productKey, product);
    } else {
        // Fallback: demo mode
        showToast(
            `Demo mode: "${product.name}" — $${(product.amount / 100).toFixed(0)}. ` +
            `Configure Stripe keys in CONFIG to enable live payments.`,
            'info'
        );
    }
}

/**
 * Attempt to redirect to Stripe Checkout.
 * In production you'd call your backend to create a Checkout Session,
 * then redirect with stripe.redirectToCheckout(sessionId).
 * For the static site demo, we show the price details.
 */
function redirectToCheckout(productKey, product) {
    const isTestMode = CONFIG.stripePublishableKey.startsWith('pk_test_');

    if (isTestMode) {
        showToast(
            `🔒 Test mode: "${product.name}" — $${(product.amount / 100).toFixed(0)}. ` +
            `Replace pk_test_ key with your live Stripe key and configure a Checkout Session endpoint.`,
            'info'
        );
    } else {
        // In production with a live key + backend endpoint:
        // fetch('/api/create-checkout-session', { method: 'POST', body: JSON.stringify({ priceId: product.priceId }) })
        //   .then(r => r.json())
        //   .then(data => stripe.redirectToCheckout({ sessionId: data.sessionId }));
        showToast(`🛒 Proceeding to checkout for "${product.name}"`, 'success');
    }
}

// ==========================================
// EMAIL CAPTURE — WAITLIST
// ==========================================
const waitlistForm = document.getElementById('waitlistForm');
const waitlistSuccess = document.getElementById('waitlistSuccess');

if (waitlistForm) {
    waitlistForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('waitlistName').value.trim();
        const email = document.getElementById('waitlistEmail').value.trim();

        if (!name || !email) {
            showToast('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showToast('Please enter a valid email address.', 'error');
            return;
        }

        const submitBtn = waitlistForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        try {
            const response = await fetch(CONFIG.emailEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, source: 'shawn-digital-landing' })
            });

            if (response.ok) {
                waitlistForm.style.display = 'none';
                waitlistSuccess.style.display = 'block';
                showToast("You're on the list! Check your inbox.", 'success');
                // Track conversion
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'waitlist_signup', { method: 'landing_page' });
                }
            } else {
                const data = await response.json().catch(() => ({}));
                showToast(data.message || 'Something went wrong. Try again.', 'error');
            }
        } catch (err) {
            // Offline / demo fallback
            console.log('Waitlist submit (offline):', { name, email });
            waitlistForm.style.display = 'none';
            waitlistSuccess.style.display = 'block';
            showToast("You're on the list! (Demo mode — no server connected)", 'success');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Join Free →';
        }
    });
}

// ==========================================
// MOBILE NAV TOGGLE
// ==========================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
}

// ==========================================
// FAQ TOGGLE
// ==========================================
function toggleFAQ(button) {
    button.classList.toggle('active');
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'info') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        info: '#3b82f6'
    };

    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #18181b;
        color: #f4f4f5;
        padding: 14px 24px;
        border-radius: 12px;
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        border: 1px solid #27272a;
        border-left: 4px solid ${colors[type] || colors.info};
        box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        z-index: 9999;
        max-width: 90vw;
        text-align: center;
        animation: toastIn 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(10px)';
        toast.style.transition = 'opacity 0.3s, transform 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, CONFIG.toastDuration);
}

// ==========================================
// UTILITY
// ==========================================
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==========================================
// ANIMATION — FADE IN SECTIONS ON SCROLL
// ==========================================
function observeSections() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach(section => {
        section.style.animationPlayState = 'paused';
        observer.observe(section);
    });
}

// ==========================================
// INIT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initStripe();
    observeSections();
    console.log('Shawn Kanungo Digital — Landing Page loaded');
});

// Add toast animation keyframes dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes toastIn {
        from { opacity: 0; transform: translateX(-50%) translateY(10px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
`;
document.head.appendChild(styleSheet);

// Expose handlePurchase globally for inline onclick handlers
window.handlePurchase = handlePurchase;
window.toggleFAQ = toggleFAQ;