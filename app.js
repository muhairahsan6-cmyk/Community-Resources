const resources = [
  {
    name: "Eastside Community Center",
    category: "Community centers",
    icon: "🏡",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5147, -122.6532],
    badge: "Winter support",
    badgeStyle: "warm",
    description: "A welcoming neighborhood hub with warm gear, hot lunches, and a place to get out of the cold.",
    distance: 0.6,
    address: "532 SE 12th Ave",
    schedule: "Mon–Sat · 9 am–6 pm",
    tag: "Warm space · Meals · All welcome",
    search: "warming shelter winter clothing coat cold community center lunch"
  },
  {
    name: "Sunrise Community Market",
    category: "Food & markets",
    icon: "🥕",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5201, -122.6561],
    badge: "Fresh & local",
    badgeStyle: "",
    description: "A neighborhood market with affordable produce, pantry staples, and locally grown favorites.",
    distance: 0.9,
    address: "814 SE Belmont St",
    schedule: "Tue–Sun · 8 am–7 pm",
    tag: "Groceries · Fresh produce · SNAP",
    search: "food market grocery groceries produce fruits vegetables fresh snap affordable"
  },
  {
    name: "Rose City Job & Skills Hub",
    category: "Jobs & learning",
    icon: "🌱",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5312, -122.6615],
    badge: "Career support",
    badgeStyle: "",
    description: "Friendly, one-on-one help with job searches, résumé building, interview practice, and career training.",
    distance: 1.2,
    address: "1220 NE Martin Luther King Jr Blvd",
    schedule: "Mon–Fri · 9 am–5 pm",
    tag: "Job search · Training · Free",
    search: "jobs job company careers resume interview training employment work"
  },
  {
    name: "Lents Family Learning Center",
    category: "Schools & family",
    icon: "🎒",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.4812, -122.6006],
    badge: "For families",
    badgeStyle: "",
    description: "After-school tutoring, early learning activities, and family support for kids and caregivers.",
    distance: 1.7,
    address: "910 SE 60th Ave",
    schedule: "Mon–Fri · 8 am–5 pm",
    tag: "Schools · After-school · Families",
    search: "school schools child children kids tutoring after school childcare family early learning"
  },
  {
    name: "NeighborShare Food Pantry",
    category: "Food & markets",
    icon: "🧺",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5594, -122.6664],
    badge: "No-cost groceries",
    badgeStyle: "",
    description: "A community-run food pantry where neighbors can pick up groceries and essential pantry items.",
    distance: 2.1,
    address: "1845 N Williams Ave",
    schedule: "Wed & Sat · 10 am–2 pm",
    tag: "Food pantry · Groceries · Free",
    search: "food pantry free groceries meals food bank essentials"
  },
  {
    name: "Bridgeway Community College",
    category: "Jobs & learning",
    icon: "📚",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5163, -122.5872],
    badge: "Learn something new",
    badgeStyle: "",
    description: "Explore practical classes, adult education, and welcoming support for your next learning goal.",
    distance: 2.8,
    address: "7700 SE Division St",
    schedule: "Mon–Fri · 8:30 am–6 pm",
    tag: "Education · Adult learning · Skills",
    search: "college school class adult education learning course skills career"
  },
  {
    name: "Harmony Community School",
    category: "Schools & family",
    icon: "🎒",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5068, -122.6754],
    badge: "Student support",
    badgeStyle: "",
    description: "A welcoming school option for families looking for a supportive, community-minded learning environment.",
    distance: 1.4,
    address: "Central Portland · Sample listing",
    schedule: "Contact school for hours",
    tag: "School · Families · Learning",
    search: "school schools child children kids tutoring family harmony"
  },
  {
    name: "BASIS Academy",
    category: "Schools & family",
    icon: "📘",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
    coordinates: [45.5264, -122.6815],
    badge: "Advanced academics",
    badgeStyle: "",
    description: "A school choice to explore if you are seeking a challenging, college-preparatory academic program.",
    distance: 1.8,
    address: "Northwest Portland · Sample listing",
    schedule: "Contact school for hours",
    tag: "School · College prep · Academics",
    search: "school schools child children kids tutoring family basis advanced academics college prep"
  },
  {
    name: "Portland Winter Welcome",
    category: "Shelters & safety",
    icon: "🧣",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80",
    badge: "Winter shelter",
    badgeStyle: "warm",
    description: "A sample overnight shelter listing for people seeking a warm indoor place; check availability and intake requirements first.",
    distance: 1.1,
    address: "Central Portland · Sample listing",
    schedule: "Seasonal · Confirm hours",
    tag: "Shelter · Warmth · Seasonal",
    search: "winter shelter homeless housing cold warming overnight"
  },
  {
    name: "North Portland Family Shelter",
    category: "Shelters & safety",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    badge: "Family support",
    badgeStyle: "warm",
    description: "A sample family-shelter option to investigate for temporary housing, referrals, and family-centered support.",
    distance: 2.4,
    address: "North Portland · Sample listing",
    schedule: "Contact for availability",
    tag: "Family shelter · Referrals",
    search: "shelter family housing homeless safe temporary"
  },
  {
    name: "Neighborhood Health Access",
    category: "Health & care",
    icon: "🩺",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    badge: "Health services",
    badgeStyle: "",
    description: "A sample community clinic listing for people looking for primary care, health screenings, or help finding a provider.",
    distance: 1.3,
    address: "Southeast Portland · Sample listing",
    schedule: "Call to confirm appointments",
    tag: "Clinic · Primary care · Referrals",
    search: "health clinic doctor medical care dentist community"
  },
  {
    name: "East County Family Clinic",
    category: "Health & care",
    icon: "✚",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
    badge: "Family wellness",
    badgeStyle: "",
    description: "A sample family-health option to explore for wellness visits, care navigation, and family health resources.",
    distance: 2.6,
    address: "East Portland · Sample listing",
    schedule: "Contact for appointments",
    tag: "Family health · Care navigation",
    search: "health clinic family wellness care doctor"
  },
  {
    name: "Belmont Neighborhood Library",
    category: "Libraries & public spaces",
    icon: "📖",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    badge: "Free to explore",
    badgeStyle: "",
    description: "A sample public-library listing for free books, study space, public computers, and community programs.",
    distance: 0.8,
    address: "Southeast Portland · Sample listing",
    schedule: "Check current branch hours",
    tag: "Library · Wi-Fi · Programs",
    search: "library books computer wifi study community free"
  },
  {
    name: "Northside Learning Library",
    category: "Libraries & public spaces",
    icon: "📚",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
    badge: "Study & connect",
    badgeStyle: "",
    description: "A sample library option for quiet study, internet access, homework support, and activities for all ages.",
    distance: 2.2,
    address: "North Portland · Sample listing",
    schedule: "Check current branch hours",
    tag: "Study space · Internet · Youth",
    search: "library study homework internet computer kids youth"
  },
  {
    name: "Lents Youth & Family Center",
    category: "Community centers",
    icon: "🤝",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    badge: "All ages welcome",
    badgeStyle: "",
    description: "A sample community space to explore for youth activities, family events, and connections to local support.",
    distance: 2.5,
    address: "Lents · Sample listing",
    schedule: "Contact for program times",
    tag: "Youth · Families · Activities",
    search: "community center youth kids families activities"
  },
  {
    name: "Portland Pantry Network",
    category: "Food & markets",
    icon: "🥫",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    badge: "Food assistance",
    badgeStyle: "",
    description: "A sample food-assistance listing for people seeking groceries, pantry staples, and information about eligibility.",
    distance: 1.9,
    address: "Central Portland · Sample listing",
    schedule: "Confirm distribution hours",
    tag: "Food pantry · Groceries · Referrals",
    search: "food assistance pantry groceries meals hunger free"
  },
  {
    name: "Rose City Career Workshop",
    category: "Jobs & learning",
    icon: "💼",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
    badge: "Job search help",
    badgeStyle: "",
    description: "A sample employment-support option for résumé feedback, job-search guidance, and interview practice.",
    distance: 1.6,
    address: "Central Portland · Sample listing",
    schedule: "Ask about upcoming sessions",
    tag: "Employment · Résumé · Workshops",
    search: "job employment resume careers interview work training"
  },
  {
    name: "Portland Early Learners",
    category: "Schools & family",
    icon: "🧩",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80",
    badge: "Early learning",
    badgeStyle: "",
    description: "A sample early-learning resource to explore for preschool activities, caregiver information, and child development support.",
    distance: 2.9,
    address: "Portland · Sample listing",
    schedule: "Contact for program details",
    tag: "Preschool · Caregivers · Children",
    search: "school preschool early learning child childcare family"
  }
];

