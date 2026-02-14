import React, { useEffect, useState } from 'react';
import { buildApiUrl, API_CONFIG } from '../config/api';
import { ParkingSession } from '../types/parking';

const OperatorTicket: React.FC = () => {
  const [tickets, setTickets] = useState<ParkingSession[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTickets = async () => {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.SESSIONS.ACTIVE));
      const data = await response.json();
      setTickets(data.sessions || []);
    } catch (err) {
      console.error(err);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTickets(); }, []);

  const handlePrint = (ticket: ParkingSession) => {
    const printWindow = window.open('', '', 'width=400,height=600');
    if (!printWindow) return;
    printWindow.document.write(`<h3>Ticket Parking</h3>
      <p><strong>Plaque:</strong> ${ticket.plate}</p>
      <p><strong>Type:</strong> ${ticket.vehicleType}</p>
      <p><strong>Place:</strong> ${ticket.spaceNumber}</p>
      <p><strong>Entrée:</strong> ${new Date(ticket.startTime).toLocaleString()}</p>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (loading) return <p>Chargement des tickets...</p>;

  return (
    <div className="max-w-3xl p-6 mx-auto mt-10 bg-white shadow-lg rounded-lg">
      <h2 className="mb-4 text-xl font-bold text-gray-800">Tickets Actifs</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="p-2 border">Plaque</th>
            <th className="p-2 border">Type</th>
            <th className="p-2 border">Place</th>
            <th className="p-2 border">Heure entrée</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(ticket => (
            <tr key={ticket._id} className="text-center">
              <td className="p-2 border">{ticket.plate}</td>
              <td className="p-2 border">{ticket.vehicleType}</td>
              <td className="p-2 border">{ticket.spaceNumber}</td>
              <td className="p-2 border">{new Date(ticket.startTime).toLocaleString()}</td>
              <td className="p-2 border">
                <button
                  onClick={() => handlePrint(ticket)}
                  className="px-2 py-1 text-white bg-green-600 rounded-lg hover:bg-green-700"
                >
                  Imprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OperatorTicket;
