import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { buildApiUrl } from "../config/api";

export default function SuperAdminParkingDetails() {
  const { id } = useParams();
  const [parking, setParking] = useState<any>(null);

  useEffect(() => {
    loadParking();
  }, []);

  // Charger les infos du parking
  async function loadParking() {
    try {
      const response = await axios.get(buildApiUrl(`/parkings/${id}`));
      setParking(response.data.data);
    } catch (err) {
      console.error("Erreur chargement parking :", err);
    }
  }

  if (!parking) {
    return (
      <div className="p-6 text-lg text-gray-600">
        Chargement des informations du parking...
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* ===== TITRE ===== */}
      <h1 className="mb-4 text-3xl font-bold text-gray-800">
        {parking.name}
      </h1>

      {/* ===== INFOS DE BASE ===== */}
      <div className="p-6 bg-white border shadow rounded-xl">
        <h2 className="mb-4 text-xl font-semibold">Informations générales</h2>

        <p className="text-lg">
          <strong className="text-gray-700">Adresse :</strong> {parking.address}
        </p>

        <p className="mt-2 text-lg">
          <strong className="text-gray-700">Gestionnaire :</strong> {parking.managerId}
        </p>

        <p className="mt-2 text-lg">
          <strong className="text-gray-700">Créé le :</strong>{' '}
          {new Date(parking.createdAt).toLocaleString()}
        </p>
      </div>

      {/* ===== STATISTIQUES ===== */}
      <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-3">

        <div className="p-6 text-center bg-white border shadow rounded-xl">
          <p className="text-3xl font-bold text-blue-600">—</p>
          <p className="mt-2 text-gray-600">Places totales</p>
        </div>

        <div className="p-6 text-center bg-white border shadow rounded-xl">
          <p className="text-3xl font-bold text-green-600">—</p>
          <p className="mt-2 text-gray-600">Occupées</p>
        </div>

        <div className="p-6 text-center bg-white border shadow rounded-xl">
          <p className="text-3xl font-bold text-orange-600">—</p>
          <p className="mt-2 text-gray-600">Sessions en cours</p>
        </div>

      </div>

      {/* ===== TEXTE ===== */}
      <div className="p-6 mt-6 border bg-gray-50 rounded-xl">
        <p className="leading-relaxed text-gray-700">
          Ce tableau de bord vous permet de consulter toutes les informations
          concernant le parking. Utilisez le menu de gauche pour naviguer entre les
          modules : Dashboard, Sessions, Paiements, Rapports, Paramètres, etc.
        </p>
      </div>
    </div>
  );
}
