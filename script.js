const opening = document.querySelector('.opening');
const openingTitle = document.querySelector('#opening-title');
const roleTitle = document.querySelector('#role-title');
const portfolioTitle = document.querySelector('#portfolio-title');
const particlesCanvas = document.querySelector('#particles');
const heroContent = document.querySelector('.hero-content');

setTimeout(() => {
    openingTitle.style.display = 'none';
    roleTitle.classList.add('show');
}, 2000);

setTimeout(() => {
    roleTitle.style.display = 'none';
    portfolioTitle.classList.add('show');
}, 4000);

setTimeout(() => {
    opening.classList.add('slide-up');
    particlesCanvas.classList.add('show');
}, 6000);

setTimeout(() => {
    heroContent.classList.add('show');
}, 6800);

const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');

let particles = [];

let mouse = {
    x: -999,
    y: -999
};

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createParticles() {
    particles = [];

    for (let i = 0; i < 1500; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.7 + 0.3,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(dot => {

        dot.x += dot.speedX;
        dot.y += dot.speedY;

        if (dot.x < 0) dot.x = canvas.width;
        if (dot.x > canvas.width) dot.x = 0;

        if (dot.y < 0) dot.y = canvas.height;
        if (dot.y > canvas.height) dot.y = 0;

        let dx = dot.x - mouse.x;
        let dy = dot.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 130) {
            dot.x += dx / distance * 3;
            dot.y += dy / distance * 3;
        }

        ctx.globalAlpha = dot.opacity;
        ctx.fillStyle = '#fff';
        ctx.fillRect(dot.x, dot.y, dot.size, dot.size);
    });

    requestAnimationFrame(animate);
}

canvas.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

canvas.addEventListener('mouseleave', () => {
    mouse.x = -999;
    mouse.y = -999;
});

resize();
createParticles();
animate();

window.addEventListener('resize', () => {
    resize();
    createParticles();
});


/* ---------- Skill card: mouse ke saath purple glow ---------- */
const cards = document.querySelectorAll('.skill-card');

cards.forEach(card => {

    // mouse card ke upar chale
    card.addEventListener('mousemove', e => {
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left;   // mouse ki left position (card ke andar)
        const y = e.clientY - box.top;    // mouse ki top position (card ke andar)

        card.style.background =
            `radial-gradient(300px circle at ${x}px ${y}px, rgba(108, 99, 255, 0.35), transparent 60%)`;
    });

    // mouse card se hat jaye
    card.addEventListener('mouseleave', () => {
        card.style.background = 'transparent';
    });
});

/* ---------- About paragraph: scroll par grey se white ---------- */
const aboutText = document.querySelector('#aboutLit');

// har lafz ko alag <span> mein daalo
aboutText.innerHTML = aboutText.textContent
    .trim()
    .split(' ')
    .map(word => `<span>${word}</span>`)
    .join(' ');

const aboutWords = aboutText.querySelectorAll('span');

function updateAboutText() {
    aboutWords.forEach(word => {
        const top = word.getBoundingClientRect().top;

        // lafz screen ke 75% tak pahunch jaye to white
        word.classList.toggle('on', top < window.innerHeight * 0.75);
    });
}

window.addEventListener('scroll', updateAboutText);
updateAboutText();

/* ---------- Stats: 0 se number tak count ---------- */
const statNumbers = document.querySelectorAll('.about-stats h2');

function countUp(el) {
    const text = el.textContent;          // jaise "25+"
    const end = parseInt(text);           // 25
    const suffix = text.replace(end, ''); // "+"
    let current = 0;

    el.textContent = '0' + suffix;        // 0 se shuru

    const timer = setInterval(() => {
        current++;
        el.textContent = current + suffix;

        if (current >= end) {
            clearInterval(timer);         // number pura, ruk jao
        }
    }, 2000 / end);                       // 1500 = 1.5 second
}

// jab numbers screen par aayen tab count shuru ho
const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            countUp(entry.target);
            statsObserver.unobserve(entry.target); // sirf ek baar chale
        }
    });
});

statNumbers.forEach(num => statsObserver.observe(num));


const arrows = document.querySelectorAll('.srv-arrow');

arrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
        arrow.closest('.srv-row').classList.toggle('open');
    });
});