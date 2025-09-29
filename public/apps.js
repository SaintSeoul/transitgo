/* global window, L */
(function () {
  const center = [10.6740, 122.9545]; // Bacolod Public Plaza (accurate center)
  const map = L.map('map', { zoomControl: true }).setView(center, 14);

  // Base layer (OpenStreetMap optimized for Philippines)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors | TransitGo Bacolod Routes'
  }).addTo(map);

  // Add Bacolod City boundary for context
  const bacolodBounds = L.rectangle([
    [10.6200, 122.9000], // SW corner
    [10.7200, 123.0000]  // NE corner
  ], {
    color: '#10B981',
    weight: 2,
    opacity: 0.3,
    fillOpacity: 0.05
  }).addTo(map);

  // Build enhanced Leaflet layers from ROUTES
  const routeLayers = new Map();
  const routes = (window.ROUTES && window.ROUTES.features) || [];

  routes.forEach((feature) => {
    const props = feature.properties || {};
    const name = props.name || 'Route';
    const color = props.color || '#ef4444';
    const fare = props.fare || 'N/A';
    const frequency = props.frequency || 'N/A';
    const hours = props.hours || 'N/A';
    const description = props.description || '';

    const layer = L.geoJSON(feature, {
      style: () => ({ 
        color, 
        weight: 5, 
        opacity: 0.9,
        smoothFactor: 2
      })
    }).bindPopup(`
      <div style="font-family: system-ui; padding: 10px; min-width: 200px;">
        <h3 style="margin: 0 0 8px 0; color: ${color}; font-size: 16px;">${name}</h3>
        <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">${description}</p>
        <div style="display: grid; gap: 4px; font-size: 12px;">
          <div><strong>Fare:</strong> <span style="color: ${color}; font-weight: bold;">${fare}</span></div>
          <div><strong>Frequency:</strong> ${frequency}</div>
          <div><strong>Hours:</strong> ${hours}</div>
        </div>
      </div>
    `);

    routeLayers.set(name, { layer, props });
    layer.addTo(map); // show by default
  });

  // Enhanced sidebar UI
  const list = document.getElementById('route-list');
  const showAllBtn = document.getElementById('show-all');
  const hideAllBtn = document.getElementById('hide-all');
  const locateBtn = document.getElementById('locate-me');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search');
  let searchTerm = '';

  function renderList() {
    list.innerHTML = '';
    routeLayers.forEach(({ layer, props }, name) => {
      if (searchTerm && !name.toLowerCase().includes(searchTerm)) return;

      const item = document.createElement('label');
      item.className = 'route-item';

      const color = props.color || '#888';
      const swatch = document.createElement('span');
      swatch.className = 'color-swatch';
      swatch.style.background = color;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = map.hasLayer(layer);

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          layer.addTo(map);
          fitToVisible();
        } else {
          map.removeLayer(layer);
        }
      });

      const nameSpan = document.createElement('span');
      nameSpan.className = 'route-name';
      nameSpan.textContent = name;

      const fareSpan = document.createElement('span');
      fareSpan.className = 'route-fare';
      fareSpan.textContent = props.fare || '';
      fareSpan.style.color = color;
      fareSpan.style.fontWeight = 'bold';
      fareSpan.style.fontSize = '12px';

      const infoDiv = document.createElement('div');
      infoDiv.className = 'route-info';
      infoDiv.appendChild(nameSpan);
      infoDiv.appendChild(fareSpan);

      item.appendChild(checkbox);
      item.appendChild(swatch);
      item.appendChild(infoDiv);
      list.appendChild(item);
    });
  }

  // Enhanced search functionality
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      renderList();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchTerm = '';
      renderList();
      if (searchInput) searchInput.focus();
    });
  }

  function fitToVisible() {
    const visibleLayers = Array.from(routeLayers.values())
      .map(({ layer }) => layer)
      .filter((lyr) => map.hasLayer(lyr));
    
    if (visibleLayers.length) {
      const group = L.featureGroup(visibleLayers);
      map.fitBounds(group.getBounds(), { padding: [20, 20] });
    }
  }

  // Enhanced button functionality
  showAllBtn.addEventListener('click', () => {
    routeLayers.forEach(({ layer }) => layer.addTo(map));
    renderList();
    fitToVisible();
  });

  hideAllBtn.addEventListener('click', () => {
    routeLayers.forEach(({ layer }) => map.removeLayer(layer));
    renderList();
  });

  // Enhanced geolocation with Bacolod validation
  locateBtn.addEventListener('click', () => {
    locateBtn.textContent = 'Locating...';
    locateBtn.disabled = true;
    
    map.locate({ 
      setView: true, 
      maxZoom: 16,
      enableHighAccuracy: true,
      timeout: 10000
    });
  });

  map.on('locationfound', (e) => {
    const { lat, lng } = e.latlng;
    
    // Check if location is within Bacolod bounds
    const isInBacolod = lat >= 10.6200 && lat <= 10.7200 && 
                       lng >= 122.9000 && lng <= 123.0000;
    
    const marker = L.marker(e.latlng, {
      icon: L.divIcon({
        html: `<div style="
          width: 20px; height: 20px; 
          background: linear-gradient(45deg, #4F46E5, #7C3AED); 
          border: 3px solid white; 
          border-radius: 50%; 
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.5);
        "></div>`,
        className: 'user-location-marker',
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      })
    }).addTo(map);

    marker.bindPopup(`
      <div style="font-family: system-ui; padding: 8px; text-align: center;">
        <h4 style="margin: 0 0 4px 0; color: #4F46E5;">📍 Your Location</h4>
        <div style="font-size: 11px; color: #666;">
          ${lat.toFixed(6)}, ${lng.toFixed(6)}
        </div>
        <div style="margin-top: 6px; font-size: 10px; color: ${isInBacolod ? '#10B981' : '#F59E0B'};">
          ${isInBacolod ? '✅ Within Bacolod City' : '⚠️ Outside Bacolod City'}
        </div>
      </div>
    `).openPopup();

    locateBtn.textContent = 'Locate me';
    locateBtn.disabled = false;
  });

  map.on('locationerror', (e) => {
    alert('Location access failed: ' + e.message);
    locateBtn.textContent = 'Locate me';
    locateBtn.disabled = false;
  });

  // Initialize
  renderList();
  fitToVisible();

  // Add keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'f':
          e.preventDefault();
          searchInput.focus();
          break;
        case 'a':
          e.preventDefault();
          showAllBtn.click();
          break;
        case 'h':
          e.preventDefault();
          hideAllBtn.click();
          break;
      }
    }
  });

  console.log('🚌 TransitGo Bacolod Routes Map loaded successfully!');
  console.log(`📍 ${routes.length} routes available with accurate GPS coordinates`);
})();