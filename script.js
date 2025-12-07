const entryText = document.getElementById('entry-text');
const moodButtons = document.querySelectorAll('#mood-buttons button');
const addBtn = document.getElementById('add-entry');
const bubbleContainer = document.getElementById('bubble-container');
const jarBubbles = document.getElementById('jar-bubbles');
const bellSound = new Audio('pop.mp3');
const burstSound = new Audio('burst.mp3');
const viewReflectionBtn = document.getElementById('view-reflection');

const moodEmoji = {
  happy: '😊',
  calm: '🌊',
  sad: '😢',
  angry: '😡'
};

let selectedMood = 'happy';

// Mood selection
moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedMood = btn.getAttribute('data-mood');
  });
});

// Create bubble
function createBubble(text, mood) {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble', 'float');
  bubble.textContent = moodEmoji[mood] + " " + text;

  // Color
  switch(mood) {
    case 'happy': bubble.style.setProperty('--bubble-color', '#FFD700'); break;
    case 'calm': bubble.style.setProperty('--bubble-color', '#4DD0E1'); break;
    case 'sad': bubble.style.setProperty('--bubble-color', '#2196F3'); break;
    case 'angry': bubble.style.setProperty('--bubble-color', '#E53935'); break;
  }

  // Random position
  bubble.style.left = Math.random() * (bubbleContainer.offsetWidth - 80) + 'px';
  bubble.style.top = Math.random() * (bubbleContainer.offsetHeight - 80) + 'px';

  // Click behavior
  bubble.addEventListener('click', () => {
    if (mood === 'happy' || mood === 'calm') {
        // Save to reflection jar
        saveToReflectionJar(text, mood);
        // Remove from journal view
        bubble.remove();
        // Feedback for user
        alert("Bubble saved to your Reflection Jar!");
    } else {
      // Negative bubble: jiggle + pop
      bubble.classList.add('jiggle');
      setTimeout(() => bubble.classList.remove('jiggle'), 200);

      bellSound.currentTime = 0;
      bellSound.play();

      const rect = bubble.getBoundingClientRect();
      createSparkles(rect.left + rect.width/2, rect.top + rect.height/2);

      let currentScale = parseFloat(bubble.getAttribute('data-scale')) || 1;
      currentScale -= 0.2;

      if(currentScale <= 0.2) {
        bubble.classList.add('no-float');
        bubble.classList.add('burst');
        burstSound.currentTime = 0;
        burstSound.play();
        setTimeout(() => bubble.remove(), 500);
      } else {
        bubble.style.setProperty('--scale', currentScale);
        bubble.setAttribute('data-scale', currentScale);
      }
    }
  });

  bubbleContainer.appendChild(bubble);
}

// Add entry
addBtn.addEventListener('click', () => {
  const text = entryText.value.trim();
  if(text) {
    createBubble(text, selectedMood);
    entryText.value = '';
  }
});

// Sparkles
function createSparkles(x, y) {
  for (let i = 0; i < 5; i++) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');

    const containerRect = bubbleContainer.getBoundingClientRect();
    sparkle.style.left = (x - containerRect.left) + 'px';
    sparkle.style.top = (y - containerRect.top) + 'px';

    bubbleContainer.appendChild(sparkle);

    sparkle.animate([
      { transform: `translate(0,0) scale(1)`, opacity: 1 },
      { transform: `translate(${Math.random()*20-10}px, ${Math.random()*20-10}px) scale(0)`, opacity: 0 }
    ], { duration: 500 });

    setTimeout(() => sparkle.remove(), 500);
  }
}

// Save happy/calm bubbles
function saveToReflectionJar(text, mood) {
  const stored = JSON.parse(localStorage.getItem('reflectionBubbles')) || [];
  stored.push({ text, mood });
  localStorage.setItem('reflectionBubbles', JSON.stringify(stored));
}

// Go to reflection page
viewReflectionBtn.addEventListener('click', () => {
  window.location.href = 'reflection.html';
});
