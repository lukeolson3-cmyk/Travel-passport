/* Shared map helpers: base layers, Map/Satellite toggle, curved routes, pins. */
window.PMAP = (() => {
  const ll = p => [p[1], p[0]]; // data is [lng,lat], Leaflet wants [lat,lng]

  const baseLayers = () => ({
    // Esri dark gray canvas: free, no API key (CARTO now asks new sites for a key).
    map: L.layerGroup([
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        maxNativeZoom: 16, maxZoom: 19, attribution: "Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
      }),
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {maxNativeZoom: 16, maxZoom: 19})
    ]),
    sat: L.layerGroup([
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics"
      }),
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {maxZoom: 19})
    ])
  });

  const create = (el, opts = {}) => {
    const map = L.map(el, {zoomControl: false, scrollWheelZoom: false, worldCopyJump: true, minZoom: 2, ...opts});
    L.control.zoom({position: "topright"}).addTo(map);
    const layers = baseLayers();
    let cur = "map";
    layers.map.addTo(map);
    const Toggle = L.Control.extend({
      options: {position: "topleft"},
      onAdd() {
        const d = L.DomUtil.create("div", "maptoggle");
        d.setAttribute("role", "group");
        d.setAttribute("aria-label", "Map style");
        d.innerHTML = `<button type="button" data-k="map" aria-pressed="true">Map</button><button type="button" data-k="sat" aria-pressed="false">Satellite</button>`;
        L.DomEvent.disableClickPropagation(d);
        d.addEventListener("click", e => {
          const b = e.target.closest("button"); if (!b || b.dataset.k === cur) return;
          map.removeLayer(layers[cur]); cur = b.dataset.k; layers[cur].addTo(map);
          d.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.k === cur));
          el.classList.toggle("is-sat", cur === "sat");
        });
        return d;
      }
    });
    new Toggle().addTo(map);
    // Scroll-wheel zoom only after the map is clicked, so the page still scrolls past it.
    map.on("click", () => map.scrollWheelZoom.enable());
    el.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());
    return map;
  };

  // Curved route between two [lng,lat] points, as [lat,lng] points for a polyline.
  const arc = (a, b, bend = 0.2, n = 48) => {
    let [x0, y0] = a, [x1, y1] = b;
    const dx = x1 - x0, dy = y1 - y0, s = dx < 0 ? -1 : 1;
    const cx = (x0 + x1) / 2 - dy * bend * s, cy = (y0 + y1) / 2 + dx * bend * s;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      pts.push([u * u * y0 + 2 * u * t * cy + t * t * y1, u * u * x0 + 2 * u * t * cx + t * t * x1]);
    }
    return pts;
  };

  const numIcon = (n, c) => L.divIcon({
    className: "pnum", iconSize: [26, 26], iconAnchor: [13, 13],
    html: `<span style="background:${c}">${n}</span>`
  });
  const houseIcon = () => L.divIcon({
    className: "phouse", iconSize: [30, 30], iconAnchor: [15, 15],
    html: `<span><svg viewBox="-10 -10 20 20" width="18" height="18" aria-hidden="true"><path d="M-7 1 L0 -6 L7 1 M-5 -1 V7 H5 V-1" fill="none" stroke="#0b0e13" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></span>`
  });
  const dotIcon = (c, big) => L.divIcon({
    className: "pdot" + (big ? " home" : ""), iconSize: [16, 16], iconAnchor: [8, 8],
    html: `<span style="background:${c}"></span>`
  });

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const mapsUrl = (name, city) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + (city ? " " + city : ""));

  // Map letters (A, B, C…) for plan items that have a pin; "" for those that don't.
  const letters = plan => { let n = 0; return (plan || []).map(p => p.ll ? String.fromCharCode(65 + n++) : ""); };

  return {ll, create, arc, numIcon, houseIcon, dotIcon, esc, mapsUrl, letters};
})();
