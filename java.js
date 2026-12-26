const gridContainer = document.getElementById('skill');
const slideInterval = 3000;

function rotateCards () {
    const firstCard = document.querySelector('.card');

    gridContainer.appendChild(firstCard);
}

setInterval(rotateCards,slideInterval);

 

const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('nav');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu automatically when any link is clicked
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

/* ===== Code-drawn background (replaces the video) ===== */
(function () {
    const canvas = document.getElementById('matrix');
    const ctx = canvas.getContext('2d');
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const size = 14;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let drops = [], w = 0, h = 0, last = 0;

    const pick = () => chars[Math.floor(Math.random() * chars.length)];

    function makeDrop(x) {
        return {
            x: x,
            y: Math.random() * h,
            speed: 3 + Math.random() * 8,
            length: 8 + Math.floor(Math.random() * 18),
            text: Array.from({ length: 26 }, pick)
        };
    }

    function resize() {
        w = canvas.width = canvas.clientWidth;
        h = canvas.height = canvas.clientHeight;
        drops = [];
        for (let x = 0; x < w; x += size) drops.push(makeDrop(x));
        draw();
    }

    function draw() {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#00264d');
        bg.addColorStop(1, '#000208');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.font = 'bold ' + size + 'px monospace';

        drops.forEach(d => {
            for (let i = 0; i < d.length; i++) {
                ctx.fillStyle = i === 0
                    ? '#bff4ff'
                    : 'rgba(0, 170, 255, ' + (1 - i / d.length) * 0.8 + ')';
                ctx.fillText(d.text[i], d.x, d.y - i * size);
            }
        });
    }

    function animate(time) {
        requestAnimationFrame(animate);
        if (time - last < 40) return;
        last = time;
        drops.forEach(d => {
            d.y += d.speed;
            if (Math.random() < 0.08) d.text[Math.floor(Math.random() * d.length)] = pick();
            if (d.y - d.length * size > h) {
                d.y = 0;
                d.speed = 3 + Math.random() * 8;
            }
        });
        draw();
    }

    new ResizeObserver(resize).observe(canvas);
    if (!still) requestAnimationFrame(animate);
})();

/* ===== Sections fade in while scrolling ===== */
if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('show');
                watcher.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.bio, .bio-im, .skills, .project').forEach(el => {
        el.classList.add('reveal');
        watcher.observe(el);
    });
}
