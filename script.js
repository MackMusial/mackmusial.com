const apiBase = location.port === '5500' ? 'http://localhost:8000' : '';
async function fetchVisitorCount() {
    try {
        const alreadyCounted = localStorage.getItem('counted');
        console.log("Visitor count flag:", alreadyCounted);            
        const method = alreadyCounted ? "GET" : "POST";
        console.log("HTTP method:", method);
        const response = await fetch(`${apiBase}/api/visitors`, { method: method });
        if (!response.ok) {
            throw new Error(`Bad status: ${response.status}`);
        }
        const data = await response.json();
        const visitorCount = document.querySelector('#visitor-count');
        visitorCount.textContent = data.count;
        console.log("Total visitors:", data.count);        
        if (!alreadyCounted) {
            /**
             * This is used when its the first time a device is viewing the webpage. 
             * The browser is marked as counted so it doesnt send a post request again. 
             * This is to prevent the visitor count from being inflated by the same device..
             * It only sends a get request after the first time. 
             * This is a simple way to prevent the visitor count from being inflated by the same device. 
             * It is not a perfect solution, but it is a simple one.
             * A more robust solution would be to use cookies or a server-side session to track unique visitors. 
             */            
            localStorage.setItem('counted', 'true');
        }
    } catch (error) {
        console.error('Error fetching visitor count:', error);
    }
}

async function fetchServerStatus() {
    const statusDots = document.querySelectorAll('.status-dot');
    const statusTexts = document.querySelectorAll('.status-text');
    try {
        const response = await fetch(`${apiBase}/api/status`);
        if (!response.ok) {
            throw new Error(`Bad status: ${response.status}`);
        }
        const data = await response.json();
        statusDots.forEach((dot) => dot.classList.add('is-online'));
        statusTexts.forEach((text) => text.textContent = 'Server online');
    } catch (error) {
        console.error('Error fetching server status:', error);
        statusDots.forEach((dot) => dot.classList.add('is-offline'));
        statusTexts.forEach((text) => text.textContent = 'Server offline');
    }
}
fetchServerStatus();
fetchVisitorCount();
