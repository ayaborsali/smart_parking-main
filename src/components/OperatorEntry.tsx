import React, { useState, useEffect } from 'react';
import { buildApiUrl } from '../config/api';

const OperatorEntry: React.FC = () => {
  const OPERATOR_PASSWORD = "1234"; // Code opérateur fixe
  const [plate, setPlate] = useState('');
  const [vehicleType, setVehicleType] = useState<'voiture' | 'camion' | 'moto'>('voiture');
  const [selectedSpace, setSelectedSpace] = useState<string>('');
  const [emptySpaces, setEmptySpaces] = useState<any[]>([]);
  const [operatorPassword, setOperatorPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Endpoint pour récupérer les places libres
  const spacesEndpoint = '/parking/spaces';

  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const response = await fetch(buildApiUrl(spacesEndpoint));
        if (!response.ok) throw new Error("Erreur API");
        const data = await response.json();
        // Filtrer les places libres
        setEmptySpaces(data.filter((space: any) => !space.isOccupied));
      } catch (err) {
        setError("Erreur chargement places disponibles");
      }
    };
    fetchSpaces();
  }, []);

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (operatorPassword !== OPERATOR_PASSWORD) {
      setError('Mot de passe incorrect');
      return;
    }

    if (!plate || !selectedSpace) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    try {
      const response = await fetch(buildApiUrl('/parking/operator-entry'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plate,
          vehicleType,
          spotId: selectedSpace,        // correspond au back-end
          operatorCode: operatorPassword // correspond au back-end
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Erreur");

      setSuccess('Véhicule enregistré avec succès ! Ticket en cours...');
      setTimeout(() => handlePrint({ ...data.entry, spaceId: selectedSpace, plate, vehicleType }), 500);

      // Reset formulaire
      setPlate('');
      setSelectedSpace('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handlePrint = (session: any) => {
    const ticket = `
⚠️ TICKET PARKING ⚠️
📍 Place : ${session.spaceId}
🚗 Véhicule : ${session.plate}
🔧 Type : ${session.vehicleType}
🕒 Entrée : ${new Date(session.entryTime).toLocaleString()}
👤 Ajouté par : OPÉRATEUR
    `;
    const win = window.open('', '_blank');
    win!.document.write(`<pre>${ticket}</pre>`);
    win!.print();
  };

  return (
    <div className="max-w-md p-6 mx-auto mt-10 bg-white rounded-lg shadow-lg">
      <h2 className="mb-4 text-xl font-bold text-gray-800">Entrée manuelle - Opérateur</h2>

      {error && <p className="mb-2 text-red-500">{error}</p>}
      {success && <p className="mb-2 text-green-500">{success}</p>}

      <input
        type="password"
        placeholder="Mot de passe"
        value={operatorPassword}
        onChange={(e) => setOperatorPassword(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />

      <input
        type="text"
        placeholder="Plaque véhicule"
        value={plate}
        onChange={(e) => setPlate(e.target.value.toUpperCase())}
        className="w-full p-2 mb-2 border rounded"
      />

      <select
        value={vehicleType}
        onChange={(e) => setVehicleType(e.target.value as any)}
        className="w-full p-2 mb-2 border rounded"
      >
        <option value="voiture">Voiture</option>
        <option value="camion">Camion</option>
        <option value="moto">Moto</option>
      </select>

      <select
        value={selectedSpace}
        onChange={(e) => setSelectedSpace(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      >
        <option value="">-- Sélectionner une place libre --</option>
        {emptySpaces.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name || s.number || s._id}
          </option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        className="w-full p-2 text-white bg-blue-600 rounded hover:bg-blue-700"
      >
        ✔ Enregistrer
      </button>
    </div>
  );
};

export default OperatorEntry;
