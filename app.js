const DEFAULT_LOCATION = "Portland, OR";
const RESOURCE_RADIUS = 8047;
const RESOURCE_PAGE_SIZE = 24;
const NEWS_MAX_AGE_DAYS = 30;
const NEWS_PROXY = "https://api.rss2json.com/v1/api.json";
const NOMINATIM_ENDPOINT = "https://nominatim.openstreetmap.org/search";
const RESOURCE_SEARCH_TERMS = {
  "All resources": ["school", "library", "food bank", "grocery store", "shelter", "community center", "church", "clinic", "employment agency"],
  "Community & faith": ["community center", "church", "community centre", "place of worship"],
  "Food support": ["food bank", "food pantry", "grocery store", "supermarket", "food market"],
  "Schools & learning": ["school", "college", "kindergarten"],
  "Jobs & support": ["employment agency", "job center", "charity"],
  "Shelters & safety": ["shelter", "homeless shelter"],
  "Health & care": ["clinic", "health center", "pharmacy"],
  "Libraries & public spaces": ["library"]
};
const categoryPhotos = {
  "Community & faith": "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
  "Food support": "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  "Schools & learning": "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  "Jobs & support": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
  "Shelters & safety": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80",
  "Health & care": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  "Libraries & public spaces": "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
  "Other local services": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
};
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const resourceGrid = document.querySelector("#resource-grid");
const searchInput = document.querySelector("#resource-search");
const resultCount = document.querySelector("#result-count");
const resourceStatus = document.querySelector("#resource-status");
const resourceEmptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more-resources");
const newsGrid = document.querySelector("#news-grid");
const newsStatus = document.querySelector("#news-status");
const newsProviderLink = document.querySelector("#news-provider-link");
const locationDialog = document.querySelector("#location-dialog");
let resources = [];
let currentLocation = DEFAULT_LOCATION;
let activeCategory = "All resources";
let visibleCount = RESOURCE_PAGE_SIZE;
let resourceRequestId = 0;
let newsRequestId = 0;
let nominatimQueue = Promise.resolve();
let lastNominatimRequestAt = 0;
const geocodeCache = new Map();
const resourceCache = new Map();

const pinIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 6.7c0 3.5-5 7.6-5 7.6S3 10.2 3 6.7a5 5 0 1 1 10 0Z" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="6.5" r="1.6" stroke="currentColor" stroke-width="1.3"/></svg>';
const arrowIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const trimmed = value.trim();
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function nominatimRequest(params) {
  const task = nominatimQueue.then(async () => {
    const wait = Math.max(0, 1100 - (Date.now() - lastNominatimRequestAt));
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
    const response = await fetch(`${NOMINATIM_ENDPOINT}?${params}`, {
      signal: AbortSignal.timeout(15000)
    });
    lastNominatimRequestAt = Date.now();
    if (!response.ok) throw new Error(`OpenStreetMap search returned ${response.status}.`);
    return response.json();
  });
  nominatimQueue = task.then(() => undefined, () => undefined);
  return task;
}

function getLocationCoordinates(query) {
  const key = query.toLowerCase();
  if (geocodeCache.has(key)) return Promise.resolve(geocodeCache.get(key));
  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "1",
    countrycodes: "us"
  });
  return nominatimRequest(params).then((results) => {
    if (!Array.isArray(results)) throw new Error("OpenStreetMap returned an invalid location result.");
    if (!results.length) throw new Error(`No US city or ZIP code matched “${query}”.`);
    const location = {
      lat: Number(results[0].lat),
      lon: Number(results[0].lon),
      label: results[0].display_name.split(",").slice(0, 2).join(",")
    };
    if (!Number.isFinite(location.lat) || !Number.isFinite(location.lon)) {
      throw new Error("The location service returned invalid coordinates.");
    }
    geocodeCache.set(key, location);
    return location;
  });
}

function resourceViewbox(center) {
  const latitudeRadius = RESOURCE_RADIUS / 111320;
  const longitudeRadius = latitudeRadius / Math.max(Math.cos(center.lat * Math.PI / 180), 0.1);
  return [
    center.lon - longitudeRadius,
    center.lat + latitudeRadius,
    center.lon + longitudeRadius,
    center.lat - latitudeRadius
  ].join(",");
}

