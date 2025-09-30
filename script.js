// スクロールアニメーション
const initScrollAnimations = () => {
  const sections = document.querySelectorAll("section[data-animate]");
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
};

// SVG装飾要素を生成
const createFloatingShapes = () => {
  const container = document.createElement("div");
  container.className = "floating-shapes";
  
  const shapes = [
    {
      svg: `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="50" fill="url(#gradient1)" opacity="0.6"/>
        <defs>
          <linearGradient id="gradient1" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stop-color="#ff6b9d"/>
            <stop offset="100%" stop-color="#ba68c8"/>
          </linearGradient>
        </defs>
      </svg>`,
      className: "shape-1",
    },
    {
      svg: `<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="url(#gradient2)" opacity="0.5"/>
        <defs>
          <linearGradient id="gradient2" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#4fc3f7"/>
            <stop offset="100%" stop-color="#66bb6a"/>
          </linearGradient>
        </defs>
      </svg>`,
      className: "shape-2",
    },
    {
      svg: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="15" width="50" height="50" rx="10" fill="url(#gradient3)" opacity="0.4"/>
        <defs>
          <linearGradient id="gradient3" x1="0" y1="0" x2="80" y2="80">
            <stop offset="0%" stop-color="#ffd54f"/>
            <stop offset="100%" stop-color="#ffab40"/>
          </linearGradient>
        </defs>
      </svg>`,
      className: "shape-3",
    },
    {
      svg: `<svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="45,10 70,35 70,60 45,85 20,60 20,35" fill="url(#gradient4)" opacity="0.5"/>
        <defs>
          <linearGradient id="gradient4" x1="0" y1="0" x2="90" y2="90">
            <stop offset="0%" stop-color="#ff6b9d"/>
            <stop offset="100%" stop-color="#4fc3f7"/>
          </linearGradient>
        </defs>
      </svg>`,
      className: "shape-4",
    },
  ];

  shapes.forEach(({ svg, className }) => {
    const shapeDiv = document.createElement("div");
    shapeDiv.className = `shape ${className}`;
    shapeDiv.innerHTML = svg;
    container.appendChild(shapeDiv);
  });

  document.body.insertBefore(container, document.body.firstChild);
};

// ヒーローセクションのSVG装飾
const createHeroDecoration = () => {
  const heroSection = document.querySelector(".hero");
  if (!heroSection) return;

  const decorationDiv = document.createElement("div");
  decorationDiv.className = "hero-decoration";
  decorationDiv.innerHTML = `
    <svg width="1200" height="400" viewBox="0 0 1200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 200 Q 300 50, 600 200 T 1200 200" stroke="url(#heroGradient1)" stroke-width="3" fill="none" opacity="0.3"/>
      <path d="M0 220 Q 300 70, 600 220 T 1200 220" stroke="url(#heroGradient2)" stroke-width="2" fill="none" opacity="0.2"/>
      <circle cx="200" cy="100" r="40" fill="url(#heroGradient3)" opacity="0.15"/>
      <circle cx="500" cy="150" r="30" fill="url(#heroGradient4)" opacity="0.15"/>
      <circle cx="800" cy="120" r="50" fill="url(#heroGradient5)" opacity="0.15"/>
      <circle cx="1000" cy="180" r="35" fill="url(#heroGradient6)" opacity="0.15"/>
      
      <defs>
        <linearGradient id="heroGradient1" x1="0" y1="0" x2="1200" y2="0">
          <stop offset="0%" stop-color="#ff6b9d"/>
          <stop offset="50%" stop-color="#4fc3f7"/>
          <stop offset="100%" stop-color="#ba68c8"/>
        </linearGradient>
        <linearGradient id="heroGradient2" x1="0" y1="0" x2="1200" y2="0">
          <stop offset="0%" stop-color="#ffd54f"/>
          <stop offset="50%" stop-color="#ff6b9d"/>
          <stop offset="100%" stop-color="#4fc3f7"/>
        </linearGradient>
        <radialGradient id="heroGradient3">
          <stop offset="0%" stop-color="#ff6b9d"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <radialGradient id="heroGradient4">
          <stop offset="0%" stop-color="#4fc3f7"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <radialGradient id="heroGradient5">
          <stop offset="0%" stop-color="#ba68c8"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <radialGradient id="heroGradient6">
          <stop offset="0%" stop-color="#ffd54f"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
      </defs>
    </svg>
  `;

  heroSection.insertBefore(decorationDiv, heroSection.firstChild);
};

// CTAボタンにSVGアイコンを追加
const enhanceCTAButton = () => {
  const ctaButton = document.querySelector(".hero-cta");
  if (!ctaButton) return;

  const arrowSVG = `
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  ctaButton.insertAdjacentHTML("beforeend", arrowSVG);
};

// スムーズスクロール
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
};

// パララックス効果
const initParallax = () => {
  const shapes = document.querySelectorAll(".shape");
  
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      shape.style.transform = `translate(${index % 2 === 0 ? yPos * 0.3 : -yPos * 0.3}px, ${yPos}px)`;
    });
  });
};

