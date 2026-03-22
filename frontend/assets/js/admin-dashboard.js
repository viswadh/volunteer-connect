document.addEventListener("DOMContentLoaded", loadEvents);

function loadEvents() {
    const events = JSON.parse(localStorage.getItem("eventsData")) || [];
    const totalEventsElement = document.getElementById("totalEvents");
    if (totalEventsElement) {
        totalEventsElement.innerText = events.length;
    }

    const list = document.getElementById("eventList");
    if (!list) return;

    list.innerHTML = "";

    if (events.length === 0) {
        const currentLang = localStorage.getItem('language') || 'en';
        list.innerHTML = `<p class="no-events">${translations[currentLang].no_events_created}</p>`;
        return;
    }

    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];

    events.forEach((e, index) => {
        list.innerHTML += `
  <div class="event-item card">
    <div class="event-details">
        <strong>${e.name}</strong>
        <div class="event-meta">
            <span>📅 ${e.date}</span>
            <span>⏰ ${e.time}</span>
            <span>📍 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.location)}" target="_blank" style="color: inherit; text-decoration: underline;">${e.location}</a></span>
        </div>
        <div class="event-stats">
            👥 ${e.volunteers ? e.volunteers.length : 0}/${e.limit} ${t.volunteer_limit}
        </div>
    </div>
    <button class="delete-btn" onclick="deleteEvent(${index})">${t.delete}</button>
  </div>
`;
    });
}

function addEvent() {
    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const location = document.getElementById("location").value;
    const limit = document.getElementById("limit").value;

    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];

    if (!name || !date || !time || !location || !limit) {
        alert(t.fill_all_fields);
        return;
    }

    const events = JSON.parse(localStorage.getItem("eventsData")) || [];
    events.push({
        name,
        date,
        time,
        location,
        limit,
        volunteers: []
    });

    localStorage.setItem("eventsData", JSON.stringify(events));
    loadEvents();

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";
    document.getElementById("location").value = "";
    document.getElementById("limit").value = "";

    alert(t.event_added_success);
}

function deleteEvent(index) {
    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];
    if (confirm(t.confirm_delete)) {
        const events = JSON.parse(localStorage.getItem("eventsData"));
        events.splice(index, 1);
        localStorage.setItem("eventsData", JSON.stringify(events));
        loadEvents();
    }
}

// Modal Logic
function openAddEventModal() {
    document.getElementById('addEventModal').style.display = 'block';
}

function closeAddEventModal() {
    document.getElementById('addEventModal').style.display = 'none';
}

// Close modal if user clicks outside of it
window.onclick = function (event) {
    const modal = document.getElementById('addEventModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
