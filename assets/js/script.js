document.addEventListener("DOMContentLoaded", () => {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 50,
    });

    // Envelope & Main Content logic
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');
    const btnOpen = document.getElementById('btn-open');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    btnOpen.addEventListener('click', () => {
        envelope.classList.add('envelope-out');
        setTimeout(() => {
            envelope.style.display = 'none';
            mainContent.classList.remove('hidden');
            document.body.classList.remove('overflow-hidden');
            
            // Allow a small reflow before adding opacity for fade in
            setTimeout(() => {
                mainContent.classList.remove('opacity-0');
                AOS.refresh();
            }, 50);

            // Play music
            bgMusic.play().catch(e => console.log('Audio autoplay prevented by browser.'));
            isPlaying = true;
            createPetals();
        }, 1000);
    });

    // Music Toggle
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('spin-slow');
            musicToggle.innerHTML = '<i class="fa-solid fa-music-slash"></i>';
        } else {
            bgMusic.play().catch(e => console.log('Audio autoplay prevented by browser.'));
            musicToggle.classList.add('spin-slow');
            musicToggle.innerHTML = '<i class="fa-solid fa-music"></i>';
        }
        isPlaying = !isPlaying;
    });

    // Countdown Timer
    // Set target date to 27 May 2026
    const countDownDate = new Date("Aug 15, 2026 08:00:00").getTime();

    const updateCountdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            clearInterval(updateCountdown);
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }, 1000);

    // RSVP Form Logic
    const rsvpForm = document.getElementById('rsvp-form');
    const wishesContainer = document.getElementById('wishes-container');

    // Load from local storage
    loadWishes();

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const attendance = document.getElementById('attendance').value;
        const guests = document.getElementById('guests').value;
        const message = document.getElementById('message').value;

        const wish = {
            id: Date.now(),
            name,
            attendance,
            guests,
            message,
            date: new Date().toLocaleDateString('id-ID')
        };

        const wishes = JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
        wishes.unshift(wish); // add to top
        localStorage.setItem('wedding_wishes', JSON.stringify(wishes));

        renderWish(wish, true);
        rsvpForm.reset();
        showToast('Terima kasih atas ucapan Anda!');
    });

    function loadWishes() {
        const wishes = JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
        wishes.forEach(wish => renderWish(wish, false));
    }

    function renderWish(wish, isNew) {
        const isHadir = wish.attendance === 'Hadir';
        const initial = wish.name.charAt(0).toUpperCase();
        
        const wishHtml = `
            <div class="bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-200" style="${isNew ? 'animation: fade-in 0.5s ease;' : ''}">
                <div class="flex items-center gap-3 mb-2">
                    <div class="w-10 h-10 bg-black rounded-full flex items-center justify-center font-bold text-white">${initial}</div>
                    <div>
                        <h4 class="font-bold text-black text-sm">${wish.name} <span class="text-xs font-normal text-gray-500">(${wish.guests} Org)</span></h4>
                        <span class="text-[10px] ${isHadir ? 'text-green-600' : 'text-gray-500'} font-bold uppercase tracking-widest">
                            ${isHadir ? '<i class="fa-solid fa-circle-check"></i> Hadir' : '<i class="fa-solid fa-circle-xmark"></i> Tidak Hadir'}
                        </span>
                    </div>
                </div>
                <p class="text-gray-600 text-sm mt-3 bg-white p-3 rounded border border-gray-100">${wish.message}</p>
                <p class="text-[10px] text-gray-400 mt-2 text-right uppercase tracking-widest">${wish.date}</p>
            </div>
        `;
        
        if (isNew) {
            wishesContainer.insertAdjacentHTML('afterbegin', wishHtml);
        } else {
            wishesContainer.insertAdjacentHTML('beforeend', wishHtml);
        }

        // Update wish count
        const countSpan = document.getElementById('wishes-count');
        if(countSpan) {
            const wishes = JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
            countSpan.innerText = `(${wishes.length})`;
        }
    }

    // Initialize wish count
    const initWishes = JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
    const countSpanInit = document.getElementById('wishes-count');
    if(countSpanInit) {
        countSpanInit.innerText = `(${initWishes.length})`;
    }

    // Lightbox Logic
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const src = item.getAttribute('src');
            lightboxImg.setAttribute('src', src);
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
            
            // small delay for transition
            setTimeout(() => {
                lightbox.classList.remove('opacity-0');
                lightboxImg.classList.remove('scale-95');
                lightboxImg.classList.add('scale-100');
            }, 10);
        });
    });

    const closeLightbox = () => {
        lightbox.classList.add('opacity-0');
        lightboxImg.classList.remove('scale-100');
        lightboxImg.classList.add('scale-95');
        
        setTimeout(() => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        }, 300);
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Copy Text Logic
    window.copyText = function(elementId, type) {
        const text = document.getElementById(elementId).innerText;
        navigator.clipboard.writeText(text).then(() => {
            showToast(`${type} berhasil disalin!`);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    }

    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        
        toastMsg.innerText = message;
        toast.classList.remove('opacity-0', '-translate-y-20');
        toast.classList.add('opacity-100', 'translate-y-0');
        
        setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', '-translate-y-20');
        }, 3000);
    }

    // Falling Petals Logic
    function createPetals() {
        const petalsCount = 15;
        const main = document.getElementById('main-content');
        
        for (let i = 0; i < petalsCount; i++) {
            setTimeout(() => {
                const petal = document.createElement('div');
                petal.classList.add('petal');
                
                // Random position
                petal.style.left = Math.random() * 100 + 'vw';
                
                // Random size
                const size = Math.random() * 10 + 10;
                petal.style.width = size + 'px';
                petal.style.height = size + 'px';
                
                // Random color tint (white to light pink/cream)
                const colors = ['rgba(255,255,255,0.8)', 'rgba(252,248,242,0.8)', 'rgba(242,223,195,0.6)'];
                petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                // Random animation duration
                petal.style.animationDuration = Math.random() * 5 + 5 + 's';
                
                main.appendChild(petal);
                
                // Remove petal after animation completes to avoid DOM buildup, then create a new one
                setInterval(() => {
                    petal.style.left = Math.random() * 100 + 'vw';
                }, parseFloat(petal.style.animationDuration) * 1000);
            }, i * 300);
        }
    }
});
