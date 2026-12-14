// ═══════════════════════════════════════════════════════════════════════════════
//  BIOVERSE — APPLICATION LOGIC
//  Interactive India Map, State Distribution Ratios, Filters, AI Simulator & 3D
// ═══════════════════════════════════════════════════════════════════════════════

// ─── STATE MANAGEMENT ───
let currentFilter = {
  habitat: 'all',
  status: 'all',
  search: '',
  sortBy: 'relevance'
};

let activeSpeciesForMap = speciesData[0]; // Default: Bengal Tiger
let activeRegionKey = 'western_ghats';

// ─── 1. INITIALIZATION ───
document.addEventListener('DOMContentLoaded', () => {
  renderSpeciesGrid();
  loadVerifiedSpeciesPhotos();
  updateMapForSpecies(activeSpeciesForMap);
  renderRegionThumbnails();
  setupFilterListeners();
  setupAIUpload();
  initVRDragControls();
});

// Fetch a taxon-matched reference image from iNaturalist. The scientific name
// must match before a photo is used; no generic/possibly-wrong stock photos.
async function loadVerifiedSpeciesPhotos() {
  const queue = [...speciesData];
  const workers = Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const species = queue.shift();
      try {
        const url = `https://api.inaturalist.org/v1/taxa?${new URLSearchParams({ q: species.sci, per_page: '5' })}`;
        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error(`iNaturalist returned ${response.status}`);
        const payload = await response.json();
        const normalize = value => (value || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
        const exact = (payload.results || []).find(t => normalize(t.name) === normalize(species.sci));
        const candidate = exact || (payload.results || []).find(t => normalize(t.name).split(' ').slice(0, 2).join(' ') === normalize(species.sci).split(' ').slice(0, 2).join(' '));
        const photo = candidate && candidate.default_photo;
        if (photo && (photo.medium_url || photo.url)) {
          species.image = (photo.medium_url || photo.url).replace('square.', 'medium.');
          species.gallery = [species.image];
          species.photoAttribution = photo.attribution || 'iNaturalist contributor';
          species.photoSourceUrl = candidate.uri || `https://www.inaturalist.org/taxa/${candidate.id}`;
        }
      } catch (error) {
        console.warn(`Could not load verified photo for ${species.name}:`, error);
      }
      renderSpeciesGrid();
      if (currentProfileSpecies && currentProfileSpecies.id === species.id) {
        const modalImage = document.getElementById('modalMainPhoto');
        if (modalImage && species.image) { modalImage.src = species.image; modalImage.style.display = ''; }
      }
    }
  });
  await Promise.all(workers);
}

// ─── 2. SPECIES GRID RENDERING ───
function getFilteredSpecies() {
  return speciesData.filter(s => {
    // Habitat filter
    if (currentFilter.habitat !== 'all' && s.habitat.toLowerCase() !== currentFilter.habitat.toLowerCase()) {
      return false;
    }
    // Status filter
    if (currentFilter.status !== 'all' && s.statusKey.toUpperCase() !== currentFilter.status.toUpperCase()) {
      return false;
    }
    // Search query
    if (currentFilter.search) {
      const q = currentFilter.search.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchSci = s.sci.toLowerCase().includes(q);
      const matchRegion = s.region.toLowerCase().includes(q);
      const matchHab = s.habitat.toLowerCase().includes(q);
      if (!matchName && !matchSci && !matchRegion && !matchHab) return false;
    }
    return true;
  });
}

