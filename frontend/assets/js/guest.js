// Guest page functionality

// Handle search functionality
function handleSearch() {
  if (isAuthenticated()) {
    const location = document.getElementById('location').value;
    const cause = document.getElementById('cause').value;
    const resultsDiv = document.getElementById('search-results');
    
    if (!resultsDiv) return;
    
    if (location && cause) {
      resultsDiv.innerHTML = `
        <div class="result-card">
          <h3>${cause.charAt(0).toUpperCase() + cause.slice(1)} Opportunity</h3>
          <p>Location: ${location}</p>
          <p>Join a ${cause} initiative near you!</p>
          <button class="action-button" onclick="applyForOpportunity('${cause}')">Apply</button>
        </div>
      `;
    } else {
      resultsDiv.innerHTML = '<p>Please enter a city and select a cause.</p>';
    }
  } else {
    showPublicNGOInfo();
  }
}

// Apply for an opportunity
function applyForOpportunity(cause) {
  if (getRole() === 'volunteer') {
    alert('Application submitted for ' + cause + '!');
  } else {
    alert('Please log in as a volunteer to apply.');
  }
}

// Show public NGO information
function showPublicNGOInfo() {
  const resultsDiv = document.getElementById('search-results');
  if (!resultsDiv) return;
  
  resultsDiv.innerHTML = `
    <div class="result-card">
      <h3>Public NGO Details</h3>
      <p>Explore local NGOs like Education Aid Society and Health for All.</p>
      <p>Latest Operations: Tree Planting Drive (Ongoing), Literacy Workshop (Upcoming).</p>
      <a href="login.html">Log in to apply or RSVP</a>
    </div>
  `;
}

// RSVP to an event (for guest users)
function rsvpEvent(eventName) {
  if (isAuthenticated() && getRole() === 'volunteer') {
    alert(`RSVP confirmed for ${eventName}!`);
  } else {
    alert('Please log in as a volunteer.');
    window.location.href = 'login.html';
  }
}

// Initialize guest page
function initGuestPage() {
  // Set up search functionality
  const searchButton = document.querySelector('.search-button');
  if (searchButton) {
    searchButton.addEventListener('click', handleSearch);
  }
  
  // Run initial search
  handleSearch();
}

// Initialize when DOM is loaded
if (document.getElementById('search-results')) {
  document.addEventListener('DOMContentLoaded', initGuestPage);
}

// Handle search functionality
function handleSearch() {
    const location = document.getElementById('location').value;
    const cause = document.getElementById('cause').value;
    const resultsDiv = document.getElementById('search-results');
    
    if (!resultsDiv) return;
    
    if (location && cause) {
        // Use API for search
        apiCall('opportunities?' + new URLSearchParams({ location: location, category: cause }).toString())
            .then(data => {
                if (data.data && data.data.length > 0) {
                    displaySearchResults(data.data);
                } else {
                    showPublicNGOInfo();
                }
            })
            .catch(error => {
                console.error('Search error:', error);
                showPublicNGOInfo();
            });
    } else {
        showPublicNGOInfo();
    }
}

// Apply for an opportunity
function applyForOpportunity(cause) {
    if (!isAuthenticated()) {
        alert('Please log in to apply for opportunities.');
        window.location.href = 'login.html';
        return;
    }
    
    if (getRole() === 'volunteer') {
        alert('Application submitted for ' + cause + '!');
    } else {
        alert('Please log in as a volunteer to apply.');
    }
}

// RSVP to an event (for guest users)
function rsvpEvent(eventName) {
    if (!isAuthenticated()) {
        alert('Please log in to RSVP for events.');
        window.location.href = 'login.html';
        return;
    }
    
    if (getRole() === 'volunteer') {
        alert(`RSVP confirmed for ${eventName}!`);
    } else {
        alert('Please log in as a volunteer.');
        window.location.href = 'login.html';
    }
}