async function fetchResourceResults(location, searchTerm, center) {
  const cacheKey = `${location.toLowerCase()}|${searchTerm.toLowerCase()}`;
  if (resourceCache.has(cacheKey)) return resourceCache.get(cacheKey);
  const params = new URLSearchParams({
    q: `${searchTerm} near ${location}`,
    format: "jsonv2",
    limit: "40",
    addressdetails: "1",
    extratags: "1",
    namedetails: "1",
    countrycodes: "us",
    viewbox: resourceViewbox(center),
    bounded: "1"
  });
  const results = await nominatimRequest(params);
  if (!Array.isArray(results)) throw new Error("OpenStreetMap returned an invalid place list.");
  resourceCache.set(cacheKey, results);
  return results;
}

function distanceMiles(a, b) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const latDelta = radians(b.lat - a.lat);
  const lonDelta = radians(b.lon - a.lon);
  const arc = Math.sin(latDelta / 2) ** 2
    + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(lonDelta / 2) ** 2;
  return 3958.8 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
}

function resourceCategory(tags) {
  const type = tags.amenity || tags.office || tags.leisure || tags.social_facility || tags.shop || "";
  if (/shelter|homeless|women_shelter/.test(`${type} ${tags.social_facility || ""}`) || tags.emergency === "shelter") return "Shelters & safety";
  if (/food|supermarket|grocery|convenience|market|bakery/.test(`${type} ${tags.social_facility || ""}`)) return "Food support";
  if (/school|college|university|kindergarten|childcare/.test(type)) return "Schools & learning";
  if (/library/.test(type)) return "Libraries & public spaces";
  if (/clinic|hospital|doctors|dentist|pharmacy/.test(type)) return "Health & care";
  if (/employment_agency|charity/.test(type)) return "Jobs & support";
  if (/place_of_worship|community_centre|social_facility/.test(type)) return "Community & faith";
  return "Other local services";
}

function typeLabel(tags) {
  const type = tags.amenity || tags.office || tags.leisure || tags.social_facility || tags.shop || "community service";
  return type.replaceAll("_", " ");
}

function resourceAddress(tags) {
  const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  return [street, tags["addr:suburb"] || tags["addr:city"] || tags["addr:postcode"]].filter(Boolean).join(", ")
    || tags["addr:full"] || "";
}

function resourceDescription(resource) {
  const benefits = {
    "Community & faith": "community connection, faith-based gatherings, or local support; offerings vary by organization",
    "Food support": "food shopping, food assistance, or food-related services",
    "Schools & learning": "schooling, early learning, or educational programs",
    "Jobs & support": "employment assistance or charitable support",
    "Shelters & safety": "shelter, safety, or social support",
    "Health & care": "healthcare or related services",
    "Libraries & public spaces": "books, learning, public space, or library services",
    "Other local services": `${resource.type} services`
  };
  const facts = [];
  const expectedDetails = {
    school: "Ask about grade levels, enrollment, and admissions.",
    college: "Ask about courses, entry requirements, and student support.",
    university: "Ask about programs, admissions, and student services.",
    kindergarten: "Ask about age ranges, enrollment, and program hours.",
    childcare: "Ask about ages served, availability, and licensing.",
    library: "Ask about public access, borrowing, computers, and program hours.",
    food_bank: "Ask about distribution times, eligibility, and what to bring.",
    shelter: "Ask about intake, availability, eligibility, and check-in hours before traveling.",
    clinic: "Ask which services are offered, whether appointments are needed, and what they cost.",
    doctors: "Ask about appointment availability, accepted coverage, and services.",
    hospital: "Confirm the department and care service you need before visiting.",
    dentist: "Ask about appointment availability, accepted coverage, and services.",
    pharmacy: "Ask about prescription services and pharmacy hours.",
    employment_agency: "Ask about job-search services, appointments, eligibility, and any fees.",
    charity: "Ask what support is available, who is eligible, and whether an appointment is needed.",
    place_of_worship: "Ask about gathering times and community programs; offerings vary by congregation.",
    community_centre: "Ask about current programs, public access, and registration requirements.",
    food_market: "Ask what food is available, how to shop there, and which payment options are accepted.",
    grocery_store: "Expect grocery shopping; check current hours and payment options.",
    supermarket: "Expect grocery shopping; check current hours and payment options.",
    grocery: "Expect grocery shopping; check current hours and payment options."
  };
  if (resource.tags.opening_hours) facts.push(`Listed hours: ${resource.tags.opening_hours}.`);
  else facts.push("Hours are not listed; contact the organization before visiting.");
  if (resource.tags.wheelchair === "yes") facts.push("The map record marks wheelchair access.");
  if (resource.tags.fee === "no") facts.push("The map record indicates no fee.");
  const followUp = expectedDetails[resource.type.replaceAll(" ", "_")] || "Ask which services are available and whether eligibility or an appointment is required.";
  return `<p class="card-description"><strong>Useful for:</strong> ${escapeHtml(benefits[resource.category])}.</p>
    <p class="card-expect"><strong>What to expect:</strong> OpenStreetMap classifies this place as a ${escapeHtml(resource.type)}. ${escapeHtml(followUp)} ${escapeHtml(facts.join(" "))} Confirm details with the organization.</p>`;
}