function renderSpeciesGrid() {
  const container = document.getElementById('speciesGridContainer');
  let filtered = getFilteredSpecies();

  if (currentFilter.sortBy === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentFilter.sortBy === 'endangered') {
    const priority = { CR: 1, EN: 2, VU: 3, LC: 4 };
    filtered.sort((a, b) => (priority[a.statusKey] || 9) - (priority[b.statusKey] || 9));
  }

  const countElem = document.getElementById('resultsCountText');
  if (countElem) {
    countElem.textContent = `${filtered.length} results`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: #94a3b8;">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 0.75rem; color: #10b981;">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 4px;">No species match your criteria</h4>
        <p style="font-size: 0.85rem;">Try adjusting the habitat or status filters in the left sidebar.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(s => `
    <div class="species-card" onclick="openSpeciesProfile(${s.id})">
      <div class="card-image-box">
        ${s.image ? `<img src="${s.image}" alt="${s.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'species-photo-fallback',textContent:'Photo unavailable'}))">${s.photoAttribution ? `<small class="photo-credit">Photo: ${s.photoAttribution}</small>` : ''}` : `<div class="species-photo-fallback">Finding verified ${s.name} photo…</div>`}
      </div>
      <div class="card-content">
        <h3 class="card-title">${s.name}</h3>
        <p class="card-sci">${s.sci}</p>
        <span class="card-badge badge-${s.statusKey}">${s.status}</span>
      </div>
    </div>
  `).join('');
}

// ─── 3. FILTER EVENTS ───
function setupFilterListeners() {
  // Habitat radios
  document.querySelectorAll('input[name="habitatFilter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFilter.habitat = e.target.value;
      renderSpeciesGrid();
    });
  });

  // Status radios
  document.querySelectorAll('input[name="statusFilter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFilter.status = e.target.value;
      renderSpeciesGrid();
    });
  });

  // Search input
  const searchInput = document.getElementById('speciesSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentFilter.search = e.target.value.trim();
      renderSpeciesGrid();
    });
  }

  // Sort dropdown
  const sortSelect = document.querySelector('.grid-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentFilter.sortBy = e.target.value;
      renderSpeciesGrid();
    });
  }
}

function resetAllFilters() {
  currentFilter = { habitat: 'all', status: 'all', search: '', sortBy: 'relevance' };
  
  const defaultHab = document.querySelector('input[name="habitatFilter"][value="all"]');
  if (defaultHab) defaultHab.checked = true;

  const defaultStat = document.querySelector('input[name="statusFilter"][value="all"]');
  if (defaultStat) defaultStat.checked = true;

  const searchInput = document.getElementById('speciesSearchInput');
  if (searchInput) searchInput.value = '';

  renderSpeciesGrid();
}

// ─── 4. INTERACTIVE INDIA MAP & STATE DISTRIBUTION RATIOS ───
function updateMapForSpecies(species) {
  activeSpeciesForMap = species;

  // 1. Update Map Info Box
  const infoTitle = document.getElementById('mapInfoSpeciesName');
  const infoBadge = document.getElementById('mapInfoSpeciesBadge');
  const infoTagline = document.getElementById('mapInfoTagline');
  const ratioList = document.getElementById('mapRatioList');

  if (infoTitle) infoTitle.textContent = species.name;
  if (infoBadge) {
    infoBadge.textContent = species.status;
    infoBadge.className = `map-info-badge badge-${species.statusKey}`;
  }
  if (infoTagline) {
    infoTagline.textContent = `State distribution ratio & primary sanctuaries in India:`;
  }

  // 2. Render State Distribution Ratios Bars
  if (ratioList && species.stateDistribution) {
    ratioList.innerHTML = species.stateDistribution.map(dist => `
      <div class="ratio-row">
        <div class="ratio-labels">
          <span class="ratio-state-name">${dist.state}</span>
          <span class="ratio-val">${Number.isFinite(dist.ratio) ? `${dist.ratio}%` : 'Habitat'} <span style="font-weight: 400; color: #94a3b8; font-size: 0.7rem;">(${dist.count})</span></span>
        </div>
        ${Number.isFinite(dist.ratio) ? `<div class="ratio-bar-bg"><div class="ratio-bar-fill" style="width:${dist.ratio}%;background:${dist.color};"></div></div>` : ''}
      </div>
    `).join('') + `<p class="data-source-note">${species.distributionSource || 'Locations indicate documented habitat/occurrence only; they are not population percentages.'}</p>`;
  }

  // 3. Render SVG Map Pins
  const pinsGroup = document.getElementById('svgMapPinsGroup');
  if (pinsGroup && species.mapPins) {
    pinsGroup.innerHTML = species.mapPins.map((pin, i) => `
      <g class="map-pinpoint" onclick="handlePinClick('${pin.name}', '${pin.state}', '${pin.density}')">
        <circle cx="${pin.cx}" cy="${pin.cy}" r="14" fill="rgba(16, 185, 129, 0.25)" class="pin-pulse"/>
        <circle cx="${pin.cx}" cy="${pin.cy}" r="6" fill="#10b981" stroke="#041f12" stroke-width="2"/>
        <text x="${pin.cx + 12}" y="${pin.cy + 4}" fill="#ffffff" font-size="11" font-weight="700" font-family="'Plus Jakarta Sans', sans-serif" style="text-shadow: 0 2px 4px rgba(0,0,0,0.8);">${pin.name}</text>
      </g>
    `).join('');
  }
}

