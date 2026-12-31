const apiBase = location.port === '5500' ? 'http://localhost:8000' : '';
/**
     * This function fetches the visitor count from the API and updates the UI accordingly.
     * It selects all elements with the class 'visitor-count' to update their count based on the server response.
     * If the visitor count is not yet recorded, it sends a POST request to create a new record.
     * If the visitor count is already recorded, it sends a GET request to retrieve the current count.
     */
async function fetchVisitorCount() {
    try {
        const alreadyCounted = localStorage.getItem('counted');
        const method = alreadyCounted ? "GET" : "POST";
        const response = await fetch(`${apiBase}/api/visitors`, { method: method });
        if (!response.ok) {
            throw new Error(`Bad status: ${response.status}`);
        }
        const data = await response.json();
        const visitorCounts = document.querySelectorAll('.visitor-count');
        visitorCounts.forEach((count) => count.textContent = data.count);
        if (!alreadyCounted) {
            localStorage.setItem('counted', 'true');
        }
    } catch (error) {
        console.error('Error fetching visitor count:', error);
    }
}
/**
* This function fetches the server status from the API and updates the UI accordingly.
* It selects all elements with the class 'status-dot' and 'status-text' to update their status based on the server response.
* It also fetches the server uptime in seconds and converts it to days and hours for display.
*/
async function fetchServerStatus() {
    const statusDots = document.querySelectorAll('.status-dot');
    const statusTexts = document.querySelectorAll('.status-text');
    try {
        const response = await fetch(`${apiBase}/api/status`);
        if (!response.ok) {
            throw new Error(`Bad status: ${response.status}`);
        }
        // Parse the JSON response and update the uptime display
        const data = await response.json();
        const uptime = document.querySelector('.uptime'); //select the uptime class element
        if (uptime) { //check if the uptime element exists  
            const hours = Math.floor(data.uptime_seconds / 3600); //convert seconds to hours
            uptime.textContent = `${Math.floor(hours / 24)} d ${hours % 24} h`; //display uptime in days and hours
        }
        statusDots.forEach((dot) => dot.classList.add('is-online'));
        statusTexts.forEach((text) => text.textContent = 'Online');
    } catch (error) {
        console.error('Error fetching server status:', error);
        statusDots.forEach((dot) => dot.classList.add('is-offline'));
        statusTexts.forEach((text) => text.textContent = 'Offline');
    }
}

async function typeTagline() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    const terminalText = document.querySelector('.terminal-text');
    if (terminalText) { //ensure the class exists before running
        const terminalLine = document.querySelector('.terminal-line');
        const tagline = terminalText.textContent;
        // Keeps room for the full tagline, so the terminal doesn't grow or shrink while it types
        const reserveSpace = () => {
            const typedSoFar = terminalText.textContent;
            // Clear the old sizes and show the full tagline, so we measure its natural size
            terminalLine.style.minHeight = '';
            terminalLine.style.minWidth = '';
            terminalText.textContent = tagline;
            terminalLine.style.minHeight = `${terminalLine.offsetHeight}px`;
            terminalLine.style.minWidth = `min(${terminalLine.offsetWidth}px, 100vw - 2.125rem)`;
            terminalText.textContent = typedSoFar;
        };
        reserveSpace();
        window.addEventListener('resize', reserveSpace); // the text wraps differently at each width
            for (let i = 1; i <= tagline.length; i++) {
                terminalText.textContent = tagline.slice(0, i);
                await new Promise((resolve) => setTimeout(resolve, 50)); //wait .05 seconds 
            }
    }
}

fetchServerStatus();
fetchVisitorCount();
typeTagline();

/** This code handles the 3D tilt effect on the door cards when the user hovers over them. */
const canTilt = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
if (canTilt) {
    const doorCards = document.querySelectorAll('.door-card');
    doorCards.forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            const tiltX = (0.5 - y) * 12;
            const tiltY = (x - 0.5) * 12;
            card.style.setProperty('--tilt-x', `${tiltX}deg`);
            card.style.setProperty('--tilt-y', `${tiltY}deg`);
        });

        card.addEventListener('pointerleave', () => {
            card.style.removeProperty('--tilt-x');
            card.style.removeProperty('--tilt-y');
        });
    });
}