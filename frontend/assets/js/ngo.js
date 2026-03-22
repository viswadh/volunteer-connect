// NGO dashboard functionality

// Load NGO data
function loadNGOData() {
  const ngoData = JSON.parse(localStorage.getItem('ngoData')) || {
    name: 'Green Earth Foundation',
    activeVolunteers: 25,
    totalHours: 1200,
    upcomingEvents: 15,
    recentActivities: [
      'Tree Planting Drive completed - 25 volunteers',
      'New volunteer registration - John Doe',
      'Literacy Workshop scheduled for Oct 20'
    ]
  };
  
  // Update UI with NGO data
  const ngoNameElement = document.getElementById('ngo-name');
  if (ngoNameElement) ngoNameElement.textContent = ngoData.name;
  
  // Update stats
  const statElements = document.querySelectorAll('.stat-number');
  if (statElements.length >= 3) {
    statElements[0].textContent = ngoData.activeVolunteers;
    statElements[1].textContent = ngoData.totalHours;
    statElements[2].textContent = ngoData.upcomingEvents;
  }
  
  // Update recent activities
  const activitiesList = document.querySelector('.activity-list');
  if (activitiesList && ngoData.recentActivities) {
    activitiesList.innerHTML = '';
    ngoData.recentActivities.forEach(activity => {
      const li = document.createElement('li');
      li.textContent = activity;
      activitiesList.appendChild(li);
    });
  }
}

// Post a new task
function postTask() {
  const titleInput = document.getElementById('task-title');
  const descriptionInput = document.getElementById('task-description');
  
  if (!titleInput || !descriptionInput) return;
  
  const title = titleInput.value;
  const description = descriptionInput.value;
  
  if (!title || !description) {
    alert('Please fill in both title and description.');
    return;
  }
  
  // Simulate task posting
  alert(`Task posted successfully!\nTitle: ${title}\nDescription: ${description}`);
  
  // Clear the form
  titleInput.value = '';
  descriptionInput.value = '';
  
  // Update recent activities
  const ngoData = JSON.parse(localStorage.getItem('ngoData')) || {};
  if (!ngoData.recentActivities) ngoData.recentActivities = [];
  ngoData.recentActivities.unshift(`New task posted: ${title}`);
  localStorage.setItem('ngoData', JSON.stringify(ngoData));
  
  // Refresh the UI
  loadNGOData();
}

// Create new event
function createNewEvent() {
  alert('Redirecting to event creation page...');
  // In a real application, this would open an event creation form
}

// Manage volunteers
function manageVolunteers() {
  alert('Opening volunteer management interface...');
  // In a real application, this would open a volunteer management page
}

// View event reports
function viewEventReports() {
  alert('Loading event reports...');
  // In a real application, this would show event reports
}

// View all activities
function viewAllActivities() {
  alert('Viewing all activities...');
  // In a real application, this would show a full activity log
}

// Initialize NGO dashboard
function initNGODashboard() {
  loadNGOData();
}

// Initialize when DOM is loaded
if (document.getElementById('ngo-name')) {
  document.addEventListener('DOMContentLoaded', initNGODashboard);
}

// Load NGO data from API
function loadNGOData() {
    if (!isAuthenticated() || getRole() !== 'ngo') {
        window.location.href = 'login.html';
        return;
    }
    
    getProfile()
        .then(profileData => {
            // Update UI with NGO data
            const ngoNameElement = document.getElementById('ngo-name');
            if (ngoNameElement) ngoNameElement.textContent = profileData.profile_data.name;
            
            // Update stats
            const statElements = document.querySelectorAll('.stat-number');
            if (statElements.length >= 3) {
                statElements[0].textContent = profileData.profile_data.active_volunteers || 0;
                statElements[1].textContent = profileData.profile_data.total_hours || 0;
                statElements[2].textContent = '15'; // Default upcoming events count
            }
        })
        .catch(error => {
            console.error('Error loading NGO profile:', error);
            alert('Failed to load NGO data.');
        });
}

// Post a new task
function postTask() {
    const titleInput = document.getElementById('task-title');
    const descriptionInput = document.getElementById('task-description');
    
    if (!titleInput || !descriptionInput) return;
    
    const title = titleInput.value;
    const description = descriptionInput.value;
    
    if (!title || !description) {
        alert('Please fill in both title and description.');
        return;
    }
    
    // Simulate task posting
    alert(`Task posted successfully!\nTitle: ${title}\nDescription: ${description}`);
    
    // Clear the form
    titleInput.value = '';
    descriptionInput.value = '';
}

// Initialize NGO dashboard
function initNGODashboard() {
    if (!isAuthenticated() || getRole() !== 'ngo') {
        window.location.href = 'login.html';
        return;
    }
    
    loadNGOData();
}

// Initialize when DOM is loaded
if (document.getElementById('ngo-name')) {
    document.addEventListener('DOMContentLoaded', initNGODashboard);
}