const communityNews = [
  {
    category: "WINTER SUPPORT",
    title: "A warmer welcome this winter",
    summary: "Local community spaces are sharing warm meals, welcoming indoor spaces, and winter support. Check the latest hours before heading out.",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80",
    alt: "A welcoming shelter building in winter",
    link: "Community centers"
  },
  {
    category: "FOOD & NEIGHBORS",
    title: "Fresh food, right around the corner",
    summary: "Find affordable produce, neighborhood markets, and a community pantry offering no-cost grocery support.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    alt: "Fresh fruit and vegetables at a local market",
    link: "Food & markets"
  },
  {
    category: "FAMILIES & LEARNING",
    title: "A little help with the next school day",
    summary: "Explore local learning support and school options, from family-friendly programs to advanced academics.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    alt: "A bright classroom ready for students",
    link: "Schools & family"
  },
  {
    category: "SHELTER & SAFETY",
    title: "Know where to look for a warm place",
    summary: "A sample guide to checking seasonal shelter availability, access requirements, and local referral support.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    alt: "A warm indoor living space",
    link: "Shelters & safety"
  },
  {
    category: "HEALTH & CARE",
    title: "Finding a place to start with care",
    summary: "Explore sample community-clinic options and the kinds of primary-care and referral questions to ask.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    alt: "A healthcare professional reviewing information",
    link: "Health & care"
  },
  {
    category: "LIBRARIES & LEARNING",
    title: "A quiet place to read, study, or connect",
    summary: "Libraries can offer books, internet access, study space, and free activities for neighbors of all ages.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    alt: "Shelves of books in a library",
    link: "Libraries & public spaces"
  },
  {
    category: "JOBS & SKILLS",
    title: "Small steps toward your next opportunity",
    summary: "A sample roundup of résumé help, interview practice, adult classes, and career-support options.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
    alt: "People collaborating at a table",
    link: "Jobs & learning"
  },
  {
    category: "FOOD & NEIGHBORS",
    title: "Where to start when groceries are tight",
    summary: "Look into local pantry hours, grocery programs, and what to bring before visiting a food resource.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    alt: "Groceries being packed into a food donation box",
    link: "Food & markets"
  },
  {
    category: "YOUTH & FAMILIES",
    title: "After-school places to learn and belong",
    summary: "A sample guide to youth activities, homework help, and welcoming places for families to connect.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    alt: "A group of people spending time together outdoors",
    link: "Community centers"
  },
  {
    category: "COMMUNITY SPACES",
    title: "Meet your neighbors close to home",
    summary: "Community centers can be a starting point for local events, family programs, and connections to support.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
    alt: "Neighbors gathering together",
    link: "Community centers"
  }
];

const pinIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 6.7c0 3.5-5 7.6-5 7.6S3 10.2 3 6.7a5 5 0 1 1 10 0Z" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="6.5" r="1.6" stroke="currentColor" stroke-width="1.3"/></svg>';
const clockIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.3"/><path d="M8 4.8V8l2.2 1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
const arrowIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const grid = document.querySelector("#resource-grid");
const searchInput = document.querySelector("#resource-search");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const sortSelect = document.querySelector("#sort-select");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const newsGrid = document.querySelector("#news-grid");
const mapFrame = document.querySelector("#google-map");
let activeCategory = "All resources";

function renderNews() {
  newsGrid.innerHTML = communityNews.map((story) => `
    <article class="news-card">
      <img class="news-image" src="${story.image}" alt="${story.alt}" loading="lazy">
      <div class="news-card-copy">
        <div class="news-category"><span class="live-dot"></span>${story.category}</div>
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
        <button class="news-link" type="button" data-news-category="${story.link}">Explore nearby ${arrowIcon}</button>
      </div>
    </article>
  `).join("");
}

function showView(view) {
  document.querySelectorAll(".page-view").forEach((panel) => {
    panel.hidden = panel.id !== `${view}-view`;
  });
  document.querySelectorAll('[role="tab"][data-view]').forEach((tab) => {
    const selected = tab.dataset.view === view;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
}

function updateMap(query, location) {
  const search = new URL("https://www.google.com/maps");
  search.searchParams.set("q", `${query || "community resources"} near ${location || "Portland, OR"}`);
  search.searchParams.set("output", "embed");
  mapFrame.src = search.toString();
  mapFrame.title = `Google Maps search for ${query || "community resources"} near ${location || "Portland, OR"}`;
}

categoryButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
});

