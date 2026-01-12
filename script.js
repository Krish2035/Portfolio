// SMOOTH SCROLL
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// MOBILE MENU TOGGLE (OPTIONAL)
const nav = document.querySelector('nav');
const menuButton = document.createElement('button');
menuButton.textContent = 'Menu';
menuButton.style.display = 'none';
nav.prepend(menuButton);

menuButton.addEventListener('click', () => {
    const ul = nav.querySelector('ul');
    if (ul.style.display === 'flex' || ul.style.display === '') {
        ul.style.display = 'block';
        ul.style.flexDirection = 'column';
    } else {
        ul.style.display = 'flex';
        ul.style.flexDirection = 'row';
    }
});

// Show button only on small screens
function checkWidth() {
    if (window.innerWidth <= 768) {
        menuButton.style.display = 'block';
        nav.querySelector('ul').style.display = 'none';
    } else {
        menuButton.style.display = 'none';
        nav.querySelector('ul').style.display = 'flex';
        nav.querySelector('ul').style.flexDirection = 'row';
    }
}

window.addEventListener('resize', checkWidth);
window.addEventListener('load', checkWidth);
