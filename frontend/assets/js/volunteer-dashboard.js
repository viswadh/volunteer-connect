document.addEventListener("DOMContentLoaded", loadDashboard);

function loadDashboard() {
  console.log("Dashboard loaded");

  const events = JSON.parse(localStorage.getItem("eventsData")) || [];
  const email = localStorage.getItem("userEmail");

  /*if (!email) {
    alert("Please log in to access the dashboard.");
    window.location.href = "login.html";
    return;
  }*/
  const today = new Date().toISOString().split("T")[0];

  let registered = 0;
  let attended = 0;
  let listHTML = "";

  events.forEach((event, eventIndex) => {
    if (!event.volunteers || !Array.isArray(event.volunteers)) return;

    event.volunteers.forEach((volunteer, volIndex) => {
      if (volunteer.email === email) {
        registered++;
        if (volunteer.attended) attended++;

        const canCancel = event.date >= today && !volunteer.attended;

        const currentLang = localStorage.getItem('language') || 'en';
        const t = translations[currentLang];

        listHTML += `
          <div class="card" style="margin-top:10px;text-align:left">
            <strong>${event.name}</strong><br>
            ${t.date || "Date"}: ${event.date}<br>
            ${t.status || "Status"}: ${volunteer.attended ? `${t.attended_status || "Attended"} ✅` : `${t.not_attended_status || "Not Attended"} ❌`}<br>
            ${canCancel
            ? `<button onclick="cancelEvent(${eventIndex}, ${volIndex})"
                    style="margin-top:8px;background:#e74c3c;color:#fff">
                    ${t.cancel || "Cancel"}
                   </button>`
            : `<small style="color:gray">${t.cancellation_closed || "Cancellation Closed"}</small>`
          }
          </div>
        `;
      }
    });
  });

  document.getElementById("registered").innerText = registered;
  document.getElementById("attended").innerText = attended;
  document.getElementById("rating").innerText = Math.min(5, attended);

  document.getElementById("registeredEvents").innerHTML =
    listHTML || `<p>${translations[localStorage.getItem('language') || 'en'].no_events_registered || "No events registered yet"}</p>`;
}

function cancelEvent(eventIndex, volIndex) {
  const events = JSON.parse(localStorage.getItem("eventsData")) || [];
  events[eventIndex].volunteers.splice(volIndex, 1);
  localStorage.setItem("eventsData", JSON.stringify(events));
  loadDashboard();
}
