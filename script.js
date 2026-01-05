function nextScreen(num) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(`screen-${num}`).classList.add('active');

  // Show cake from screen 3 onwards
  const cake = document.getElementById('cake-container');
  if (cake) {
    if (num === 3) {
      cake.style.display = 'block';
      cake.classList.remove('fully-baked');
      // Reset animation by re-inserting HTML
      cake.innerHTML = cake.innerHTML;
      
      setTimeout(() => {
        cake.classList.add('fully-baked');
      }, 4600);
    } else if (num > 3) {
      cake.style.display = 'block';
      cake.classList.add('fully-baked');
    } else {
      cake.style.display = 'none';
    }
  }

  // Show music from screen 3 onwards
  const musicContainer = document.getElementById('music-container');
  if (musicContainer) {
    musicContainer.style.display = (num >= 3) ? 'block' : 'none';
  }
}

function celebrateAndNext() {
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#FFADAD', '#FDFFB6', '#A0C4FF', '#FFB7B2']
  });
  setTimeout(() => {
    nextScreen(4);
  }, 2000);
}

// Generate Stars
document.addEventListener("DOMContentLoaded", () => {
  const starsContainer = document.getElementById("stars-container");
  const starCount = 60; // Adjust frequency here

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Random Position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 2 + 1; // 1px to 3px
    const duration = Math.random() * 3 + 3; // 3s to 6s
    const delay = Math.random() * 5;

    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDuration = `${duration}s`;
    star.style.animationDelay = `${delay}s`;

    starsContainer.appendChild(star);
  }

  // Password Enter Key Listener
  const passwordInput = document.getElementById('passwordInput');
  if (passwordInput) {
    passwordInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        checkPassword();
      }
    });
  }
});

// Flashcard Interaction
let cardsMoved = 0;

document.querySelectorAll('.distraction').forEach((card) => {
  card.addEventListener('click', function() {
    // Direction based on order: Top-Right, Top-Left, Bottom-Left, Bottom-Right
    let x, y;
    switch(cardsMoved) {
      case 0: x = 200; y = -200; break; // Top Right
      case 1: x = -200; y = -200; break; // Top Left
      case 2: x = -200; y = 200; break; // Bottom Left
      case 3: x = 200; y = 200; break; // Bottom Right
      default: x = 200; y = -200;
    }
    const rot = Math.random() * 30 - 15;
    
    this.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
    this.style.pointerEvents = 'none';
    
    cardsMoved++;
    if (cardsMoved === 4) {
      document.querySelector('.final-card').classList.add('active-surprise');
    }
  });
});

// Special Moments Interaction
let photosMoved = 0;

