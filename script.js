async function fetchVisitorCount() {
    try {
        const alreadycounted = localStorage.getItem('counted');
        console.log("Visitor count flag:", alreadycounted);
        if (!alreadycounted) {
            /**
             * This is used when its the first time a device is viewing the webpage. a post is sent to the server to increment the visitor count 
             */
            const response = await fetch('http://127.0.0.1:8000/api/visitors', { method: 'POST' });
            const data = await response.json();
            const visitorCount = document.querySelector('#visitor-count');
            visitorCount.textContent = data.count;
            console.log("Total visitors:", data.count);
            localStorage.setItem('counted', 'true');
        } else {
            /**
             * This is used when the device has already visited the webpage before. a get request is sent to the server to retrieve the current visitor count without incrementing it.
             */
            const response = await fetch('http://127.0.0.1:8000/api/visitors');
            const data = await response.json();
            const visitorCount = document.querySelector('#visitor-count');
            visitorCount.textContent = data.count;
            console.log("Total visitors:", data.count);
        }
    } catch (error) {
        console.error('Error fetching visitor count:', error);
    }
}

fetchVisitorCount();
