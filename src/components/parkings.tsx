import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ParkingsList() {
  const [parkings, setParkings] = useState([]);

  const loadParkings = async () => {
    const res = await axios.get("/parkings");
    setParkings(res.data);
  };

  useEffect(() => {
    loadParkings();
  }, []);

  return (
    <div>
      <h1>Liste des parkings</h1>

      {parkings.map(p => (
        <div key={p._id} className="card">
          <h2>{p.name}</h2>
          <p>Localisation : {p.location}</p>
          <p>Places totales : {p.totalPlaces}</p>
          <p>Admin : {p.adminParking?.username}</p>
        </div>
      ))}
    </div>
  );
}
