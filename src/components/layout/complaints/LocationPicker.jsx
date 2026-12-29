
import { useState } from "react";
import { MapPin, Navigation, LoaderCircle } from "lucide-react";

function LocationPicker({ value, onChange }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const location = value || {
        address: "",
        latitude: null,
        longitude: null,
    };

    const detectLocation = () => {
        setError("");

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by this browser.");
            return;
        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                onChange({
                    ...location,
                    latitude,
                    longitude,
                });

                setLoading(false);
            },
            (geoError) => {
                const messages = {
                    1: "Location permission denied. Enter your location manually.",
                    2: "Unable to determine your location. Try manual entry.",
                    3: "Location request timed out. Please try again.",
                };

                setError(
                    messages[geoError.code] ||
                    "Unable to detect your location."
                );

                setLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    };

    const handleAddressChange = (event) => {
        onChange({
            ...location,
            address: event.target.value,
        });
    };

    return (
        <div className="space-y-4">
            <button
                type="button"
                onClick={detectLocation}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
            >
                {loading ? (
                    <LoaderCircle size={18} className="animate-spin" />
                ) : (
                    <Navigation size={18} />
                )}

                {loading ? "Detecting location..." : "Detect my location"}
            </button>

            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}

            {location.latitude !== null &&
                location.longitude !== null && (
                    <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                        <div className="flex items-center gap-2 font-semibold text-green-800">
                            <MapPin size={18} />
                            Coordinates detected
                        </div>

                        <p className="mt-2 text-sm text-green-700">
                            Latitude: {location.latitude.toFixed(6)}
                        </p>

                        <p className="text-sm text-green-700">
                            Longitude: {location.longitude.toFixed(6)}
                        </p>
                    </div>
                )}

            <div>
                <label
                    htmlFor="complaint-address"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                >
                    Location / Address
                </label>

                <textarea
                    id="complaint-address"
                    rows={3}
                    value={location.address}
                    onChange={handleAddressChange}
                    placeholder="Enter area, street, landmark or full address"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>
        </div>
    );
}

export default LocationPicker;
