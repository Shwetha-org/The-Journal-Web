// shelf.js - Builds the bookshelf from your journal entries
document.addEventListener('DOMContentLoaded', () => {
    const bookshelfContainer = document.getElementById('bookshelf-container');
    const allEntries = JSON.parse(localStorage.getItem('reflectionBubbles')) || [];

    // 1. Group entries by Month-Year (e.g., "December 2025")
    const entriesByMonth = {};
    
    allEntries.forEach(entry => {
        if (!entry.timestamp) return; // Skip if no timestamp (shouldn't happen for new entries)
        
        const date = new Date(entry.timestamp);
        // Format as "Month Year", e.g., "December 2025"
        const monthYear = date.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
        
        if (!entriesByMonth[monthYear]) {
            entriesByMonth[monthYear] = [];
        }
        entriesByMonth[monthYear].push(entry);
    });

    // 2. Create a book for each month
    const monthKeys = Object.keys(entriesByMonth);
    
    if (monthKeys.length === 0) {
        // If no entries exist yet, show a friendly message
        bookshelfContainer.innerHTML = `
            <div style="text-align:center; padding: 4rem; color: #777;">
                <h3>Your library is empty</h3>
                <p>Write your first journal entry to create your first book!</p>
                <a href="journal.html" style="color: #8b7355; font-weight: bold;">Start Writing →</a>
            </div>
        `;
        return;
    }

    // Sort months from newest to oldest
    monthKeys.sort((a, b) => {
        return new Date(b.split(' ')[1] + ' ' + b.split(' ')[0]) - 
               new Date(a.split(' ')[1] + ' ' + a.split(' ')[0]);
    });

    // 3. Generate a book element for each month
    monthKeys.forEach(monthKey => {
        const book = document.createElement('div');
        book.className = 'book';
        book.dataset.month = monthKey; // Store the month for later use
        
        const entries = entriesByMonth[monthKey];
        const entryCount = entries.length;
        
        // Calculate dominant mood for this month (for book color)
        const moodCount = { happy: 0, calm: 0, sad: 0, angry: 0 };
        entries.forEach(e => moodCount[e.mood]++);
        
        // Find the most frequent mood
        let dominantMood = 'calm';
        let maxCount = 0;
        for (const mood in moodCount) {
            if (moodCount[mood] > maxCount) {
                maxCount = moodCount[mood];
                dominantMood = mood;
            }
        }
        
        // Map moods to book colors
        const moodColor = {
            happy: '#FFD700', // Golden
            calm: '#4DD0E1',  // Light Blue
            sad: '#2196F3',   // Blue
            angry: '#E53935'  // Red
        };
        
        const bookColor = moodColor[dominantMood] || '#8b7355'; // Default brown
        
        // Create the book HTML
        book.innerHTML = `
            <div class="book-spine" style="background-color: ${adjustColor(bookColor, -30)}"></div>
            <div class="book-cover" style="background-color: ${bookColor}">
                <div class="book-title">${monthKey}</div>
                <div class="book-count">${entryCount} ${entryCount === 1 ? 'entry' : 'entries'}</div>
                <div class="book-mood">Mostly: ${dominantMood}</div>
            </div>
        `;
        
        // Add click event to navigate to the book detail page
        book.addEventListener('click', () => {
            // Navigate to book detail page with month as URL parameter
            window.location.href = `book.html?month=${encodeURIComponent(monthKey)}`;
        });
        
        bookshelfContainer.appendChild(book);
    });
});

// Helper function to darken a color for the spine
function adjustColor(color, amount) {
    // Simplified color adjustment
    return color;
}