// Events calendar functionality

// Initialize events calendar
function initEventsCalendar() {
  generateCalendar();
  setupEventFilters();
}

// Generate calendar view
function generateCalendar() {
  const calendarDays = document.getElementById('calendar-days');
  const currentMonthElement = document.getElementById('current-month');
  
  if (!calendarDays || !currentMonthElement) return;
  
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  
  // Set current month header
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                     'July', 'August', 'September', 'October', 'November', 'December'];
  currentMonthElement.textContent = `${monthNames[month]} ${year}`;
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Clear previous calendar
  calendarDays.innerHTML = '';
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day empty';
    calendarDays.appendChild(emptyDay);
  }
  
  // Add cells for each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;
    
    // Mark today
    if (day === now.getDate() && month === now.getMonth()) {
      dayElement.classList.add('today');
    }
    
    // Mark days with events (simulated)
    if ([5, 12, 15, 20, 25].includes(day)) {
      dayElement.classList.add('event');
    }
    
    calendarDays.appendChild(dayElement);
  }
}

// Navigate to previous month
function prevMonth() {
  alert('Showing previous month');
  // In a real app, this would update the calendar view
}

// Navigate to next month
function nextMonth() {
  alert('Showing next month');
  // In a real app, this would update the calendar view
}

// Set up event filters
function setupEventFilters() {
  const filterButton = document.querySelector('.search-bar button');
  if (filterButton) {
    filterButton.addEventListener('click', filterEvents);
  }
}

// Filter events based on search criteria
function filterEvents() {
  const searchInput = document.getElementById('event-search');
  const categorySelect = document.getElementById('event-category');
  const dateSelect = document.getElementById('event-date');
  
  if (!searchInput || !categorySelect || !dateSelect) return;
  
  const searchTerm = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const dateFilter = dateSelect.value;
  
  alert(`Filtering events with: Search=${searchTerm}, Category=${category}, Date=${dateFilter}`);
  // In a real app, this would filter the displayed events
}

// RSVP to an event
function rsvpEvent(eventName) {
  if (isAuthenticated()) {
    alert(`RSVP confirmed for ${eventName}!`);
    // In a real app, this would send a request to the server
  } else {
    alert('Please log in to RSVP for events.');
    window.location.href = 'login.html';
  }
}

// Initialize events when DOM is loaded
if (document.getElementById('calendar-days')) {
  document.addEventListener('DOMContentLoaded', initEventsCalendar);
}

// RSVP to an event
function rsvpEvent(eventName, eventId) {
    if (!isAuthenticated()) {
        alert('Please log in to RSVP for events.');
        window.location.href = 'login.html';
        return;
    }
    
    if (getRole() === 'volunteer') {
        apiCall('events/register', {
            method: 'POST',
            body: JSON.stringify({ event_id: eventId })
        })
        .then(data => {
            alert(`RSVP confirmed for ${eventName}!`);
            
            // Update the UI to reflect the registration
            const volunteerData = JSON.parse(localStorage.getItem('volunteerData')) || {};
            if (!volunteerData.upcomingEvents) volunteerData.upcomingEvents = [];
            
            volunteerData.upcomingEvents.push(`${eventName} - ${new Date().toLocaleDateString()}`);
            localStorage.setItem('volunteerData', JSON.stringify(volunteerData));
        })
        .catch(error => {
            alert('RSVP failed: ' + error.message);
        });
    } else {
        alert('Please log in as a volunteer to RSVP for events.');
        window.location.href = 'login.html';
    }
}