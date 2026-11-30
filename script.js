async function fetchVisitorCount() {
    try {
        const response = await fetch('visitors.json');
        const data = await response.json();
        const visitorCount = document.querySelector('#visitor-count');
        visitorCount.textContent = data.count;
        console.log("Total visitors:", data.count);
    } catch (error) {
        console.error('Error fetching visitor count:', error);
    }
}

fetchVisitorCount();
