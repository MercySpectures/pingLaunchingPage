import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Creates a custom marker icon with a badge label for nearby activity.
const createIcon = (emoji, color, label) =>
  L.divIcon({
    className: "custom-leaflet-icon",
    html: `
      <div class="marker-wrapper">
        <div class="marker-badge" style="border-color: ${color};">${emoji}</div>
        <span class="marker-label">${label}</span>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

// Uses a centered user marker to indicate the current location.
const UserIcon = L.divIcon({
  className: "custom-leaflet-user-icon",
  html: `
    <div class="user-marker">
      <div class="user-marker-ring user-ring-outer"></div>
      <div class="user-marker-ring user-ring-inner"></div>
      <div class="user-marker-core"></div>
    </div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

// Interactive map card with bottom bar and floating feature cards.
function MapPanel({ indoreCenter }) {
  return (
    <>
      <div id="map-bg-circle-1" className="map-bg-circle map-bg-circle-1" />
      <div id="map-bg-circle-2" className="map-bg-circle map-bg-circle-2" />

      <div id="map-card" className="map-card">
        <MapContainer
          id="map-container"
          center={indoreCenter}
          zoom={15}
          className="map-container"
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />

          <Marker position={indoreCenter} icon={UserIcon} />
          <Marker position={[22.723, 75.85]} icon={createIcon("☕", "#7c3aed", "Grab Coffee")} />
          <Marker position={[22.715, 75.865]} icon={createIcon("🏃", "#8b5cf6", "Morning Run")} />
          <Marker position={[22.71, 75.845]} icon={createIcon("📚", "#a78bfa", "Study")} />
          <Marker position={[22.728, 75.86]} icon={createIcon("💪", "#6d28d9", "Workout")} />
          <Marker position={[22.718, 75.852]} icon={createIcon("🍴", "#f59e0b", "Lunch Spot")} />
          <Marker position={[22.725, 75.86]} icon={createIcon("🎶", "#ef4444", "Music Jam")} />
          <Marker position={[22.72, 75.848]} icon={createIcon("🛒", "#10b981", "Grocery Run")} />
          <Marker position={[22.713, 75.855]} icon={createIcon("🏋️", "#3b82f6", "Gym Workout")} />
        </MapContainer>

        <div id="map-bottom-bar" className="map-bottom-bar">
          <div>
            <p className="map-bottom-title">Nearby in Indore</p>
            <p className="map-bottom-meta">24 people active now</p>
          </div>

          <div id="send-ping-button" className="send-ping-button">
            Send Ping →
          </div>
        </div>
      </div>

      <div id="activity-card" className="floating-card floating-card-top">
        <p className="floating-card-title">Activity Squads</p>
        <p className="floating-card-text">Build trust, meet regularly</p>
        <div className="floating-avatar-row">
          {["#7c3aed", "#8b5cf6", "#a78bfa"].map((color, index) => (
            <div
              key={color}
              className="floating-avatar"
              style={{ background: color, marginLeft: index > 0 ? -6 : 0 }}
            />
          ))}
        </div>
      </div>

      <div id="share-card" className="floating-card floating-card-bottom">
        <p className="floating-card-title">⚡ Real-time sharing</p>
        <p className="floating-card-text">
          Seamlessly meet up, no DMs needed
        </p>
      </div>
    </>
  );
}

export default MapPanel;
