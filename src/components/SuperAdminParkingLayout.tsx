import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import axios from "axios";
import { buildApiUrl } from "../config/api";

export default function SuperAdminParkingLayout() {
  const { id } = useParams();
  const [parking, setParking] = useState<any>(null);

  useEffect(() => {
    loadParking();
  }, []);

  async function loadParking() {
    try {
<<<<<<< HEAD
      const token = localStorage.getItem("authToken");

      const response = await axios.get(buildApiUrl(`/parkings/${id}`), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setParking(response.data.data);

=======
      const response = await axios.get(buildApiUrl(`/parkings/${id}`));
      setParking(response.data.data);
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
    } catch (err) {
      console.error("Erreur chargement parking :", err);
    }
  }

  if (!parking) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Chargement du parking...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* ======== SIDEBAR ======== */}
      <div className="bg-white border-r shadow-xl w-72">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">
            {parking.name}
          </h1>
          <p className="text-sm text-gray-500">{parking.address}</p>
        </div>

        <nav className="flex flex-col gap-1 px-4 mt-4">

<<<<<<< HEAD
          <NavLink
            to=""
=======
          {/* Aperçu */}
          <NavLink 
            to="" 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            end
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Aperçu du parking
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Dashboard */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="dashboard"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Dashboard
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Sessions */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="sessions"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Sessions
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Paiements */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="payments"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Paiements
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Rapports */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="reports"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Rapports
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Paramètres */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="settings"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Paramètres
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* Users DU PARKING */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="users"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Gestion des utilisateurs
          </NavLink>

<<<<<<< HEAD
          <NavLink
=======
          {/* IA du parking */}
          <NavLink 
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            to="ai"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg ${
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`
            }
          >
            Module IA du parking
          </NavLink>

        </nav>
      </div>

      {/* ======== CONTENU ======== */}
      <div className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
}