function visibleResources() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = resources.filter((resource) => {
    const categoryMatches = activeCategory === "All resources" || resource.category === activeCategory;
    const searchMatches = !query || `${resource.name} ${resource.category} ${resource.description} ${resource.address} ${resource.tag} ${resource.search}`.toLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });

  if (sortSelect.value === "distance") matches.sort((a, b) => a.distance - b.distance);
  if (sortSelect.value === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
  return matches;
}

function renderResources() {
  const matches = visibleResources();
  resultCount.innerHTML = `Showing <strong>${matches.length}</strong> Portland sample ${matches.length === 1 ? "option" : "options"}`;
  emptyState.hidden = matches.length > 0;
  grid.hidden = matches.length === 0;
  grid.innerHTML = matches.map((resource) => `
    <article class="resource-card">
      <img class="resource-image" src="${resource.image}" alt="" loading="lazy">
      <div class="resource-card-body">
        <div class="card-top">
          <span class="category-icon" aria-hidden="true">${resource.icon}</span>
          <span class="card-badge ${resource.badgeStyle}">${resource.badge}</span>
        </div>
        <h3>${resource.name}</h3>
        <p class="card-description">${resource.description}</p>
        <div class="card-detail">
          <span>${pinIcon}${resource.distance.toFixed(1)} mi · ${resource.address}</span>
          <span>${clockIcon}${resource.schedule}</span>
        </div>
        <div class="card-footer">
          <span class="card-tag">${resource.tag}</span>
          <button class="details-button" type="button" aria-label="Learn more about ${resource.name}" data-resource="${resource.name}">Learn more ${arrowIcon}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function setCategory(category) {
  const button = categoryButtons.find((chip) => chip.dataset.category === category);
  if (button) button.click();
}

document.querySelectorAll('[role="tab"][data-view]').forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});
document.querySelectorAll('button[data-view]:not([role="tab"])').forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const location = document.querySelector("#resource-location").value.trim();
  if (location) {
    document.querySelector("#location-label").textContent = location;
    document.querySelector("#map-location-label").textContent = location;
    document.querySelector("#map-location-input").value = location;
    updateMap(searchInput.value.trim() || "community resources", location);
  }
  renderResources();
});
document.querySelector("#show-map-results").addEventListener("click", () => {
  const location = document.querySelector("#resource-location").value.trim();
  const query = searchInput.value.trim() || "community resources";
  if (!location) return;
  document.querySelector("#location-label").textContent = location;
  document.querySelector("#map-location-label").textContent = location;
  document.querySelector("#map-location-input").value = location;
  document.querySelector("#map-query").value = query;
  updateMap(query, location);
  showView("map");
});
searchInput.addEventListener("input", renderResources);
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderResources();
  });
});
sortSelect.addEventListener("change", renderResources);

document.querySelector("#reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All resources";
  categoryButtons.forEach((button) => {
    const selected = button.dataset.category === activeCategory;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  sortSelect.value = "recommended";
  renderResources();
  searchInput.focus();
});

document.querySelector("#resource-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-resource]");
  if (!button) return;
  const resource = resources.find((item) => item.name === button.dataset.resource);
  if (!resource) return;
  window.alert(`${resource.name}\n\n${resource.description}\n\n${resource.address}\n${resource.schedule}\n\nSample listing — please contact the organization to confirm current details.`);
});

newsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-news-category]");
  if (!button) return;
  showView("resources");
  setCategory(button.dataset.newsCategory);
});

const locationDialog = document.querySelector("#location-dialog");
document.querySelector("#location-button").addEventListener("click", () => {
  document.querySelector("#location-input").value = document.querySelector("#location-label").textContent;
  locationDialog.showModal();
});
document.querySelector("#location-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const location = document.querySelector("#location-input").value.trim();
  if (!location) return;
  document.querySelector("#location-label").textContent = location;
  document.querySelector("#map-location-label").textContent = location;
  document.querySelector("#resource-location").value = location;
  document.querySelector("#map-location-input").value = location;
  updateMap("community resources", location);
  locationDialog.close();
});

document.querySelector("#map-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const location = document.querySelector("#map-location-input").value.trim();
  const query = document.querySelector("#map-query").value.trim();
  if (!location) return;
  document.querySelector("#location-label").textContent = location;
  document.querySelector("#map-location-label").textContent = location;
  document.querySelector("#resource-location").value = location;
  document.querySelector("#location-input").value = location;
  updateMap(query, location);
});

renderNews();
renderResources();