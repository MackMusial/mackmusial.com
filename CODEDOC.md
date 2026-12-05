# Code Documentation for Mack Musial's Website

This document explains the structure and functionality of the website codebase.

## Project Structure

The project consists of:
- `index.html` - Main homepage with all content
- `styles.css` - CSS styling for the entire site
- `script.js` - JavaScript functionality including visitor counter and server status
- `projects.html` - Empty projects page (placeholder)
- `assets/` - Contains images and PDF files

## Key Files Explanation

### index.html
The main HTML file that structures the website content:
- Uses semantic HTML elements for proper structure
- Includes a responsive layout with CSS Grid and Flexbox
- Implements a snowfall effect using CSS animations
- Contains a visitor counter display in the footer
- Has a server status indicator in the footer

### styles.css
CSS styling with a dark theme color scheme:
- Uses CSS variables for consistent theming
- Implements responsive design for different screen sizes
- Features animated elements including:
  - Gradient avatar ring that spins continuously
  - Floating badges with icons
  - Animated snowflakes with varying speeds and sizes
  - Glowing effects using radial gradients
- Contains media queries for mobile responsiveness

### script.js
JavaScript functionality that handles:
- Visitor counter using localStorage to track unique visitors
- Server status checking via API endpoints

## Key JavaScript Functionality

### `fetchVisitorCount()` function:
1. Checks if the user has already been counted using `localStorage.getItem('counted')`
2. Uses a POST request on first visit, GET request on subsequent visits to prevent duplicate counting
3. Fetches visitor count from `/api/visitors` endpoint (using apiBase for local development)
4. Updates the DOM with the visitor count
5. Sets localStorage flag after first visit to prevent duplicate counting

### `fetchServerStatus()` function:
1. Fetches server status from `/api/status` endpoint
2. Updates UI to show online/offline status with appropriate styling
3. Handles errors gracefully by showing offline status when API call fails

### `apiBase` variable:
- Dynamically sets the API base URL based on the port
- Uses `http://localhost:8000` when running locally (port 5500)
- Empty string for production deployment

## API Endpoints Used

The site makes requests to two API endpoints:
1. `/api/visitors` - Gets or sets visitor count
2. `/api/status` - Checks server status

These endpoints are handled by a backend service that is not included in this repository.

## Design Elements

### Visual Components:
- Gradient avatar ring with spinning animation
- Floating badges with SVG icons (server, code, AI)
- Animated snowfall effect with different sized flakes
- Glowing background elements for depth
- Responsive layout that adapts to screen size
- Code snippet displayed in a floating card

### Color Scheme:
- Dark theme using CSS variables
- Accent colors for interactive elements
- Gradient backgrounds for visual interest