// セクションアイコンを追加
const addSectionIcons = () => {
  const sectionIcons = {
    "Outline": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#iconGradient1)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2 17L12 22L22 17" stroke="url(#iconGradient1)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2 12L12 17L22 12" stroke="url(#iconGradient1)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="iconGradient1" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stop-color="#ff6b9d"/><stop offset="100%" stop-color="#ba68c8"/></linearGradient>
      </defs>
    </svg>`,
    "Safety": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="url(#iconGradient2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9 12l2 2 4-4" stroke="url(#iconGradient2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="iconGradient2" x1="4" y1="2" x2="20" y2="22"><stop offset="0%" stop-color="#4fc3f7"/><stop offset="100%" stop-color="#66bb6a"/></linearGradient>
      </defs>
    </svg>`,
    "Price": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="url(#iconGradient3)" stroke-width="2"/>
      <path d="M12 6v12M15 9H10.5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 1 0 5H9" stroke="url(#iconGradient3)" stroke-width="2" stroke-linecap="round"/>
      <defs>
        <linearGradient id="iconGradient3" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stop-color="#ffd54f"/><stop offset="100%" stop-color="#ffab40"/></linearGradient>
      </defs>
    </svg>`,
    "Start Guide": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="url(#iconGradient4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="22 4 12 14.01 9 11.01" stroke="url(#iconGradient4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="iconGradient4" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stop-color="#ff6b9d"/><stop offset="100%" stop-color="#4fc3f7"/></linearGradient>
      </defs>
    </svg>`,
    "Flow": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="url(#iconGradient5)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="iconGradient5" x1="3" y1="4" x2="21" y2="22"><stop offset="0%" stop-color="#ff6b9d"/><stop offset="100%" stop-color="#ba68c8"/></linearGradient>
      </defs>
    </svg>`,
    "Privacy": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="url(#iconGradient6)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="12" cy="16" r="1" fill="url(#iconGradient6)"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="url(#iconGradient6)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="iconGradient6" x1="3" y1="2" x2="21" y2="22"><stop offset="0%" stop-color="#ba68c8"/><stop offset="100%" stop-color="#4fc3f7"/></linearGradient>
      </defs>
    </svg>`,
    "Support": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="url(#iconGradient7)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 9h8M8 13h6" stroke="url(#iconGradient7)" stroke-width="2" stroke-linecap="round"/>
      <defs>
        <linearGradient id="iconGradient7" x1="3" y1="3" x2="21" y2="21"><stop offset="0%" stop-color="#66bb6a"/><stop offset="100%" stop-color="#4fc3f7"/></linearGradient>
      </defs>
    </svg>`,
    "FAQ": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="url(#iconGradient8)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="url(#iconGradient8)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="12" cy="17" r="0.5" fill="url(#iconGradient8)" stroke="url(#iconGradient8)" stroke-width="2"/>
      <defs>
        <linearGradient id="iconGradient8" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stop-color="#ffd54f"/><stop offset="100%" stop-color="#ffab40"/></linearGradient>
      </defs>
    </svg>`,
    "Tips": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="url(#iconGradient9)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="12" cy="12" r="3" stroke="url(#iconGradient9)" stroke-width="2"/>
      <defs>
        <linearGradient id="iconGradient9" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stop-color="#ff6b9d"/><stop offset="100%" stop-color="#ffd54f"/></linearGradient>
      </defs>
    </svg>`,
    "Sources": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="url(#iconGradient10)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="url(#iconGradient10)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 7h8M8 11h8M8 15h5" stroke="url(#iconGradient10)" stroke-width="2" stroke-linecap="round"/>
      <defs>
        <linearGradient id="iconGradient10" x1="4" y1="2" x2="20" y2="22"><stop offset="0%" stop-color="#4fc3f7"/><stop offset="100%" stop-color="#ba68c8"/></linearGradient>
      </defs>
    </svg>`,
  };

  document.querySelectorAll(".subtle-label").forEach((label) => {
    const text = label.textContent.trim();
    if (sectionIcons[text]) {
      // 既存の絵文字を削除
      label.innerHTML = "";
      
      // アイコンを追加
      const iconDiv = document.createElement("div");
      iconDiv.innerHTML = sectionIcons[text];
      label.appendChild(iconDiv.querySelector("svg"));
      
      // テキストを追加
      const textSpan = document.createElement("span");
      textSpan.textContent = text;
      label.appendChild(textSpan);
    }
  });
};

// セクション間に装飾要素を追加
const addSectionDividers = () => {
  const sections = document.querySelectorAll("section:not(.hero)");
  sections.forEach((section, index) => {
    if (index % 2 === 0) {
      const divider = document.createElement("div");
      divider.className = "section-divider";
      divider.innerHTML = `
        <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 20 Q 25 5, 50 20 T 100 20" stroke="url(#dividerGradient)" stroke-width="2" fill="none"/>
          <circle cx="50" cy="20" r="4" fill="url(#dividerGradient)"/>
          <defs>
            <linearGradient id="dividerGradient" x1="0" y1="20" x2="100" y2="20">
              <stop offset="0%" stop-color="#ff6b9d" stop-opacity="0.3"/>
              <stop offset="50%" stop-color="#4fc3f7" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#ff6b9d" stop-opacity="0.3"/>
            </linearGradient>
          </defs>
        </svg>
      `;
      section.parentNode.insertBefore(divider, section);
    }
  });
};

// 初期化
document.addEventListener("DOMContentLoaded", () => {
  createFloatingShapes();
  createHeroDecoration();
  enhanceCTAButton();
  addSectionIcons();
  addSectionDividers();
  initScrollAnimations();
  initSmoothScroll();
  initParallax();
  
  console.log("✨ ペアーズLPが読み込まれました！");
});