function handlePinClick(name, state, density) {
  alert(`📍 Hotspot: ${name} (${state})\nPopulation Density: ${density}\nSpecies: ${activeSpeciesForMap.name}`);
}

// ─── MAP & SATELLITE MODE TOGGLE + ZOOM ───
let currentMapMode = 'map';
let currentMapZoom = 1;

function setMapMode(mode, btnElem) {
  currentMapMode = mode;
  document.querySelectorAll('.map-toggle-btn').forEach(b => b.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');

  const viewport = document.querySelector('.map-viewport-container');
  const svgMap = document.querySelector('.india-svg-map');

  if (mode === 'satellite') {
    viewport.classList.add('satellite-mode');
  } else {
    viewport.classList.remove('satellite-mode');
  }
}

function zoomMap(delta) {
  currentMapZoom = Math.min(Math.max(currentMapZoom + delta, 0.8), 2.2);
  const svgMap = document.querySelector('.india-svg-map');
  if (svgMap) {
    svgMap.style.transform = `scale(${currentMapZoom})`;
    svgMap.style.transformOrigin = 'center center';
  }
}

function resetZoom() {
  currentMapZoom = 1;
  const svgMap = document.querySelector('.india-svg-map');
  if (svgMap) {
    svgMap.style.transform = 'scale(1)';
  }
}

function selectRegionFilter(regionKey, element) {
  activeRegionKey = regionKey;
  
  // Highlight active pill
  document.querySelectorAll('.region-pill-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');

  // Find species belonging to region
  const match = speciesData.find(s => s.regionKey === regionKey) || speciesData[0];
  updateMapForSpecies(match);
}

function handleStateSelect(stateName) {
  if (!stateName) {
    updateMapForSpecies(speciesData[0]);
    return;
  }
  // Filter species that have distribution in this state or map pin in this state
  const found = speciesData.find(s => 
    (s.stateDistribution && s.stateDistribution.some(d => d.state.toLowerCase().includes(stateName.toLowerCase()))) ||
    (s.mapPins && s.mapPins.some(p => p.state.toLowerCase().includes(stateName.toLowerCase())))
  );
  if (found) {
    updateMapForSpecies(found);
  }
}

function renderRegionThumbnails() {
  const container = document.getElementById('mapThumbnailsContainer');
  if (!container) return;

  container.innerHTML = regionsData.slice(0, 4).map(reg => `
    <div class="map-thumb-card" onclick="selectRegionFilter('${reg.key}')">
      <img src="${reg.image}" alt="${reg.name}">
      <div class="map-thumb-overlay">
        <span>${reg.name}</span>
      </div>
    </div>
  `).join('');
}

// ─── 5. SPECIES PROFILE MODAL (Screen 4 in UI) ───
let currentProfileSpecies = speciesData[0];

function openSpeciesProfile(speciesId) {
  const s = speciesData.find(item => item.id === speciesId);
  if (!s) return;
  currentProfileSpecies = s;

  const overlay = document.getElementById('speciesProfileModalOverlay');
  
  // Populate photos
  const modalPhoto = document.getElementById('modalMainPhoto');
  if (s.image) { modalPhoto.src = s.image; modalPhoto.alt = s.name; modalPhoto.style.display = ''; }
  else { modalPhoto.removeAttribute('src'); modalPhoto.alt = `Photo unavailable for ${s.name}`; modalPhoto.style.display = 'none'; }
  const galleryBox = document.getElementById('modalGalleryRow');
  if (galleryBox && s.gallery) {
    galleryBox.innerHTML = s.gallery.map((img, idx) => `
      <div class="profile-gallery-thumb" onclick="swapModalImage('${img}')">
        <img src="${img}" alt="Thumbnail ${idx + 1}">
      </div>
    `).join('');
  }

  // Info Column
  document.getElementById('modalSpeciesName').textContent = s.name;
  document.getElementById('modalSpeciesSci').textContent = s.sci;
  
  const statusBadge = document.getElementById('modalStatusBadge');
  statusBadge.textContent = s.status;
  statusBadge.className = `card-badge badge-${s.statusKey}`;

  document.getElementById('modalHabitatVal').textContent = s.habitat;
  document.getElementById('modalRegionVal').textContent = s.region;
  document.getElementById('modalDietVal').textContent = s.diet;
  document.getElementById('modalLifespanVal').textContent = s.lifespan;
  document.getElementById('modalDesc').textContent = s.desc;

  // Tabs Content
  const tabFacts = document.getElementById('tabContentFacts');
  if (tabFacts && s.facts) {
    tabFacts.innerHTML = `
      <ul style="padding-left: 1.25rem; display: flex; flex-direction: column; gap: 8px;">
        ${s.facts.map(f => `<li>${f}</li>`).join('')}
      </ul>
    `;
  }

  // Right Conservation Card
  document.getElementById('modalPopVal').textContent = s.population;
  let populationSource = document.getElementById('modalPopulationSource');
  if (!populationSource) {
    populationSource = document.createElement('small');
    populationSource.id = 'modalPopulationSource';
    populationSource.style.cssText = 'display:block;color:#94a3b8;font-size:.7rem;margin-top:4px;line-height:1.4';
    document.getElementById('modalPopVal').insertAdjacentElement('afterend', populationSource);
  }
  populationSource.textContent = s.populationSource ? `Source: ${s.populationSource} (${s.populationYear})` : 'A reliable current national population estimate is not available in this demo dataset.';
  const threatsBox = document.getElementById('modalThreatsList');
  if (threatsBox && s.threats) {
    threatsBox.innerHTML = s.threats.map(t => `
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4"/><circle cx="12" cy="17" r="1"/></svg>
        ${t}
      </li>
    `).join('');
  }

  // Official Conservation Registry Link & Button
  const officialLink = document.getElementById('modalOfficialLink');
  if (officialLink) {
    officialLink.href = s.officialUrl || 'https://www.wwfindia.org/';
    const linkText = officialLink.querySelector('span');
    if (linkText) {
      linkText.textContent = s.officialPortalName || 'Official Conservation Registry ↗';
    }
  }

  const helpBtn = document.getElementById('modalHelpBtn');
  if (helpBtn) {
    helpBtn.onclick = () => learnHowToHelp(s.officialUrl);
  }

  // Also sync the map view to this species
  updateMapForSpecies(s);

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function learnHowToHelp(customUrl) {
  const target = customUrl || (currentProfileSpecies && currentProfileSpecies.officialUrl) || 'https://www.wwfindia.org/about_wwf/priority_species/';
  window.open(target, '_blank', 'noopener,noreferrer');
}

function closeSpeciesProfile() {
  const overlay = document.getElementById('speciesProfileModalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function swapModalImage(newSrc) {
  const main = document.getElementById('modalMainPhoto');
  if (main) main.src = newSrc;
}

function switchProfileTab(tabName, btnElem) {
  document.querySelectorAll('.profile-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content-panel').forEach(p => p.style.display = 'none');

  btnElem.classList.add('active');
  const target = document.getElementById(`tabContent${tabName}`);
  if (target) target.style.display = 'block';
}

// ─── 6. AI SPECIES IDENTIFIER (Screen 5 in UI) ───
function setupAIUpload() {
  const uploadArea = document.getElementById('aiDropArea');
  const fileInput = document.getElementById('aiFileInput');

  if (!uploadArea || !fileInput) return;

  uploadArea.addEventListener('click', () => fileInput.click());

  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });

  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
      handleAIFile(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleAIFile(e.target.files[0]);
    }
  });
}

