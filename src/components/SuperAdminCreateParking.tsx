import React, { useState, useEffect, FormEvent } from "react";
import axios from "axios";
import { buildApiUrl } from "../config/api";

// ==== TYPES TYPESCRIPT ==== //
interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function SuperAdminCreateParking() {
  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const [managers, setManagers] = useState<User[]>([]);
  const [admins, setAdmins] = useState<User[]>([]);

  const [managerId, setManagerId] = useState<string>("");
  const [adminId, setAdminId] = useState<string>("");

  const [message, setMessage] = useState<string>("");

  // === STATES POUR CRÉER UN ADMIN/GESTIONNAIRE === //
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState<"admin" | "gestionnaire">("gestionnaire");
  const [createUserMsg, setCreateUserMsg] = useState("");

  // Charger gestionnaires + admins
  useEffect(() => {
    loadUsers();
  }, []);

<<<<<<< HEAD
const loadUsers = async () => {
  try {
    const token = localStorage.getItem("authToken");

    const resManagers = await axios.get(buildApiUrl("/users/gestionnaires"), {
      headers: { token }
    });
    setManagers(resManagers.data.users || []);

    const resAdmins = await axios.get(buildApiUrl("/users/admins"), {
      headers: { token }
    });
    setAdmins(resAdmins.data.users || []);

  } catch (err) {
    console.error("Erreur chargement utilisateurs", err);
    setManagers([]);
    setAdmins([]);
  }
};

=======
  const loadUsers = async () => {
    try {
      const resManagers = await axios.get(buildApiUrl("/users/gestionnaires"));
      setManagers(resManagers.data.users || []);

      const resAdmins = await axios.get(buildApiUrl("/users/admins"));
      setAdmins(resAdmins.data.users || []);
    } catch (err) {
      console.error("Erreur chargement utilisateurs", err);
      setManagers([]);
      setAdmins([]);
    }
  };
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786

  // === CREATION ADMIN / GESTIONNAIRE === //
  const createUser = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(buildApiUrl("/users"), {
        name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole, // "admin" ou "gestionnaire"
      });

      setCreateUserMsg("Utilisateur créé avec succès !");
      setNewUserName("");
      setNewUserEmail("");
      setNewUserPassword("");

      // Recharger les listes
      loadUsers();
    } catch (err: any) {
      console.error(err);
      setCreateUserMsg("Erreur : " + (err.response?.data?.error || "Serveur"));
    }
  };

  // === CREATION DU PARKING === //
  const createParking = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("authToken");

    try {
      const res = await axios.post(
        buildApiUrl("/parkings"),
        {
          name,
          address,
          managerId,
          adminId,
        },
        {
          headers: { token: token as string }
        }
      );

      setMessage("Parking créé avec succès !");
      setName("");
      setAddress("");
      setManagerId("");
      setAdminId("");
    } catch (err: any) {
      console.log(err);
      setMessage("Erreur : " + (err.response?.data?.error || "Serveur"));
    }
  };

  return (
    <div className="grid grid-cols-2 gap-8 p-6">

      {/* ============================
          FORMULAIRE CREATION USER
      ============================ */}
      <div className="p-4 bg-white border rounded shadow">
        <h2 className="mb-4 text-xl font-bold text-blue-600">
          Créer un utilisateur (Admin ou Gestionnaire)
        </h2>

        {createUserMsg && <p className="mb-2 text-green-600">{createUserMsg}</p>}

        <form onSubmit={createUser}>
          <label>Nom</label>
          <input
            className="w-full p-2 mb-2 border rounded"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            className="w-full p-2 mb-2 border rounded"
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            className="w-full p-2 mb-2 border rounded"
            value={newUserPassword}
            onChange={(e) => setNewUserPassword(e.target.value)}
            required
          />

          <label>Rôle</label>
          <select
            className="w-full p-2 border rounded"
            value={newUserRole}
            onChange={(e) => setNewUserRole(e.target.value as any)}
          >
            <option value="gestionnaire">Gestionnaire</option>
            <option value="admin">Admin</option>
          </select>

          <button className="w-full p-2 mt-4 text-white bg-green-600 rounded">
            Créer utilisateur
          </button>
        </form>
      </div>

      {/* ============================
          FORMULAIRE CREATION PARKING
      ============================ */}
      <div className="p-4 bg-white border rounded shadow">
        <h2 className="mb-4 text-xl font-bold">Créer un Parking</h2>

        {message && <p className="mb-2 text-green-600">{message}</p>}

        <form onSubmit={createParking}>
          <label>Nom du parking</label>
          <input
            className="w-full p-2 mb-2 border rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Adresse</label>
          <input
            className="w-full p-2 mb-2 border rounded"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label>Gestionnaire</label>
          <select
            className="w-full p-2 mb-2 border rounded"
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

          <label>Admin du parking</label>
          <select
            className="w-full p-2 mb-2 border rounded"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
            required
          >
            <option value="">-- Choisir admin --</option>
            {admins.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>

          <button className="w-full p-2 mt-4 text-white bg-blue-500 rounded">
            Créer Parking
          </button>
        </form>
      </div>
    </div>
  );
}
