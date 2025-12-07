document.addEventListener('DOMContentLoaded', () => {
  const jarBubbles = document.getElementById('jar-bubbles');
  const jarImage = document.getElementById('jar-image');
  const moodEmoji = { happy: '😊', calm: '🌊' };

  const stored = JSON.parse(localStorage.getItem('reflectionBubbles')) || [];

  // Function to add bubbles inside jar
  function addBubbles() {
    const jarWidth = jarBubbles.clientWidth;
    const jarHeight = jarBubbles.clientHeight;
    const bubbleSize = 60;

    stored.forEach(b => {
      const bubble = document.createElement('div');
      bubble.classList.add('bubble', 'float');
      bubble.textContent = moodEmoji[b.mood] + " " + b.text;

      // Color
      switch(b.mood) {
        case 'happy': bubble.style.setProperty('--bubble-color', '#FFD700'); break;
        case 'calm': bubble.style.setProperty('--bubble-color', '#4DD0E1'); break;
      }

      // Random position inside jar
      const bubbleSize = 60; // same as your bubble min-width/min-height
      const x = Math.random() * (jarBubbles.clientWidth - bubbleSize);
      const y = Math.random() * (jarBubbles.clientHeight - bubbleSize);
      bubble.style.left = x + 'px';
      bubble.style.top = y + 'px';


      jarBubbles.appendChild(bubble);
    });
  }

  // Ensure the jar has correct size
  if (jarImage.complete) {
    addBubbles();
  } else {
    jarImage.addEventListener('load', addBubbles);
  }
});
