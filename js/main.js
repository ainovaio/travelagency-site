// Loader
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1500);
});

// Chatbot Functions
function toggleChat() {
    document.getElementById('chatWindow').classList.toggle('active');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (msg) {
        const div = document.getElementById('chatMessages');
        div.innerHTML += `<div class="user-message">${msg}</div>`;
        input.value = '';
        setTimeout(() => {
            div.innerHTML += '<div class="bot-message">Thank you! Our team will assist you shortly.</div>';
            div.scrollTop = div.scrollHeight;
        }, 1000);
    }
}

document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Mobile Menu Toggle
function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}

// Marquee duplication for seamless loop
const marqueeContent = document.getElementById('marqueeContent');
if (marqueeContent) {
    const cards = marqueeContent.innerHTML;
    marqueeContent.innerHTML += cards;
}

// Trip type toggle (Bookings page)
document.querySelectorAll('input[name="trip"]').forEach(r => {
    r.addEventListener('change', (e) => {
        const returnDate = document.getElementById('returnDate');
        if (returnDate) {
            returnDate.disabled = e.target.value === 'oneway';
        }
    });
});

// Booking functions
function showPayment() {
    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('paymentForm').style.display = 'block';
}

function completeBooking() {
    alert('Booking Successful! Thank you for choosing Flyover.');
    document.getElementById('paymentForm').style.display = 'none';
    document.getElementById('bookingForm').style.display = 'block';
}

// Voucher booking
function bookVoucher() {
    alert('Voucher booking initiated!');
    window.location.href = 'bookings.html';
}

// Newsletter subscription
function subscribeNewsletter() {
    alert('Thank you for subscribing!');
}

// Contact form submission
function submitContact(e) {
    e.preventDefault();
    alert('Message sent successfully!');
    e.target.reset();
}

// Counter animation for About page
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    entry.target.textContent = target + (entry.target.nextElementSibling.textContent.includes('%') ? '%' : '+');
                    clearInterval(timer);
                } else {
                    entry.target.textContent = Math.floor(current) + (entry.target.nextElementSibling.textContent.includes('%') ? '%' : '+');
                }
            }, 20);
        }
    });
}, {threshold: 0.5});

document.querySelectorAll('.counter').forEach(c => observer.observe(c));