function handleAIFile(file) {
  const resultCard = document.getElementById('aiResultContainer');
  if (!resultCard || !file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    document.getElementById('aiResultImg').src = event.target.result;
    document.getElementById('aiResultName').textContent = 'Image uploaded';
    document.getElementById('aiResultSci').textContent = 'Species recognition model is not connected';
    document.getElementById('aiResultConfidence').textContent = '—';
    const badge = document.getElementById('aiResultBadge');
    badge.textContent = 'Preview only';
    badge.className = 'card-badge';
    const detailsButton = resultCard.querySelector('button');
    if (detailsButton) detailsButton.disabled = true;
    resultCard.style.opacity = '1';
  };
  reader.readAsDataURL(file);
}

function viewAIDetails() {
  const currentSpeciesName = document.getElementById('aiResultName').textContent;
  const match = speciesData.find(s => s.name.toLowerCase() === currentSpeciesName.toLowerCase());
  if (match) {
    openSpeciesProfile(match.id);
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// 7. 3D VIRTUAL HABITAT TOUR (360° PANORAMA CONTROLS)
// ═══════════════════════════════════════════════════════════════════════════════
let vrState = {
  isDragging: false,
  startX: 0,
  currentOffset: 0,
  maxOffset: 1600
};

const vrHabitats = {
  western_ghats: {
    title: "Western Ghats Rainforest Canopy",
    bg: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=2600&q=80",
    hotspots: [
      { top: "45%", left: "35%", label: "🐅 Bengal Tiger Territory", info: "Tiger resting near forest freshwater stream" },
      { top: "30%", left: "65%", label: "🌿 Shola Tree Canopy", info: "Endemic mosses and wild orchids in wet evergreen montane zone" }
    ]
  },
  kaziranga: {
    title: "Kaziranga Elephant Grasslands & Brahmaputra Floodplains",
    bg: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2600&q=80",
    hotspots: [
      { top: "50%", left: "28%", label: "🦏 Great Indian Rhinoceros", info: "Armor-plated grazer foraging tall elephant grass" },
      { top: "40%", left: "70%", label: "🦅 Crested Serpent Eagle", info: "Thermal soaring raptor surveying wet waterbodies" }
    ]
  },
  sundarbans: {
    title: "Sundarbans Tidal Mangrove Estuary",
    bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2600&q=80",
    hotspots: [
      { top: "52%", left: "40%", label: "🐊 Estuarine Saltwater Crocodile", info: "Basking on mudflats during low tide" },
      { top: "38%", left: "68%", label: "🌱 Sundari Pneumatophores", info: "Aerial root system adapted to saline tidal immersion" }
    ]
  }
};

function launch3DExperience() {
  const overlay = document.getElementById('habitat3DModalOverlay');
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function close3DModal() {
  const overlay = document.getElementById('habitat3DModalOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initVRDragControls() {
  const viewport = document.getElementById('vrPanoramaViewport');
  const bg = document.getElementById('vrPanoramaBg');
  if (!viewport || !bg) return;

  const onStart = (clientX) => {
    vrState.isDragging = true;
    vrState.startX = clientX - vrState.currentOffset;
  };

  const onMove = (clientX) => {
    if (!vrState.isDragging) return;
    let newOffset = clientX - vrState.startX;
    if (newOffset > 0) newOffset = 0;
    if (newOffset < -vrState.maxOffset) newOffset = -vrState.maxOffset;
    vrState.currentOffset = newOffset;
    bg.style.transform = `translateX(${vrState.currentOffset}px)`;
  };

  const onEnd = () => {
    vrState.isDragging = false;
  };

  // Mouse listeners
  viewport.addEventListener('mousedown', (e) => onStart(e.clientX));
  window.addEventListener('mousemove', (e) => onMove(e.clientX));
  window.addEventListener('mouseup', onEnd);

  // Touch listeners (mobile/tablet support)
  viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) onStart(e.touches[0].clientX);
  });
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) onMove(e.touches[0].clientX);
  });
  window.addEventListener('touchend', onEnd);
}

