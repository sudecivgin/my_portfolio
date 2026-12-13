// soft light that follows the mouse
const spotlight = document.querySelector('.spotlight');
window.addEventListener('pointermove', (e) => {
    spotlight.style.setProperty('--x', e.clientX + 'px');
    spotlight.style.setProperty('--y', e.clientY + 'px');
});

// highlight the section you are reading in the left menu
const links = document.querySelectorAll('.nav a');
const sections = [...links].map((a) => document.querySelector(a.getAttribute('href')));

function updateActive() {
    let current = sections[0];
    for (const s of sections) {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1];
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}

window.addEventListener('scroll', updateActive, { passive: true });
updateActive();
