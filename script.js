// Drawer Logic
const menuBtn = document.getElementById('menu-btn');
const closeDrawer = document.getElementById('close-drawer');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
        drawer.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
    });
}

if(closeDrawer) {
    closeDrawer.addEventListener('click', () => {
        drawer.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    });
}

// Slider Logic (Only for Home Page)
const slider = document.getElementById('slider');
if(slider) {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let slideIndex = 0;
    const totalSlides = 2;

    function updateSlider() {
        slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % totalSlides;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    setInterval(() => {
        slideIndex = (slideIndex + 1) % totalSlides;
        updateSlider();
    }, 5000);
}