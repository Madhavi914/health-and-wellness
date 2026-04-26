import { useEffect, useRef, useState } from "react";

const GOOGLE_MAPS_API_KEY = "AIzaSyC9gVfOO7G5fxacr0RzWVKkT3s5CuWav4o";

interface NearbyDoctor {
  name: string;
  address: string;
  phone: string | null;
  rating: number | null;
  ratingCount: number;
  type: string;
  isOpen: boolean | null;
  distance: number;
  latitude: number;
  longitude: number;
}

interface SpecialistMapProps {
  userLocation: { lat: number; lng: number };
  doctors: NearbyDoctor[];
  onBook: (doctor: NearbyDoctor) => void;
}

let googleMapsLoaded = false;
let googleMapsLoadPromise: Promise<void> | null = null;

function loadGoogleMaps(): Promise<void> {
  if (googleMapsLoaded && (window as any).google?.maps) return Promise.resolve();
  if (googleMapsLoadPromise) return googleMapsLoadPromise;

  googleMapsLoadPromise = new Promise((resolve, reject) => {
    if ((window as any).google?.maps) {
      googleMapsLoaded = true;
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,marker`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      googleMapsLoaded = true;
      resolve();
    };
    script.onerror = () => reject(new Error("Failed to load Google Maps"));
    document.head.appendChild(script);
  });
  return googleMapsLoadPromise;
}

const SpecialistMap = ({ userLocation, doctors, onBook }: SpecialistMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const infoWindowRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    loadGoogleMaps().then(() => {
      if (!mapRef.current) return;
      const g = (window as any).google;

      const map = new g.maps.Map(mapRef.current, {
        center: userLocation,
        zoom: 13,
        mapId: "specialist-map",
        disableDefaultUI: false,
        zoomControl: true,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true,
      });

      mapInstanceRef.current = map;
      infoWindowRef.current = new g.maps.InfoWindow();
      setMapReady(true);
    });
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !mapReady) return;
    const g = (window as any).google;

    // Clear old markers
    markersRef.current.forEach((m: any) => m.setMap?.(null));
    markersRef.current = [];

    // User marker
    const userMarker = new g.maps.Marker({
      map,
      position: userLocation,
      title: "Your Location",
      icon: {
        path: g.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: "#4285F4",
        fillOpacity: 1,
        strokeColor: "#fff",
        strokeWeight: 3,
      },
    });
    markersRef.current.push(userMarker);

    userMarker.addListener("click", () => {
      infoWindowRef.current.setContent("<strong>Your Location</strong>");
      infoWindowRef.current.open(map, userMarker);
    });

    // Doctor markers + bounds
    const bounds = new g.maps.LatLngBounds();
    bounds.extend(userLocation);

    doctors.forEach((doc) => {
      const pos = { lat: doc.latitude, lng: doc.longitude };
      bounds.extend(pos);

      const marker = new g.maps.Marker({
        map,
        position: pos,
        title: doc.name,
        icon: {
          path: g.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#EA4335",
          fillOpacity: 1,
          strokeColor: "#fff",
          strokeWeight: 2,
        },
      });

      marker.addListener("click", () => {
        const content = buildInfoWindowContent(doc);
        infoWindowRef.current.setContent(content);
        infoWindowRef.current.open(map, marker);

        setTimeout(() => {
          const bookBtn = document.getElementById(`book-${doc.latitude}-${doc.longitude}`);
          if (bookBtn) bookBtn.onclick = () => onBook(doc);
        }, 100);
      });

      markersRef.current.push(marker);
    });

    if (doctors.length > 0) {
      map.fitBounds(bounds, { top: 40, bottom: 40, left: 40, right: 40 });
    } else {
      map.setCenter(userLocation);
      map.setZoom(13);
    }
  }, [doctors, mapReady, userLocation, onBook]);

  return (
    <div className="rounded-2xl overflow-hidden border border-border" style={{ height: 400 }}>
      <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
    </div>
  );
};

function buildInfoWindowContent(doc: NearbyDoctor): string {
  const bookId = `book-${doc.latitude}-${doc.longitude}`;
  const distStr = doc.distance < 1000 ? `${doc.distance}m` : `${(doc.distance / 1000).toFixed(1)}km`;

  return `
    <div style="font-family: sans-serif; max-width: 250px; padding: 4px;">
      <p style="font-weight: 600; font-size: 14px; margin: 0 0 2px;">${doc.name}</p>
      <p style="color: #666; font-size: 12px; margin: 0 0 4px;">${doc.type}</p>
      <p style="color: #666; font-size: 12px; margin: 0 0 4px;">📍 ${doc.address}</p>
      ${doc.rating ? `<p style="font-size: 12px; margin: 0 0 4px;">⭐ ${doc.rating} (${doc.ratingCount})</p>` : ""}
      ${doc.isOpen !== null ? `<span style="font-size: 12px; font-weight: 500; color: ${doc.isOpen ? "#16a34a" : "#dc2626"};">${doc.isOpen ? "● Open" : "● Closed"}</span>` : ""}
      <p style="font-size: 11px; color: #999; margin: 4px 0;">${distStr} away</p>
      ${doc.phone ? `<p style="font-size: 12px; margin: 0 0 4px;"><a href="tel:${doc.phone}" style="color: #4285F4;">📞 ${doc.phone}</a></p>` : ""}
      <div style="display: flex; gap: 6px; margin-top: 6px;">
        <a href="https://www.google.com/maps/dir/?api=1&destination=${doc.latitude},${doc.longitude}" target="_blank" rel="noopener"
           style="font-size: 12px; padding: 4px 8px; background: #f1f1f1; border-radius: 6px; text-decoration: none; color: #333;">
          🧭 Directions
        </a>
        <button id="${bookId}" style="font-size: 12px; padding: 4px 8px; background: #4285F4; color: white; border: none; border-radius: 6px; cursor: pointer;">
          Book
        </button>
      </div>
    </div>
  `;
}

export default SpecialistMap;
