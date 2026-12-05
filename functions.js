
window.addEventListener('scroll', () => {
     updHeader(window.scrollY);
});

function updHeader(scroll){
    const header = document.querySelector('.header');

        if (scroll > 30) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.6)';
        header.style.opacity = 0.9;
    } else {
        header.style.boxShadow = 'none';
    }
    
}