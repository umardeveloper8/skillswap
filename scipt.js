
$(document).ready(function() {

  // ── COUNTER ANIMATION ──
  function animateCounter($el) {
    const target = +$el.data('target');
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      const display = Math.floor(current);
      $el.text(display >= 1000 ? (display/1000).toFixed(1) + 'K' : display);
    }, 25);
  }

  // ── SCROLL ANIMATION ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
        // Trigger counters
        $(entry.target).find('[data-target]').each(function() {
          animateCounter($(this));
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // trigger counters if already in view
  $('[data-target]').each(function() {
    const rect = this.getBoundingClientRect();
    if (rect.top < window.innerHeight) animateCounter($(this));
  });

  // ── MARQUEE BUILD ──
  const skills = [
    'React', 'Python', 'Figma', 'SEO', 'Spanish', 'Guitar', 'Yoga',
    'Photoshop', 'Node.js', 'French', 'Music Production', 'TypeScript',
    'Watercolor', 'SQL', 'Japanese', 'Video Editing', 'Illustrator',
    'Machine Learning', 'Content Writing', 'Piano', 'Photography',
    'Data Analysis', 'Copywriting', 'UI Design', 'Excel', 'Mandarin',
    'Vue.js', 'Podcasting', 'Branding', 'Cloud AWS', 'Meditation'
  ];

  const doubled = [...skills, ...skills];
  const track = $('#marqueeTrack');
  doubled.forEach(s => {
    track.append(`<span class="skill-tag" style="white-space:nowrap;cursor:default">${s}</span>`);
  });

  // ── NAVBAR SCROLL ──
  $(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
      $('.navbar').css('box-shadow', '0 4px 30px rgba(0,0,0,0.08)');
    } else {
      $('.navbar').css('box-shadow', 'none');
    }
  });

  // ── CTA BUTTON EFFECT ──
  window.handleCTASubmit = function() {
    const email = $('#ctaEmail').val().trim();
    if (!email || !email.includes('@')) {
      $('#ctaEmail').css({'border-bottom': '2px solid #ff6b6b', 'outline': 'none'});
      return;
    }
    $('.btn-cta-submit').text('✓ Welcome aboard!').css('background', '#A8C3AA');
    setTimeout(() => {
      $('.btn-cta-submit').text('Join for Free').css('background', 'white');
      $('#ctaEmail').val('');
    }, 3000);
  };

  // ── PROFILE CARD BUTTON HOVER FX ──
  $(document).on('click', '.match-btn', function() {
    const btn = $(this);
    const orig = btn.text();
    btn.text('✓ Request Sent!').css('background', 'var(--sage)');
    setTimeout(() => btn.text(orig).css('background', 'var(--sage-dark)'), 2500);
  });

  // ── SMOOTH NAV LINKS ──
  $('a[href^="#"]').on('click', function(e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600, 'swing');
    }
  });

});
