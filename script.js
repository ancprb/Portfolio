/* ============================================================
   TIMELINE DATA
   Edit this array to add/remove/update timeline milestones.
   Each entry: { date, location, title, description }
   ============================================================ */
const TIMELINE_DATA = [
  {
    date: "September 2025",
    location: "Copenhagen",
    title: "Started MBA in Finance at Copenhagen Business School",
    description: "Began coursework spanning corporate finance, strategy, and digitalization after 5+ years in marketing leadership in Chicago."
  },
  {
    date: "May 2026",
    location: "Copenhagen",
    title: "MBA Strategy Intern, Devote Consulting",
    description: "Developed an AI productization business case and go-to-market strategy for a 100-person life sciences consultancy, including pricing and organizational change assessment."
  },
  {
    date: "September 2026",
    location: "Copenhagen",
    title: "MBA Graduation",
    description: "Completed MBA in Finance at Copenhagen Business School."
  },
  {
    date: "September 16, 2026",
    location: "Chicago",
    title: "Move back to Chicago",
    description: "Returning to Chicago to continue a career in marketing, strategy, and analytics."
  }
];

/* ============================================================
   FLIPBOOK DATA
   Each entry: { containerId, title, pages: [image paths] }
   Add or remove page paths here to change flipbook contents.
   Requires the StPageFlip library (loaded via CDN in index.html).
   ============================================================ */
const FLIPBOOKS = [
  {
    containerId: "flipbook-rente",
    title: "Rente Brand Study",
    pages: [
      "images/rente-1.webp",
      "images/rente-2.webp",
      "images/rente-3.webp",
      "images/rente-4.webp",
      "images/rente-5.webp",
      "images/rente-6.webp",
      "images/rente-7.webp",
      "images/rente-8.webp",
      "images/rente-9.webp",
      "images/rente-10.webp",
      "images/rente-11.webp",
      "images/rente-12.webp"
    ]
  },
  {
    containerId: "flipbook-olivet",
    title: "Olivet Nazarene University Donor Booklet",
    pages: [
      "images/booklet-1.webp",
      "images/booklet-2.webp",
      "images/booklet-3.webp",
      "images/booklet-4.webp",
      "images/booklet-5.webp",
      "images/booklet-6.webp",
      "images/booklet-7.webp",
      "images/booklet-8.webp",
      "images/booklet-9.webp",
      "images/booklet-10.webp",
      "images/booklet-11.webp",
      "images/booklet-12.webp",
      "images/booklet-13.webp"
    ]
  }
];

/* ============================================================
   Renders a single flipbook instance into the given container.
   ============================================================ */
function initFlipbook(containerId, title, pages) {
  const container = document.getElementById(containerId);
  if (!container || typeof St === "undefined") return;

  const pageFlip = new St.PageFlip(container, {
    width: 420,
    height: 560,
    size: "stretch",
    minWidth: 280,
    maxWidth: 900,
    minHeight: 360,
    maxHeight: 1100,
    showCover: true,
    maxShadowOpacity: 0.4,
    useMouseEvents: true
  });

  pageFlip.loadFromImages(pages);
  container.setAttribute("aria-label", title + " flipbook");
}

/* ============================================================
   Renders the Copenhagen-to-Chicago timeline from TIMELINE_DATA.
   ============================================================ */
function renderTimeline() {
  const track = document.getElementById("timelineTrack");
  if (!track) return;

  TIMELINE_DATA.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <span class="timeline-date">${entry.date}</span>
        <span class="timeline-location">${entry.location}</span>
        <h3 class="timeline-title">${entry.title}</h3>
        <p class="timeline-description">${entry.description}</p>
      </div>
    `;

    track.appendChild(item);
  });
}

/* ============================================================
   Mobile nav toggle.
   ============================================================ */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTimeline();
  initNavToggle();
  FLIPBOOKS.forEach((fb) => initFlipbook(fb.containerId, fb.title, fb.pages));
});
