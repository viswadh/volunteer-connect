let selectedEventIndex = null;

/* LOAD EVENTS */
function loadEvents() {
    const date = document.getElementById("eventDate").value;
    const list = document.getElementById("eventList");

    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];

    if (!date) {
        alert(t.select_date_alert);
        return;
    }

    list.innerHTML = "";

    const events = JSON.parse(localStorage.getItem("eventsData")) || [];

    const filteredEvents = events.filter(e => e.date === date);

    if (filteredEvents.length === 0) {
        list.innerHTML = `<p>${t.no_events_date}</p>`;
        return;
    }

    filteredEvents.forEach((event, index) => {
        const remaining = event.limit - event.volunteers.length;

        const div = document.createElement("div");
        div.className = "event";
        div.innerHTML = `
      <h3>${event.name}</h3>
      <p>📍 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}" target="_blank" style="color: inherit; text-decoration: underline;">${event.location}</a></p>
      <p>⏰ ${event.time}</p>
      <p>👥 ${t.slots}: ${remaining}/${event.limit}</p>
    `;

        div.onclick = () => selectEvent(div, index);

        list.appendChild(div);
    });
}

/* SELECT EVENT */
function selectEvent(element, index) {
    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];

    selectedEventIndex = index;

    document.querySelectorAll(".event").forEach(e =>
        e.classList.remove("selected")
    );

    element.classList.add("selected");

    const events = JSON.parse(localStorage.getItem("eventsData")) || [];
    const event = events.filter(e => e.date === document.getElementById("eventDate").value)[index];

    if (!event) return;

    document.getElementById("selectedEvent").innerText =
        t.selected_event_label + event.name;

    document.getElementById("capacityInfo").innerText =
        `${t.capacity_registered_label} ${event.volunteers.length} / ${event.limit}`;

    document.getElementById("registerBtn").disabled =
        event.volunteers.length >= event.limit;
}


/* REGISTER EVENT */
function registerEvent() {
    const currentLang = localStorage.getItem('language') || 'en';
    const t = translations[currentLang];

    if (selectedEventIndex === null) {
        alert(t.select_event_alert);
        return;
    }

    const events = JSON.parse(localStorage.getItem("eventsData")) || [];
    const date = document.getElementById("eventDate").value;

    const filteredEvents = events.filter(e => e.date === date);
    const event = filteredEvents[selectedEventIndex];

    if (!event) {
        alert(t.event_not_found);
        return;
    }

    if (event.volunteers.length >= event.limit) {
        alert(t.registration_closed);
        return;
    }

    // prevent duplicate registration
    if (event.volunteers.some(v => v.user === "volunteer")) {
        alert(t.already_registered);
        return;
    }

    event.volunteers.push({
        user: "volunteer",
        attended: false
    });

    localStorage.setItem("eventsData", JSON.stringify(events));

    alert(t.registered_success);
    loadEvents();
}
