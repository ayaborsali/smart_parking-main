import React, { useEffect, useState } from "react";
import axios from "axios";
import { buildApiUrl } from "../config/api";
import { Link } from "react-router-dom";

export default function SuperAdminParkingsList() {
  const [parkings, setParkings] = useState([]);

  useEffect(() => {
    loadParkings();
  }, []);

  async function loadParkings() {
    try {
      const token = localStorage.getItem("authToken");

      const res = await axios.get(buildApiUrl("/parkings"), {
        headers: { token }
      });

      setParkings(res.data.data || []);
    } catch (err) {
      console.error("Erreur chargement parkings:", err);
    }
  }

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Liste des parkings</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {parkings.map((p) => (
          <Link
            to={`/superadmin/parking/${p._id}`}
            key={p._id}
            className="p-4 border rounded-lg shadow hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-gray-600">{p.address}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
