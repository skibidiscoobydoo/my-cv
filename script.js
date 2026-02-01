/**
 * 1. PROJECT CLASS
 */
class Project {
    constructor(title, description, tags, link, image) {
        this.title = title;
        this.description = description;
        this.tags = tags;
        this.link = link;
        this.image = image;
    }

    renderCard() {
        const tagsHtml = this.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');

        return `
            <div class="card tilt-card">
                <div class="project-img-wrapper">
                    <img src="${this.image}" alt="${this.title}" class="project-img">
                </div>
                <h3 style="font-size: 1.25rem; margin-bottom: 10px; font-weight: bold;">${this.title}</h3>
                <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 15px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">${this.description}</p>
                <div>${tagsHtml}</div>
                <a href="${this.link}" style="display: inline-block; margin-top: 15px; color: var(--primary-color); font-weight: 600;">View Details <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
    }
}

/**
 * 2. FEEDBACK CLASS
 */
class Feedback {
    constructor(name, role, comment, avatar, rating = 5) {
        this.name = name;
        this.role = role;
        this.comment = comment;
        this.avatar = avatar;
        this.rating = rating;
    }

    renderCard() {
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            starsHtml += i <= this.rating 
                ? '<i class="fas fa-star"></i>' 
                : '<i class="far fa-star" style="color: #cbd5e1;"></i>';
        }

        return `
            <div class="card" style="position: relative;">
                <i class="fas fa-quote-right" style="position: absolute; top: 20px; right: 20px; font-size: 2rem; color: #f1f5f9;"></i>
                <div class="stars">${starsHtml}</div>
                <p style="font-style: italic; color: #475569; margin-bottom: 20px; position: relative; z-index: 1;">"${this.comment}"</p>
                <div class="feedback-user">
                    <img src="${this.avatar}" alt="${this.name}" class="avatar">
                    <div>
                        <h4 style="font-weight: bold; font-size: 0.9rem;">${this.name}</h4>
                        <span style="font-size: 0.8rem; color: #64748b;">${this.role}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

/**
 * 3. PARTICLE NETWORK CLASS (Hiệu ứng nền Hạt)
 */
class ParticleNetwork {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.numberOfParticles = 100; // SỐ LƯỢNG HẠT
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.init();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.numberOfParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                dx: (Math.random() - 0.5) * 1.5, 
                dy: (Math.random() - 0.5) * 1.5,
                size: Math.random() * 3 + 1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;

            if (p.x < 0 || p.x > this.canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.dy *= -1;

            this.ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        this.connectParticles();
        requestAnimationFrame(() => this.animate());
    }

    connectParticles() {
        for (let a = 0; a < this.particles.length; a++) {
            for (let b = a; b < this.particles.length; b++) {
                let dx = this.particles[a].x - this.particles[b].x;
                let dy = this.particles[a].y - this.particles[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    this.ctx.strokeStyle = `rgba(37, 99, 235, ${0.15 - distance/800})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[a].x, this.particles[a].y);
                    this.ctx.lineTo(this.particles[b].x, this.particles[b].y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

/**
 * 4. MAIN APP CLASS
 */
class PortfolioApp {
    constructor() {
        this.skills = [
            { name: "HTML5/CSS3", percent: 100 },
            { name: "JavaScript (ES6+)", percent: 100 },
            
        ];

        this.projects = [
            new Project(
                "Pet shop", 
                "Modern e-commerce platform with a mobile-optimized interface.", 
                ["HTML", "CSS", "JS"], 
                "project-ecommerce.html", // ĐÃ CẬP NHẬT LINK Ở ĐÂY
                "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ),
            new Project(
                "Quiz app", 
                "It helps you calculate.", 
                ["HTML", "CSS", "JS"], 
                "project-ecommerce copy.html", 
                "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ),
            
        ];

        this.feedbacks = [
            new Feedback("Michael B.", "CEO TechCorp", "Very professional work, clean code, and delivered on time.", "https://randomuser.me/api/portraits/men/32.jpg", 5),
            new Feedback("Sarah C.", "Founder StartUp", "Beautiful and intuitive web interface. Very satisfied.", "https://randomuser.me/api/portraits/women/44.jpg", 4),
            new Feedback("David D.", "Project Manager", "Excellent problem-solving skills.", "https://randomuser.me/api/portraits/men/86.jpg", 5)
        ];

        this.roles = ["Web Developer", "UI Designer", "Freelancer"];
        this.currentRoleIndex = 0;
    }

    init() {
        this.renderSkills();
        this.renderProjects();
        this.renderFeedbacks();
        this.startTypingEffect();
        this.setupEventListeners();
        this.updateStats();
        this.setup3DEffects();
        this.setupScrollReveal();
        this.setupCustomCursor();
        new ParticleNetwork(); 
    }

    renderSkills() {
        const container = document.getElementById('skills-container');
        if(!container) return;
        let htmlContent = '<h3 style="font-size: 1.5rem; margin-bottom: 20px;">Technical Skills</h3>';
        this.skills.forEach(skill => {
            htmlContent += `
                <div class="skill-item">
                    <div class="skill-info">
                        <span>${skill.name}</span>
                        <span style="color: var(--primary-color);">${skill.percent}%</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${skill.percent}%"></div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = htmlContent;
    }

    renderProjects() {
        const grid = document.getElementById('projects-grid');
        if(grid) grid.innerHTML = this.projects.map(p => p.renderCard()).join('');
    }

    renderFeedbacks() {
        const grid = document.getElementById('feedback-grid');
        if(grid) grid.innerHTML = this.feedbacks.map(f => f.renderCard()).join('');
    }

    updateStats() {
        const display = document.getElementById('project-count-display');
        if (display) display.innerText = this.projects.length;
    }

    startTypingEffect() {
        const element = document.getElementById('typing-text');
        if (!element) return;
        
        let charIndex = 0;
        let isDeleting = false;
        
        const type = () => {
            const currentRole = this.roles[this.currentRoleIndex];
            if (isDeleting) {
                element.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 50 : 100;
            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
                typeSpeed = 500;
            }
            setTimeout(type, typeSpeed);
        }
        type();
    }

    setupEventListeners() {
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('active'); 
            });
        }

        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit();
            });
        }
    }

    handleFormSubmit() {
        const btn = document.querySelector('#contact-form button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7'; 
        
        setTimeout(() => {
            alert('Thank you! Your message has been sent successfully.');
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.opacity = '1';
            document.getElementById('contact-form').reset();
        }, 1500);
    }

    setup3DEffects() {
        const cards = document.querySelectorAll('.tilt-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const dx = x - centerX;
                const dy = y - centerY;
                
                const rotateX = ((-dy / centerY) * 10).toFixed(2); 
                const rotateY = ((dx / centerX) * 10).toFixed(2);
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.transition = 'transform 0.1s ease';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                card.style.transition = 'transform 0.5s ease';
            });
        });
    }

    setupScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            const elementVisible = 100;

            reveals.forEach((reveal) => {
                const elementTop = reveal.getBoundingClientRect().top;
                if (elementTop < windowHeight - elementVisible) {
                    reveal.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();
    }

    setupCustomCursor() {
        const dot = document.querySelector('.cursor-dot');
        if (!dot) return;

        window.addEventListener('mousemove', (e) => {
            dot.style.left = `${e.clientX}px`;
            dot.style.top = `${e.clientY}px`;
        });

        const interactiveElements = document.querySelectorAll('a, button, .card, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                dot.style.transform = 'translate(-50%, -50%) scale(1.5) rotate(15deg)';
                dot.style.transition = 'transform 0.2s';
            });
            el.addEventListener('mouseleave', () => {
                dot.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
                dot.style.transition = 'none';
            });
        });

        window.addEventListener('mousedown', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(0.8)';
        });
        window.addEventListener('mouseup', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const myPortfolio = new PortfolioApp();
    myPortfolio.init();
})