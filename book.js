// book.js - Loads and displays entries for a specific month
document.addEventListener('DOMContentLoaded', () => {
    // Debug: Let's see what's happening
    console.log("=== BOOK.JS LOADED ===");
    
    // Get the month from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const monthParam = urlParams.get('month');
    
    console.log("Month parameter from URL:", monthParam);
    
    if (!monthParam) {
        console.log("No month parameter, redirecting to shelf");
        window.location.href = 'index.html';
        return;
    }

    // Set the book title
    document.getElementById('book-title').textContent = `📖 ${monthParam}`;
    
    // Back button functionality
    document.getElementById('back-to-shelf').addEventListener('click', () => {
        window.location.href = 'index.html';
    });

    // Load all entries from localStorage
    const allEntries = JSON.parse(localStorage.getItem('reflectionBubbles')) || [];
    console.log("Total entries in localStorage:", allEntries.length);
    
    // Filter entries for this specific month
    const currentMonthEntries = allEntries.filter(entry => {
        if (!entry.timestamp) {
            console.log("Entry without timestamp found:", entry);
            return false;
        }
        
        const entryDate = new Date(entry.timestamp);
        const entryMonthYear = entryDate.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
        
        const matches = entryMonthYear === monthParam;
        if (matches) {
            console.log("Matching entry:", entry);
        }
        return matches;
    });

    console.log(`Entries for ${monthParam}:`, currentMonthEntries.length);
    
    // Debug: Show mood distribution
    const moodCount = {
        happy: currentMonthEntries.filter(e => e.mood === 'happy').length,
        calm: currentMonthEntries.filter(e => e.mood === 'calm').length,
        sad: currentMonthEntries.filter(e => e.mood === 'sad').length,
        angry: currentMonthEntries.filter(e => e.mood === 'angry').length
    };
    console.log("Mood distribution:", moodCount);

    // Sort entries by date (newest first)
    currentMonthEntries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Create a COPY of the array for filtering (important!)
    const allMonthEntries = [...currentMonthEntries];
    
    // Initial display
    displayEntries(allMonthEntries, monthParam);
    
    // Setup mood filter buttons
    setupMoodFilter(allMonthEntries, monthParam);
});

function displayEntries(entriesToDisplay, monthTitle) {
    console.log(`displayEntries called with ${entriesToDisplay.length} entries`);
    
    const container = document.getElementById('entries-container');
    const noEntriesMsg = document.getElementById('no-entries');
    const entryCountEl = document.getElementById('entry-count');
    const dateRangeEl = document.getElementById('date-range');
    
    // Clear container first
    container.innerHTML = '';
    
    if (!entriesToDisplay || entriesToDisplay.length === 0) {
        console.log("No entries to display");
        noEntriesMsg.style.display = 'block';
        noEntriesMsg.textContent = `No entries found for ${monthTitle}.`;
        container.appendChild(noEntriesMsg);
        
        // Update header info for empty state
        entryCountEl.textContent = `0 entries`;
        dateRangeEl.textContent = 'No entries yet';
        return;
    }
    
    noEntriesMsg.style.display = 'none';
    
    // Update header info
    entryCountEl.textContent = `${entriesToDisplay.length} ${entriesToDisplay.length === 1 ? 'entry' : 'entries'}`;
    
    // Calculate date range for displayed entries
    if (entriesToDisplay.length > 0) {
        const dates = entriesToDisplay.map(e => new Date(e.timestamp));
        const earliest = new Date(Math.min(...dates));
        const latest = new Date(Math.max(...dates));
        
        const options = { day: 'numeric', month: 'short' };
        dateRangeEl.textContent = `${earliest.toLocaleDateString('en-US', options)} - ${latest.toLocaleDateString('en-US', options)}`;
    }
    
    // Mood color mapping
    const moodColors = {
        happy: '#FFD700',
        calm: '#4DD0E1',
        sad: '#2196F3',
        angry: '#E53935'
    };
    
    const moodEmoji = {
        happy: '😊',
        calm: '🌊',
        sad: '😢',
        angry: '😡'
    };
    
    // Create an entry card for each entry
    entriesToDisplay.forEach(entry => {
        console.log("Displaying entry:", entry);
        
        const entryDate = new Date(entry.timestamp);
        const formattedDate = entryDate.toLocaleString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const entryCard = document.createElement('div');
        entryCard.className = 'entry-card';
        entryCard.dataset.mood = entry.mood;
        entryCard.style.borderLeftColor = moodColors[entry.mood] || '#8b7355';
        
        entryCard.innerHTML = `
            <div class="entry-mood">${moodEmoji[entry.mood]} ${entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}</div>
            <div class="entry-text">${entry.text}</div>
            <div class="entry-date">${formattedDate}</div>
        `;
        
        container.appendChild(entryCard);
    });
    
    console.log("Finished displaying entries");
}

function setupMoodFilter(allMonthEntries, monthTitle) {
    console.log("Setting up mood filter with", allMonthEntries.length, "entries");
    
    const filterButtons = document.querySelectorAll('#mood-filter button');
    
    // Store the original array for filtering
    const originalEntries = [...allMonthEntries];
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log("Filter button clicked:", button.dataset.mood);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const selectedMood = button.dataset.mood;
            
            let entriesToShow;
            
            if (selectedMood === 'all') {
                // Show ALL entries (use the original array)
                entriesToShow = [...originalEntries];
                console.log("Showing ALL entries:", entriesToShow.length);
            } else {
                // Filter by selected mood
                entriesToShow = originalEntries.filter(entry => {
                    const matches = entry.mood === selectedMood;
                    console.log(`Entry mood: ${entry.mood}, Selected: ${selectedMood}, Matches: ${matches}`);
                    return matches;
                });
                console.log(`Filtered to ${selectedMood}:`, entriesToShow.length, "entries");
            }
            
            // Display the filtered entries
            displayEntries(entriesToShow, monthTitle);
        });
    });
    
    console.log("Mood filter setup complete");
}

// Helper function to check if we have any data
function checkLocalStorage() {
    const data = localStorage.getItem('reflectionBubbles');
    console.log("LocalStorage 'reflectionBubbles':", data);
    return data;
}