function resourceImage(tags, category) {
  if (tags.image) {
    const imageUrl = safeHttpUrl(tags.image);
    if (imageUrl) return { url: imageUrl, illustrative: false };
  }
  if (tags.wikimedia_commons) {
    const file = tags.wikimedia_commons.replace(/^File:/i, "").trim();
    if (file) return {
      url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`,
      illustrative: false
    };
  }
  return { url: categoryPhotos[category] || categoryPhotos["Other local services"], illustrative: true };
}

function normalizeResource(element, center) {
  const extra = element.extratags || {};
  const type = element.type || "community service";
  const tags = { ...extra, name: element.name || element.namedetails?.name || "" };
  if (element.class === "amenity") tags.amenity = type;
  else if (element.class === "office") tags.office = type;
  else if (element.class === "leisure") tags.leisure = type;
  else if (element.class === "shop") tags.shop = type;
  else if (element.class === "social_facility") tags.social_facility = type;
  if (element.address) {
    tags["addr:housenumber"] = element.address.house_number || "";
    tags["addr:street"] = element.address.road || "";
    tags["addr:suburb"] = element.address.suburb || element.address.neighbourhood || "";
    tags["addr:city"] = element.address.city || element.address.town || element.address.village || "";
    tags["addr:postcode"] = element.address.postcode || "";
  }
  const coordinates = { lat: Number(element.lat), lon: Number(element.lon) };
  if (!tags.name || !Number.isFinite(coordinates.lat) || !Number.isFinite(coordinates.lon)) return null;
  const category = resourceCategory(tags);
  const image = resourceImage(tags, category);
  const website = safeHttpUrl(tags.website || tags["contact:website"]);
  const phone = tags.phone || tags["contact:phone"];
  const featureId = element.osm_id || element.place_id || `${coordinates.lat}-${coordinates.lon}-${tags.name}`;
  return {
    id: `${element.osm_type || "place"}-${featureId}`,
    name: tags.name,
    category,
    type: typeLabel(tags),
    tags,
    image,
    website,
    phone,
    address: resourceAddress(tags),
    distance: distanceMiles(center, coordinates),
    searchText: `${tags.name} ${category} ${typeLabel(tags)} ${Object.values(tags).join(" ")}`.toLowerCase()
  };
}

async function loadResources(query = currentLocation, searchTerm = "") {
  const requestId = ++resourceRequestId;
  const status = document.querySelector("#resource-status");
  status.textContent = `Finding mapped places near ${query}…`;
  resultCount.textContent = "";
  resourceGrid.innerHTML = "";
  resourceEmptyState.hidden = true;
  showMoreButton.hidden = true;
  try {
    const center = await getLocationCoordinates(query);
    const normalizedSearch = searchTerm.toLowerCase();
    const searchTerms = /food|grocery|pantry|market/.test(normalizedSearch)
      ? RESOURCE_SEARCH_TERMS["Food support"]
      : /shelter|homeless|warming/.test(normalizedSearch)
        ? RESOURCE_SEARCH_TERMS["Shelters & safety"]
        : [searchTerm];
    const terms = searchTerm
      ? [...new Set(searchTerms.filter(Boolean))]
      : (RESOURCE_SEARCH_TERMS[activeCategory] || RESOURCE_SEARCH_TERMS["All resources"]);
    const elements = [];
    let failedTerms = 0;
    let consecutiveFailures = 0;
    for (const [index, term] of terms.entries()) {
      if (requestId !== resourceRequestId) return;
      status.textContent = `Searching ${term} near ${query} (${index + 1} of ${terms.length})…`;
      try {
        elements.push(...await fetchResourceResults(query, term, center));
        consecutiveFailures = 0;
      } catch {
        failedTerms += 1;
        consecutiveFailures += 1;
        if (consecutiveFailures === 2) break;
      }
    }
    if (requestId !== resourceRequestId) return;
    resources = elements
      .map((element) => normalizeResource(element, center))
      .filter(Boolean)
      .filter((resource) => resource.distance <= RESOURCE_RADIUS / 1609.344)
      .filter((resource, index, list) => list.findIndex((other) => other.id === resource.id) === index);
    if (!resources.length && failedTerms > 0) {
      throw new Error("OpenStreetMap could not load nearby places. Please try again or search Google Maps.");
    }
    currentLocation = query;
    status.textContent = `${resources.length} mapped places found within 5 miles of ${center.label}.${failedTerms ? " Some category searches were unavailable." : ""} Coverage varies by area.`;
    renderResources();
  } catch (error) {
    if (requestId !== resourceRequestId) return;
    resources = [];
    status.textContent = `${error.message} You can still search Google Maps for nearby places.`;
    resourceGrid.innerHTML = "";
    resourceEmptyState.hidden = false;
    resultCount.textContent = "";
    showMoreButton.hidden = true;
  }
}

function visibleResources() {
  const query = searchInput.value.trim().toLowerCase();
  let matches = resources.filter((resource) => {
    const categoryMatches = activeCategory === "All resources" || resource.category === activeCategory;
    const searchMatches = !query || resource.searchText.includes(query);
    return categoryMatches && searchMatches;
  });
  if (document.querySelector("#sort-select").value === "name") {
    matches = matches.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    matches = matches.sort((a, b) => a.distance - b.distance);
  }
  return matches;
}

function renderResources() {
  const matches = visibleResources();
  const visible = matches.slice(0, visibleCount);
  resultCount.innerHTML = `Showing <strong>${visible.length}</strong> of ${matches.length} mapped places`;
  resourceEmptyState.hidden = matches.length > 0;
  resourceGrid.hidden = matches.length === 0;
  showMoreButton.hidden = visible.length >= matches.length;
  showMoreButton.textContent = `Show more places (${matches.length - visible.length} left)`;
  resourceGrid.innerHTML = visible.map((resource) => {
    const contact = resource.website
      ? `<a class="resource-contact" href="${escapeHtml(resource.website)}" target="_blank" rel="noopener noreferrer">Organization website ${arrowIcon}</a>`
      : resource.phone ? `<a class="resource-contact" href="tel:${escapeHtml(resource.phone)}">Call ${escapeHtml(resource.phone)}</a>` : "";
    return `
      <article class="resource-card">
        <img class="resource-image" src="${escapeHtml(resource.image.url)}" data-illustrative="${resource.image.illustrative}" data-fallback="${escapeHtml(categoryPhotos[resource.category] || categoryPhotos["Other local services"])}" alt="${resource.image.illustrative ? "Illustrative photo for" : "Photo for"} ${escapeHtml(resource.name)}" loading="lazy" referrerpolicy="no-referrer">
        <div class="resource-card-body">
          <div class="card-top">
            <span class="card-badge">${escapeHtml(resource.category)}</span>
            <span class="photo-note" ${resource.image.illustrative ? "" : "hidden"}>Illustrative photo</span>
          </div>
          <h3>${escapeHtml(resource.name)}</h3>
          ${resourceDescription(resource)}
          <div class="card-detail"><span>${pinIcon}${resource.distance.toFixed(1)} mi · ${escapeHtml(resource.address || "Address not listed")}</span></div>
          ${contact}
        </div>
      </article>`;
  }).join("");
  resourceGrid.querySelectorAll(".resource-image").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.dataset.illustrative === "true") return;
      image.dataset.illustrative = "true";
      image.src = image.dataset.fallback;
      image.alt = `Illustrative photo for ${image.closest(".resource-card").querySelector("h3").textContent}`;
      image.closest(".resource-card").querySelector(".photo-note").hidden = false;
    }, { once: true });
  });
}

function newsQueryUrl(location, phrase) {
  const date = new Date(Date.now() - NEWS_MAX_AGE_DAYS * 86400000).toISOString().slice(0, 10);
  const googleFeed = new URL("https://news.google.com/rss/search");
  googleFeed.searchParams.set("q", `"${location}" ${phrase} after:${date}`);
  googleFeed.searchParams.set("hl", "en-US");
  googleFeed.searchParams.set("gl", "US");
  googleFeed.searchParams.set("ceid", "US:en");
  const proxy = new URL(NEWS_PROXY);
  proxy.searchParams.set("rss_url", googleFeed.toString());
  return proxy;
}

function plainText(html = "") {
  const documentFragment = new DOMParser().parseFromString(html, "text/html");
  return (documentFragment.body.textContent || "").replace(/\s+/g, " ").trim();
}

function newsSource(item) {
  const description = plainText(item.description || "");
  const match = `${item.title || ""} ${description}`.match(/(?:\s-\s|\s{2,})([^-–—]+)$/);
  return (item.author || match?.[1] || "News publisher").trim();
}

function newsSummary(item, source) {
  const description = plainText(item.description || "");
  const title = (item.title || "").trim();
  return description.replace(title, "").replace(source, "").trim() || "Open the publisher’s report for the full story.";
}

async function fetchNewsFeed(location, phrase) {
  const response = await fetch(newsQueryUrl(location, phrase));
  if (!response.ok) throw new Error(`News provider returned ${response.status}.`);
  const feed = await response.json();
  if (feed.status !== "ok" || !Array.isArray(feed.items)) {
    throw new Error(feed.message || "News provider returned an invalid feed.");
  }
  return feed.items;
}

async function loadNews(location = currentLocation) {
  const requestId = ++newsRequestId;
  newsStatus.textContent = `Searching recent news near ${location}…`;
  newsGrid.innerHTML = "";
  newsProviderLink.hidden = false;
  const providerSearch = new URL("https://news.google.com/search");
  providerSearch.searchParams.set("q", `"${location}" community`);
  providerSearch.searchParams.set("hl", "en-US");
  providerSearch.searchParams.set("gl", "US");
  providerSearch.searchParams.set("ceid", "US:en");
  newsProviderLink.href = providerSearch.toString();
  const searches = [
    "community OR neighborhood OR local",
    "shelter OR warming center OR food pantry",
    "fundraiser OR church OR school OR library"
  ];
  const results = await Promise.allSettled(searches.map((phrase) => fetchNewsFeed(location, phrase)));
  if (requestId !== newsRequestId) return;
  const failedSearches = results.filter((result) => result.status === "rejected").length;
  const cutoff = Date.now() - NEWS_MAX_AGE_DAYS * 86400000;
  const stories = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value)
    .map((item) => ({ ...item, date: new Date(item.pubDate) }))
    .filter((item) => item.title && safeHttpUrl(item.link) && Number.isFinite(item.date.getTime()) && item.date.getTime() >= cutoff && item.date.getTime() <= Date.now() + 86400000)
    .sort((a, b) => b.date - a.date)
    .filter((item, index, list) => list.findIndex((other) => other.link === item.link) === index)
    .slice(0, 30);
  if (!stories.length) {
    newsStatus.textContent = failedSearches === searches.length
      ? "Recent news could not be loaded. Try Google News directly using the link below."
      : `No headlines from the last 30 days were found for ${location}. Try a nearby city or ZIP.`;
    return;
  }
  newsStatus.textContent = `Showing ${stories.length} recent headlines for ${location} from Google News.${failedSearches ? " Some searches did not load." : ""}`;
  newsGrid.innerHTML = stories.map((item) => {
    const source = newsSource(item);
    return `
      <article class="news-card">
        <div class="news-category"><span class="live-dot"></span>${escapeHtml(source)}</div>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="news-date">${escapeHtml(new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(item.date))}</p>
        <p>${escapeHtml(newsSummary(item, source))}</p>
        <a class="news-link" href="${escapeHtml(safeHttpUrl(item.link))}" target="_blank" rel="noopener noreferrer">Read the report ${arrowIcon}</a>
      </article>`;
  }).join("");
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
  search.searchParams.set("q", `${query || "community resources"} near ${location || DEFAULT_LOCATION}`);
  search.searchParams.set("output", "embed");
  const mapFrame = document.querySelector("#google-map");
  mapFrame.src = search.toString();
  mapFrame.title = `Google Maps search for ${query || "community resources"} near ${location || DEFAULT_LOCATION}`;
}

function updateLocationLabels(location) {
  currentLocation = location;
  document.querySelector("#location-label").textContent = location;
  document.querySelector("#news-location-label").textContent = location;
  document.querySelector("#map-location-label").textContent = location;
  document.querySelector("#resource-location").value = location;
  document.querySelector("#map-location-input").value = location;
  document.querySelector("#location-input").value = location;
}

function setCategory(category) {
  const button = categoryButtons.find((chip) => chip.dataset.category === category);
  if (button) button.click();
}

categoryButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    visibleCount = RESOURCE_PAGE_SIZE;
    categoryButtons.forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    loadResources(currentLocation);
  });
});

document.querySelectorAll('[role="tab"][data-view]').forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});
document.querySelector("#search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const location = document.querySelector("#resource-location").value.trim();
  const query = searchInput.value.trim();
  if (!location) return;
  const locationChanged = location.toLowerCase() !== currentLocation.toLowerCase();
  updateLocationLabels(location);
  updateMap(query || "community resources", location);
  visibleCount = RESOURCE_PAGE_SIZE;
  if (locationChanged) {
    await Promise.all([loadNews(location), loadResources(location, query)]);
  } else {
    await loadResources(location, query);
  }
  renderResources();
});
searchInput.addEventListener("input", () => {
  visibleCount = RESOURCE_PAGE_SIZE;
  renderResources();
});
document.querySelector("#sort-select").addEventListener("change", renderResources);
showMoreButton.addEventListener("click", () => {
  visibleCount += RESOURCE_PAGE_SIZE;
  renderResources();
});
document.querySelector("#reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All resources";
  visibleCount = RESOURCE_PAGE_SIZE;
  categoryButtons.forEach((button) => {
    const selected = button.dataset.category === activeCategory;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  loadResources(currentLocation);
  searchInput.focus();
});
document.querySelector("#show-map-results").addEventListener("click", () => {
  const location = document.querySelector("#resource-location").value.trim();
  const query = searchInput.value.trim() || "community resources";
  const locationChanged = location.toLowerCase() !== currentLocation.toLowerCase();
  updateMap(query, location);
  document.querySelector("#map-query").value = query;
  updateLocationLabels(location);
  showView("map");
  if (locationChanged) {
    loadNews(location);
    loadResources(location);
  }
});
document.querySelector("#refresh-news").addEventListener("click", () => loadNews(currentLocation));
document.querySelector("#location-button").addEventListener("click", () => {
  document.querySelector("#location-input").value = currentLocation;
  locationDialog.showModal();
});
document.querySelector("#location-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const location = document.querySelector("#location-input").value.trim();
  if (!location) return;
  updateLocationLabels(location);
  updateMap("community resources", location);
  locationDialog.close();
  await Promise.all([loadNews(location), loadResources(location)]);
});
document.querySelector("#map-search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const location = document.querySelector("#map-location-input").value.trim();
  const query = document.querySelector("#map-query").value.trim();
  if (!location) return;
  const locationChanged = location.toLowerCase() !== currentLocation.toLowerCase();
  updateLocationLabels(location);
  updateMap(query, location);
  if (locationChanged) {
    await Promise.all([loadNews(location), loadResources(location)]);
  }
});

updateLocationLabels(DEFAULT_LOCATION);
updateMap("community resources", DEFAULT_LOCATION);
loadNews(DEFAULT_LOCATION);
loadResources(DEFAULT_LOCATION);