function switchVRHabitat(habKey, btnElem) {
  const hab = vrHabitats[habKey];
  if (!hab) return;

  document.querySelectorAll('.vr-hab-btn').forEach(b => b.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');

  const titleElem = document.getElementById('habitatModalTitle');
  if (titleElem) titleElem.textContent = hab.title;

  const bg = document.getElementById('vrPanoramaBg');
  if (bg) {
    bg.style.backgroundImage = `url('${hab.bg}')`;
    vrState.currentOffset = 0;
    bg.style.transform = `translateX(0px)`;
    
    // Populate dynamic hotspots
    bg.innerHTML = hab.hotspots.map(h => `
      <div class="vr-hotspot" style="top: ${h.top}; left: ${h.left};" onclick="showVRHotspotInfo('${h.label}', '${h.info}')">
        <div class="vr-hotspot-dot"></div>
        <div class="vr-hotspot-label">${h.label}</div>
      </div>
    `).join('');
  }
}

function showVRHotspotInfo(title, info) {
  alert(`🌿 360° Hotspot Inspection:\n${title}\n\n${info}`);
}

// ═══════════════════════════════════════════════════════════════════════════════
// 8. NATURALIST AUDIO GUIDES PLAYER (Web Audio + Speech Synthesis)
// ═══════════════════════════════════════════════════════════════════════════════
const audioTracks = [
  {
    title: "Bengal Tiger — Royal Roar of the Forest",
    narrator: "Narrated by Dr. K. Ullas Karanth · Indian Wildlife Institute",
    cover: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=400&q=80",
    speech: "The Royal Bengal Tiger, Panthera tigris tigris, stands as the crowning jewel of Indian biodiversity. With an estimated population of over 3,167, India harbors 75% of the world's wild tigers."
  },
  {
    title: "Snow Leopard — Ghost of the High Himalayas",
    narrator: "Narrated by Dr. Charudutt Mishra · Snow Leopard Trust",
    cover: "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=400&q=80",
    speech: "Roaming the high alpine crags of Ladakh and Himachal Pradesh at 4,000 meters altitude, the Snow Leopard is an elusive apex predator adapted to sub-zero Himalayan ridges."
  },
  {
    title: "Ganges River Dolphin — Bio-Indicator of Holy Waters",
    narrator: "Narrated by Dr. Ravindra Kumar Sinha · Dolphin Specialist Group",
    cover: "https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=400&q=80",
    speech: "India's National Aquatic Animal, the Gangetic River Dolphin, is a blind freshwater cetacean navigating the Ganga and Brahmaputra rivers solely through ultrasonic sonar."
  },
  {
    title: "Great Indian Bustard — Sovereign of the Thar Desert",
    narrator: "Narrated by Dr. Asad Rahmani · Bombay Natural History Society",
    cover: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80",
    speech: "With fewer than 140 individuals surviving on Earth, the Great Indian Bustard represents one of the most urgent wildlife conservation frontiers across Rajasthan's desert grasslands."
  },
  {
    title: "Nilgiri Tahr — Crags of the Western Ghats",
    narrator: "Narrated by Dr. P.S. Easa · Kerala Forest Research Institute",
    cover: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=400&q=80",
    speech: "The Nilgiri Tahr is an endangered mountain ungulate endemic to the high-altitude Shola grasslands of the Western Ghats in Kerala and Tamil Nadu."
  }
];

let currentAudioIndex = 0;
let isAudioPlaying = false;

function playAudioGuide() {
  const overlay = document.getElementById('audioGuideModalOverlay');
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateAudioTrackUI();
  }
}

