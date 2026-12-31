
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const markerIcon = new L.Icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function MapUpdater({ position }) {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.flyTo(position, 16);
        }
    }, [position, map]);

    return null;
}

function LocationMap({ latitude, longitude }) {
    const position =
        latitude != null && longitude != null
            ? [latitude, longitude]
            : [20.5937, 78.9629];

    const detected =
        latitude != null && longitude != null;

    return (
        <div className="h-64 w-full overflow-hidden rounded-xl border border-slate-200">
            <MapContainer
                center={position}
                zoom={detected ? 16 : 5}
                scrollWheelZoom
                className="h-full w-full"
            >
                <TileLayer
                    attribution='Tiles &copy; Esri'
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                />

                {detected && (
                    <>
                        <Marker
                            position={position}
                            icon={markerIcon}
                        />
                        <MapUpdater position={position} />
                    </>
                )}
            </MapContainer>
        </div>
    );
}

export default LocationMap;
