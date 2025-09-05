// Inisialisasi AOS
AOS.init({ once: true, duration: 700, easing: 'ease-out-quart' });

// === WhatsApp Modal ===
function openWhatsApp() {
  const modal = document.getElementById('whatsappModal');
  modal.classList.remove('hidden');
  setTimeout(() => {
    modal.querySelector('.bg-white').classList.add('scale-100');
    modal.querySelector('.bg-white').classList.remove('scale-95');
  }, 10);
}

function closeModal() {
  const modal = document.getElementById('whatsappModal');
  modal.querySelector('.bg-white').classList.add('scale-95');
  modal.querySelector('.bg-white').classList.remove('scale-100');
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 300);
}

function copyPhoneNumber() {
  const phoneNumber = '+628123456789';
  navigator.clipboard.writeText(phoneNumber).then(() => {
    // Ubah text tombol sementara
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '✅ Nomor Disalin!';
    button.classList.add('bg-green-100', 'text-green-700');
    button.classList.remove('bg-gray-100', 'text-gray-700');

    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove('bg-green-100', 'text-green-700');
      button.classList.add('bg-gray-100', 'text-gray-700');
    }, 2000);
  });
}

// Close modal ketika klik luar
document.getElementById('whatsappModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Close modal dengan Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// === Slider ===
const track = document.getElementById('sliderTrack');
let index = 0;

function slide(direction) {
  const cards = track.children.length;
  const cardWidth = track.children[0].offsetWidth + 24; // termasuk gap
  const visibleCards = Math.floor(track.parentElement.offsetWidth / cardWidth);
  const maxIndex = cards - visibleCards;

  index += direction;
  if (index < 0) index = 0;
  if (index > maxIndex) index = maxIndex;

  track.style.transform = `translateX(-${index * cardWidth}px)`;
  track.classList.add('fade');
  setTimeout(() => track.classList.remove('fade'), 200);
}

// === Mobile Menu ===
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('overlay');

// Open Menu
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.remove('translate-x-full');
  overlay.classList.remove('hidden');
});

// Close Menu
closeBtn.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.add('hidden');
});

// Close menu jika overlay diklik
overlay.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.add('hidden');
});
