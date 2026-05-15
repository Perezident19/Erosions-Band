// To update show dates later:
// 1. Copy one event block below
// 2. Change the month, day, title, venue, location, and note
// 3. Save this file and upload it to GitHub again
const events = [
  {
    month: "JUN",
    day: "06",
    title: "Heavy Friday Placeholder",
    venue: "Venue TBA",
    location: "Freeport, IL",
    note: "Replace with a confirmed Erosions show, support slot, or ticket note."
  },
  {
    month: "JUN",
    day: "14",
    title: "Fuzz Rock Night",
    venue: "Venue TBA",
    location: "Northern Illinois",
    note: "Use this for stoner, doom, punk, metal, or garage-heavy bills."
  },
  {
    month: "JUN",
    day: "21",
    title: "Private Event Booking",
    venue: "Regional Show",
    location: "Midwest",
    note: "Placeholder for a regional support slot or out-of-town date."
  },
  {
    month: "JUN",
    day: "28",
    title: "Harvest Session Spotlight",
    venue: "TBA",
    location: "Illinois",
    note: "Highlight a release show, Bandcamp push, or featured original set."
  }
];

const eventsList = document.getElementById("events-list");

if (eventsList) {
  eventsList.innerHTML = events
    .map(
      (event) => `
        <article class="event-card">
          <div class="event-date">
            <span>${event.month}</span>
            <strong>${event.day}</strong>
          </div>
          <div class="event-meta">
            <h3>${event.title}</h3>
            <p><strong>${event.venue}</strong> - ${event.location}</p>
            <p>${event.note}</p>
          </div>
          <a class="button button-secondary" href="booking.html">Inquire</a>
        </article>
      `
    )
    .join("");
}
