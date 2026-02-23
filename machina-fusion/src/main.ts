import './style.css'

// Type definitions
interface Particle {
  el: HTMLDivElement;
  x: number;
  y: number;
  speed: number;
  size: number;
}

class MachinaFusion {
  private currentSlide: number = 0;
  private slides: NodeListOf<HTMLElement>;
  private dots: NodeListOf<HTMLElement>;
  private particles: Particle[] = [];

  constructor() {
    this.slides = document.querySelectorAll('.slide');
    this.dots = document.querySelectorAll('.dot');
    this.init();
  }

  private init() {
    this.setupEventListeners();
    this.createParticles();
    this.setupParallax();
    this.animate();
  }

  private setupEventListeners() {
    // Dot navigation
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    // Scroll wheel navigation
    let lastScrollTime = 0;
    const scrollCooldown = 1000;

    window.addEventListener('wheel', (e) => {
      const currentTime = Date.now();
      if (currentTime - lastScrollTime < scrollCooldown) return;

      if (e.deltaY > 50) {
        this.nextSlide();
        lastScrollTime = currentTime;
      } else if (e.deltaY < -50) {
        this.prevSlide();
        lastScrollTime = currentTime;
      }
    });

    // Touch events for mobile
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => touchStartY = e.touches[0].clientY);
    window.addEventListener('touchend', (e) => {
      const touchEndY = e.changedTouches[0].clientY;
      if (touchStartY - touchEndY > 50) this.nextSlide();
      if (touchEndY - touchStartY > 50) this.prevSlide();
    });
  }

  private goToSlide(index: number) {
    if (index === this.currentSlide) return;

    this.slides[this.currentSlide].classList.remove('active');
    this.dots[this.currentSlide].classList.remove('active');

    this.currentSlide = index;

    this.slides[this.currentSlide].classList.add('active');
    this.dots[this.currentSlide].classList.add('active');

    // Update glass container based on section mode
    const glass = document.querySelector('.glass-container') as HTMLElement;
    if (index === 1) {
      // Dark Mode
      glass.style.background = 'rgba(0, 0, 0, 0.8)';
      glass.style.borderColor = 'rgba(255, 255, 255, 0.1)';
      document.body.style.backgroundColor = '#000';
    } else {
      // Light Mode
      glass.style.background = 'rgba(255, 255, 255, 0.7)';
      glass.style.borderColor = 'rgba(255, 255, 255, 0.3)';
      document.body.style.backgroundColor = '#f5f5f7';
    }
  }

  private nextSlide() {
    const next = (this.currentSlide + 1) % this.slides.length;
    this.goToSlide(next);
  }

  private prevSlide() {
    const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.goToSlide(prev);
  }

  private createParticles() {
    this.spawnParticles('particles', 30, 'var(--accent-blue)');
    this.spawnParticles('infra-particles', 50, 'rgba(255, 255, 255, 0.5)');
  }

  private spawnParticles(containerId: string, count: number, color: string) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'particle';
      el.style.backgroundColor = color;
      const size = Math.random() * 4 + 1;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;

      const particle: Particle = {
        el,
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: Math.random() * 0.05 + 0.02,
        size
      };

      container.appendChild(el);
      this.particles.push(particle);
    }
  }

  private setupParallax() {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      const humanHand = document.getElementById('humanHand');
      const robotHand = document.getElementById('robotHand');
      const blob = document.getElementById('mainBlob');

      if (humanHand) humanHand.style.transform = `translate(${x * -1.5}px, ${y * -1.5}px)`;
      if (robotHand) robotHand.style.transform = `translate(${x * 1.5}px, ${y * 1.5}px)`;
      if (blob) blob.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
  }

  private animate() {
    this.particles.forEach(p => {
      p.y -= p.speed;
      if (p.y < -10) p.y = 110;
      p.el.style.left = `${p.x}%`;
      p.el.style.top = `${p.y}%`;
    });

    requestAnimationFrame(() => this.animate());
  }
}

// Initializing the app
document.addEventListener('DOMContentLoaded', () => {
  new MachinaFusion();
});
