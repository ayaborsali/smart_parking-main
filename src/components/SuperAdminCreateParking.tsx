import React, { useState, useEffect, FormEvent } from "react";
import axios from "axios";
import { buildApiUrl } from "../config/api";

// ==== TYPES TYPESCRIPT ==== //
interface Manager {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function SuperAdminCreateParking() {
  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [managers, setManagers] = useState<Manager[]>([]);
  const [managerId, setManagerId] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  // Charger les gestionnaires depuis le back
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const res = await axios.get(buildApiUrl("/users/gestionnaires"));
        setManagers(res.data.users || []); // format attendu : { users: [...] }
      } catch (err) {
        console.error("Erreur chargement gestionnaires", err);
        setManagers([]);
      }
    };

    fetchManagers();
  }, []);

  // Création du parking
  const createParking = async (e: FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("authToken");

    try {
      const res = await axios.post(
        buildApiUrl("/parkings"), // DOIT CORRESPONDRE AU BACKEND
        {
          name,
          address,
          managerId: managerId
, // IMPORTANT : le backend attend managerId
        },
        {
          headers: {
            token: token as string,
          },
        }
      );

      setMessage("Parking créé avec succès !");
      setName("");
      setAddress("");
      setManagerId("");
    } catch (err: any) {
      console.log(err);
      setMessage("Erreur : " + (err.response?.data?.error || "Serveur"));
    }
  };

  return (
    <div className="max-w-lg p-4 mx-auto">
      <h2 className="mb-4 text-xl font-bold">Créer un Parking</h2>

      {message && <p className="mb-2 text-green-600">{message}</p>}

      <form onSubmit={createParking}>
        
        {/* Nom */}
        <label>Nom du parking</label>
        <input
          className="w-full p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Adresse */}
        <label>Adresse</label>
        <input
          className="w-full p-2 border rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        {/* Gestionnaire */}
        <label>Gestionnaire</label>
        <select
          className="w-full p-2 border rounded"
          value={managerId}
          onChange={(e) => setManagerId(e.target.value)}
          required
        >
          <option value="">-- Choisir gestionnaire --</option>
          {managers.map((m) => (
            <option key={m._id} value={m._id}>
              {m.name} ({m.email})
            </option>
          ))}
        </select>

        <button
          className="w-full p-2 mt-4 text-white bg-blue-500 rounded"
          type="submit"
        >
          Créer Parking
        </button>
      </form>
    </div>
  );
}
