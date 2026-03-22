// Search functionality


// Perform search and display results
function performSearch() {
  const locationInput = document.getElementById('location');
  const location = locationInput ? locationInput.value : '';

  // Get selected filters
  const activeSkills = Array.from(document.querySelectorAll('.filter-option[data-skill].active'))
    .map(opt => opt.getAttribute('data-skill'));

  const activeAvailability = Array.from(document.querySelectorAll('.filter-option[data-availability].active'))
    .map(opt => opt.getAttribute('data-availability'));

  const activeCauses = Array.from(document.querySelectorAll('.filter-option[data-cause].active'))
    .map(opt => opt.getAttribute('data-cause'));

  // Prepare search filters
  const filters = {
    location: location,
    skills: activeSkills.join(','),
    category: activeCauses.join(','),
    max_distance: 20 // km
  };

  // Perform search via API
  apiCall('opportunities?' + new URLSearchParams(filters).toString())
    .then(data => {
      displaySearchResults(data.data);
    })
    .catch(error => {
      console.error('Search error:', error);
      alert('Search failed: ' + error.message);
    });
}

// Save opportunity for later
function saveOpportunity(opportunityId) {
  if (!isAuthenticated()) {
    alert('Please log in to save opportunities.');
    window.location.href = 'login.html';
    return;
  }

  // In a real app, this would send an API request
  alert(`Opportunity #${opportunityId} saved to your list!`);
}


// Volunteer for an opportunity
function volunteerForOpportunity(opportunityId) {
  if (!isAuthenticated()) {
    alert('Please log in to volunteer.');
    window.location.href = 'login.html';
    return;
  }

  apiCall('opportunities/register', {
    method: 'POST',
    body: JSON.stringify({ opportunity_id: opportunityId })
  })
    .then(data => {
      alert(`Thank you for volunteering! You've been registered for opportunity #${opportunityId}`);

      // Update the UI to reflect the registration
      const volunteerData = JSON.parse(localStorage.getItem('volunteerData')) || {};
      if (!volunteerData.upcomingEvents) volunteerData.upcomingEvents = [];

      // Get opportunity details (in a real app, this would come from the API response)
      const opportunities = [
        { id: 1, title: 'Tree Planting Initiative', date: 'Oct 15, 2025' },
        { id: 2, title: 'Reading to Children', date: 'Oct 20, 2025' },
        { id: 3, title: 'Food Distribution', date: 'Oct 25, 2025' },
        { id: 4, title: 'Animal Shelter Assistance', date: 'Nov 5, 2025' },
        { id: 5, title: 'Senior Care Companion', date: 'Nov 10, 2025' }
      ];

      const opportunity = opportunities.find(opp => opp.id === opportunityId);
      if (opportunity) {
        volunteerData.upcomingEvents.push(`${opportunity.title} - ${opportunity.date}`);
        localStorage.setItem('volunteerData', JSON.stringify(volunteerData));

        // Update the UI
        if (typeof loadVolunteerData === 'function') {
          loadVolunteerData();
        }
      }
    })
    .catch(error => {
      alert('Registration failed: ' + error.message);
    });
}