function closeAudioModal() {
  const overlay = document.getElementById('audioGuideModalOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (isAudioPlaying) {
    toggleAudioPlay();
  }
}

function updateAudioTrackUI() {
  const track = audioTracks[currentAudioIndex];
  document.getElementById('audioTrackTitle').textContent = track.title;
  document.getElementById('audioTrackNarrator').textContent = track.narrator;
  document.getElementById('audioCoverImg').src = track.cover;

  document.querySelectorAll('.playlist-item').forEach((item, idx) => {
    if (idx === currentAudioIndex) item.classList.add('active');
    else item.classList.remove('active');
  });
}

function toggleAudioPlay() {
  const playBtn = document.getElementById('audioPlayBtn');
  const waveform = document.getElementById('audioWaveform');
  const statusText = document.getElementById('audioStatusText');

  if (!isAudioPlaying) {
    isAudioPlaying = true;
    playBtn.textContent = '⏸';
    waveform.classList.add('playing');
    statusText.textContent = `🔊 Playing: ${audioTracks[currentAudioIndex].title}`;

    // Naturalist Narration via Web Speech API
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(audioTracks[currentAudioIndex].speech);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onend = () => {
        if (isAudioPlaying) toggleAudioPlay();
      };
      window.speechSynthesis.speak(utterance);
    }
  } else {
    isAudioPlaying = false;
    playBtn.textContent = '▶';
    waveform.classList.remove('playing');
    statusText.textContent = '⏸ Audio Paused';
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

function nextAudioTrack() {
  currentAudioIndex = (currentAudioIndex + 1) % audioTracks.length;
  updateAudioTrackUI();
  if (isAudioPlaying) {
    isAudioPlaying = false;
    toggleAudioPlay();
  }
}

function prevAudioTrack() {
  currentAudioIndex = (currentAudioIndex - 1 + audioTracks.length) % audioTracks.length;
  updateAudioTrackUI();
  if (isAudioPlaying) {
    isAudioPlaying = false;
    toggleAudioPlay();
  }
}

function playTrackIndex(idx) {
  currentAudioIndex = idx;
  updateAudioTrackUI();
  if (!isAudioPlaying) {
    toggleAudioPlay();
  } else {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    isAudioPlaying = false;
    toggleAudioPlay();
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// 9. AR (AUGMENTED REALITY) 3D SCANNER ENGINE
// ═══════════════════════════════════════════════════════════════════════════════
let arRotationAngle = 0;

function triggerARMode() {
  const overlay = document.getElementById('arScannerModalOverlay');
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    arRotationAngle = 0;
    const holo = document.getElementById('arModelHolo');
    if (holo) holo.style.transform = 'rotateY(0deg)';
  }
}

function closeARModal() {
  const overlay = document.getElementById('arScannerModalOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function rotateARModel() {
  arRotationAngle = (arRotationAngle + 45) % 360;
  const holo = document.getElementById('arModelHolo');
  if (holo) {
    holo.style.transform = `rotateY(${arRotationAngle}deg) scale(1.05)`;
    setTimeout(() => {
      holo.style.transform = `rotateY(${arRotationAngle}deg) scale(1)`;
    }, 250);
  }
}
