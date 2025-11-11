// Enhanced JavaScript with animations and interactive effects
document.addEventListener('DOMContentLoaded', () => {
  // Copy functionality with visual feedback
  const copy = (text) => {
    navigator.clipboard?.writeText(text).then(() => {
      showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
      showNotification('Copy failed. Please try again.', 'error');
    });
  };

  // Notification system
  const showNotification = (message, type = 'success') => {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  // Copy handlers are now in setupCopyButtons function below

  // Button animation
  const animateButton = (button) => {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = '';
    }, 150);
  };

  // Theme toggle with smooth transition - Initialize dark theme as default
  const toggle = document.getElementById('toggleTheme');
  const themeText = toggle.querySelector('.theme-text');
  
  // Initialize theme state (dark is default)
  const initializeTheme = () => {
    const isDark = document.body.classList.contains('dark');
    updateThemeUI(isDark);
  };
  
  // Update theme UI elements
  const updateThemeUI = (isDark) => {
    themeText.textContent = isDark ? 'Toggle Light' : 'Toggle Dark';
    
    // Update icon
    const icon = toggle.querySelector('svg');
    if (isDark) {
      // Moon icon (dark mode active)
      icon.innerHTML = `
        <path d="M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2M4.2 4.2l1.4 1.4M10.4 10.4l1.4 1.4M4.2 11.8l1.4-1.4M10.4 5.6l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.5" fill="currentColor" opacity="0.2"/>
      `;
    } else {
      // Sun icon (light mode active)
      icon.innerHTML = `
        <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.5"/>
        <path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.5 3.5l1.4 1.4M11.1 11.1l1.4 1.4M3.5 12.5l1.4-1.4M11.1 4.9l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      `;
    }
  };
  
  // Initialize theme on load
  initializeTheme();
  
  // Theme toggle handler
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    updateThemeUI(isDark);
    animateButton(toggle);
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
  
  // Load saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.remove('dark');
    updateThemeUI(false);
  } else {
    document.body.classList.add('dark');
    updateThemeUI(true);
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all cards
  document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
  });

  // Parallax effect for hero section
  let lastScroll = 0;
  const hero = document.querySelector('.hero');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 200) {
      hero.style.transform = `translateY(${currentScroll * 0.3}px)`;
      hero.style.opacity = 1 - (currentScroll / 200) * 0.3;
    }
    
    lastScroll = currentScroll;
  }, { passive: true });

  // Mouse move parallax for avatar (subtle effect)
  const avatar = document.querySelector('.avatar');
  if (avatar) {
    let isHovering = false;
    
    avatar.addEventListener('mouseenter', () => {
      isHovering = true;
    });
    
    avatar.addEventListener('mouseleave', () => {
      isHovering = false;
      avatar.style.transform = '';
    });
    
    document.addEventListener('mousemove', (e) => {
      if (!isHovering) return;
      
      const rect = avatar.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const xPos = (e.clientX - centerX) * 0.1;
      const yPos = (e.clientY - centerY) * 0.1;
      
      avatar.style.transform = `translate(${xPos}px, ${yPos}px)`;
    }, { passive: true });
  }

  // Skill items hover effect
  document.querySelectorAll('.skill-item').forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
      item.style.transition = 'all 0.3s ease';
      item.style.transform = 'translateX(8px)';
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translateX(0)';
    });
  });

  // Card hover tilt effect
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }, { passive: true });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Add notification styles dynamically
  const style = document.createElement('style');
  style.textContent = `
    .notification {
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 24px;
      border-radius: 12px;
      background: var(--card);
      color: var(--text);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      z-index: 1000;
      opacity: 0;
      transform: translateX(400px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-weight: 500;
      border: 1px solid rgba(14, 165, 163, 0.2);
    }
    
    .notification.show {
      opacity: 1;
      transform: translateX(0);
    }
    
    .notification-success {
      border-left: 4px solid #10b981;
    }
    
    .notification-error {
      border-left: 4px solid #ef4444;
    }
    
    @media (prefers-reduced-motion: reduce) {
      .notification {
        transition: none;
      }
    }
  `;
  document.head.appendChild(style);

  // Error handling for all copy functions
  const setupCopyButtons = () => {
    try {
      const copyHeadlineBtn = document.getElementById('copyHeadline');
      const copyAboutBtn = document.getElementById('copyAbout');
      const copySkillsBtn = document.getElementById('copySkills');
      
      if (!copyHeadlineBtn || !copyAboutBtn || !copySkillsBtn) {
        console.warn('Some copy buttons not found');
        return;
      }
      
      // Headline copy
      copyHeadlineBtn.addEventListener('click', () => {
        try {
          const headlineText = document.getElementById('headline')?.innerText;
          if (headlineText) {
            copy(headlineText);
            animateButton(copyHeadlineBtn);
          } else {
            showNotification('Headline not found', 'error');
          }
        } catch (error) {
          console.error('Error copying headline:', error);
          showNotification('Failed to copy headline', 'error');
        }
      });
      
      // About copy
      copyAboutBtn.addEventListener('click', () => {
        try {
          const aboutText = document.getElementById('aboutText')?.innerText;
          if (aboutText) {
            copy(aboutText);
            animateButton(copyAboutBtn);
          } else {
            showNotification('About text not found', 'error');
          }
        } catch (error) {
          console.error('Error copying about:', error);
          showNotification('Failed to copy about text', 'error');
        }
      });
      
      // Skills copy
      copySkillsBtn.addEventListener('click', () => {
        try {
          const skillItems = Array.from(document.querySelectorAll('#skills ul')).map(ul => 
            Array.from(ul.querySelectorAll('li')).map(li => 
              '- ' + li.textContent.trim()
            ).join('\n')
          ).join('\n\n');
          
          if (skillItems) {
            copy(skillItems);
            animateButton(copySkillsBtn);
          } else {
            showNotification('Skills not found', 'error');
          }
        } catch (error) {
          console.error('Error copying skills:', error);
          showNotification('Failed to copy skills', 'error');
        }
      });
    } catch (error) {
      console.error('Error setting up copy buttons:', error);
    }
  };
  
  // Setup copy buttons with error handling
  setupCopyButtons();

  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Image loading error handling
  const avatarImage = document.querySelector('.avatar-image');
  if (avatarImage) {
    avatarImage.addEventListener('error', function() {
      console.error('Failed to load avatar image');
      // Fallback to a placeholder or hide the image
      this.style.display = 'none';
      const avatar = document.querySelector('.avatar');
      if (avatar) {
        avatar.innerHTML = '<div class="avatar-glow"></div><span class="avatar-emoji">👩‍💻</span>';
      }
    });
    
    avatarImage.addEventListener('load', function() {
      console.log('Avatar image loaded successfully');
    });
  }

  // Performance optimization: Debounce scroll events
  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        // Scroll animations handled here
        ticking = false;
      });
      ticking = true;
    }
  };

  // Initialize all functions
  console.log('✨ Professional animations and interactions loaded!');
  console.log('🌙 Dark theme enabled by default');
  console.log('📋 All copy functions ready');
  console.log('🎨 All animations active');
});
