import React, { useEffect, useState } from "react";
import { getDistance } from "geolib";

function App() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const userLatitude = position.coords.latitude;
          const userLongitude = position.coords.longitude;

          // Fetch places from API
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
          );

          const data = await response.json();

          // Add distance
          const updatedPlaces = data.map((place) => {
            const latitude = Number(place.address.geo.lat);
            const longitude = Number(place.address.geo.lng);

            const distance = getDistance(
              {
                latitude: userLatitude,
                longitude: userLongitude,
              },
              {
                latitude,
                longitude,
              }
            );

            return {
              id: place.id,
              name: place.name,
              city: place.address.city,
              latitude,
              longitude,
              distance: (distance / 1000).toFixed(2),
            };
          });

          // Sort nearest to farthest
          updatedPlaces.sort(
            (a, b) => a.distance - b.distance
          );

          setPlaces(updatedPlaces);
          setLoading(false);
        } catch (err) {
          setError("Failed to fetch places");
          setLoading(false);
        }
      },
      (err) => {
        setError("Location access denied");
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Nearest Places
      </h1>

      {loading && (
        <p className="text-center text-xl">
          Loading...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500 text-xl">
          {error}
        </p>
      )}

      <div className="grid gap-4">
        {places.map((place) => (
          <div
            key={place.id}
            className="bg-white p-5 rounded-2xl shadow-md"
          >
            <h2 className="text-2xl font-semibold">
              {place.name}
            </h2>

            <p className="text-gray-600 mt-1">
              City: {place.city}
            </p>

            <p className="text-gray-600">
              Latitude: {place.latitude}
            </p>

            <p className="text-gray-600">
              Longitude: {place.longitude}
            </p>

            <p className="text-blue-600 font-bold mt-2">
              {place.distance} km away
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;




