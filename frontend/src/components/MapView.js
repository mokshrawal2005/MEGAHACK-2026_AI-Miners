import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const properties = [
  {
    id: 1,
    title: "2BHK Apartment",
    position: [18.5204, 73.8567], // Pune
  },
  {
    id: 2,
    title: "Luxury Villa",
    position: [19.076, 72.8777], // Mumbai
  },
];

function MapView() {
  return (
    <MapContainer
      center={[18.5204, 73.8567]}
      zoom={6}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {properties.map((property) => (
        <Marker position={property.position} key={property.id}>
          <Popup>{property.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;