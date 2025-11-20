// Mobile Menu Toggle
document.getElementById('mobileMenu').addEventListener('click', function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu after click
            if (window.innerWidth <= 992) {
                document.getElementById('navLinks').style.display = 'none';
            }
        }
    });
});

// Game Selection
document.querySelectorAll('.btn-game').forEach(button => {
    button.addEventListener('click', function() {
        const gameCard = this.closest('.game-card');
        const gameName = gameCard.querySelector('h3').textContent;
        
        // Simulate order process
        const playerId = prompt(`Masukkan Player ID untuk ${gameName}:`);
        if (playerId) {
            const amount = prompt('Masukkan jumlah top-up:');
            if (amount) {
                alert(`Pesanan ${gameName} untuk Player ID: ${playerId} sebesar ${amount} berhasil! Silakan lanjutkan pembayaran.`);
                // In real implementation, redirect to payment page
            }
        }
    });
});

// Animasi Scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.game-card, .feature-card, .testimonial-card');
    elements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if(position < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.game-card, .feature-card, .testimonial-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation
    setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
    }, 100);
});

// WhatsApp Integration
function contactWhatsApp() {
    const phone = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis
    const message = 'Halo ArcylTopup, saya ingin bertanya tentang top-up game.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// Add WhatsApp button to contact section
document.addEventListener('DOMContentLoaded', function() {
    const contactSection = document.querySelector('.contact-content');
    if (contactSection) {
        const whatsappBtn = document.createElement('div');
        whatsappBtn.className = 'contact-item';
        whatsappBtn.innerHTML = `
            <i class="fab fa-whatsapp"></i>
            <div>
                <h4>WhatsApp</h4>
                <p><a href="javascript:void(0)" onclick="contactWhatsApp()" style="color: var(--accent-neon); text-decoration: none;">Chat Sekarang</a></p>
            </div>
        `;
        contactSection.querySelector('.contact-info').appendChild(whatsappBtn);
    }
});

// Simple Order Tracking
function trackOrder() {
    const orderId = prompt('Masukkan Order ID Anda:');
    if (orderId) {
        // Simulate API call
        const statuses = ['Pending', 'Processing', 'Completed', 'Failed'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        alert(`Status Order ${orderId}: ${randomStatus}`);
    }
}

// Add order tracking to footer
document.addEventListener('DOMContentLoaded', function() {
    const footerLinks = document.querySelector('.footer-links');
    if (footerLinks) {
        const trackItem = document.createElement('li');
        trackItem.innerHTML = '<a href="javascript:void(0)" onclick="trackOrder()">Lacak Pesanan</a>';
        footerLinks.appendChild(trackItem);
    }
});