document.querySelectorAll('.photo-card').forEach((card) => {
  card.addEventListener('click', function() {
    let x = 0, y = 0;
    // Directions: Top, Top-Right, Right, Bottom-Right, Bottom, Bottom-Left, Left, Top-Left
    switch(photosMoved) {
      case 0: y = -400; break; // Top
      case 1: x = 400; y = -400; break; // Top Right
      case 2: x = 400; break; // Right
      case 3: x = 400; y = 400; break; // Bottom Right
      case 4: y = 400; break; // Bottom
      case 5: x = -400; y = 400; break; // Bottom Left
      case 6: x = -400; break; // Left
      case 7: x = -400; y = -400; break; // Top Left
    }
    
    this.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 20 - 10}deg)`;
    this.style.opacity = '0';
    
    photosMoved++;
    if (photosMoved === 8) {
      setTimeout(() => {
        nextScreen(7);
      }, 600);
    }
  });
});

function openLetter() {
  document.getElementById('letterBook').classList.add('open');
}

function closeLetter() {
  document.getElementById('letterBook').classList.remove('open');
}

function openEnvelope() {
  const envelope = document.querySelector('.envelope');
  envelope.classList.add('open');
  
  setTimeout(() => {
    nextScreen(6);
  }, 800); // Wait for flap to open
}

function toggleMoonMessage() {
  const msg = document.getElementById('moonMessage');
  msg.classList.toggle('show');
}

function toggleCakeMessage() {
  const cake = document.getElementById('cake-container');
  if (cake.classList.contains('fully-baked')) {
    const msg = document.getElementById('cakeMessage');
    if (msg) msg.classList.toggle('show');
  }
}

function toggleMusic() {
  const music = document.getElementById('bg-music');
  const container = document.getElementById('music-container');

  container.classList.toggle('menu-open');
  
  if (container.classList.contains('menu-open')) {
    music.pause();
    container.classList.add('paused');
    // Close all song players when menu closes
    document.querySelectorAll('.song-circle').forEach(c => c.classList.remove('active'));
  } else {
    music.play();
    container.classList.remove('paused');
  }
}

function toggleSong(event, element) {
  event.stopPropagation();
  // Close any other open song players
  const allCircles = document.querySelectorAll('.song-circle');
  allCircles.forEach(circle => {
    if (circle !== element) {
      circle.classList.remove('active');
    }
  });
  element.classList.toggle('active');
}

function checkPassword() {
  const password = document.getElementById('passwordInput').value;
  if (password === "adira") {
    nextScreen(3);
    // Try to play music
    const music = document.getElementById('bg-music');
    const container = document.getElementById('music-container');
    if(music) {
        music.play().catch(e => console.log("Audio autoplay blocked", e));
        if(container) container.classList.remove('paused');
    }
  } else {
    document.getElementById('wrongPassModal').classList.add('show');
  }
}

function retryPassword() {
  document.getElementById('wrongPassModal').classList.remove('show');
  document.getElementById('passwordInput').value = '';
}

function giveUp() {
  window.close();
  // Fallback if window.close() is blocked by browser
  document.body.innerHTML = '<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#000;color:white;"><h1>Bye! 👋</h1></div>';
}

// Blow Candles Logic (Fanning Detection)
let lastMouseX = 0;
let lastMouseY = 0;
let lastTimestamp = 0;
let blowContinuousStartTime = 0;
let lastBlowSuccessTime = 0;

function detectBlow(e) {
  const cake = document.getElementById('cake-container');
  if (!cake || cake.style.display === 'none' || !cake.classList.contains('fully-baked')) return;
  
  // Check if candles are already out
  if (document.querySelector('.candle.out')) return;

  const clientX = e.clientX || (e.touches ? e.touches[0].clientX : 0);
  const clientY = e.clientY || (e.touches ? e.touches[0].clientY : 0);
  const now = Date.now();
  
  if (lastTimestamp === 0) {
    lastMouseX = clientX;
    lastMouseY = clientY;
    lastTimestamp = now;
    return;
  }

  const dt = now - lastTimestamp;
  if (dt < 10) return; // Skip if events are too close

  const dx = clientX - lastMouseX;
  const dy = clientY - lastMouseY;
  const distance = Math.sqrt(dx*dx + dy*dy);
  const speed = distance / dt; // pixels per ms

  lastMouseX = clientX;
  lastMouseY = clientY;
  lastTimestamp = now;

  const rect = cake.getBoundingClientRect();
  const isNear = clientX > rect.left - 100 && clientX < rect.right + 100 &&
                 clientY > rect.top - 100 && clientY < rect.bottom + 100;

  if (speed > 0.8 && isNear) {
     if (now - lastBlowSuccessTime > 300) {
         blowContinuousStartTime = now;
     }
     lastBlowSuccessTime = now;

     if (now - blowContinuousStartTime > 1000) {
        const candles = document.querySelectorAll('.candle');
        candles.forEach(c => c.classList.add('out'));
        
        // Update message and close it (so it can be opened again with new text)
        const cakeMsg = document.getElementById('cakeMessage');
        if(cakeMsg) cakeMsg.innerHTML = "<p>Yay! May all your wishes come true! 💖✨</p>";
        if(cakeMsg) cakeMsg.classList.remove('show');

        // 1. Confetti for 2 seconds
        const duration = 2000;
        const end = Date.now() + duration;

        (function frame() {
          confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
          confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());

        // 2. Show Text after 2 seconds
        setTimeout(() => {
          const hbMsg = document.getElementById('hbMessage');
          hbMsg.classList.add('enter');

          // 3. Hide Text after 3 seconds
          setTimeout(() => {
            hbMsg.classList.remove('enter');
            hbMsg.classList.add('exit');
          }, 3000);
        }, 2000);
     }
  }
}

document.addEventListener('mousemove', detectBlow);
document.addEventListener('touchmove', detectBlow);
