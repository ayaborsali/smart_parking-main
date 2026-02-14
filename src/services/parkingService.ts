<<<<<<< HEAD
import { getDb } from '../../config/mongodb';

export const parkingService = {

  // ===============================
  // Get all spaces
  // ===============================
  getAllSpaces: async () => {
    try {
      const db = getDb();
      const spaces = await db.collection('parkingSpaces').find().toArray();
      return spaces;
    } catch (error) {
      console.error('❌ getAllSpaces error:', error);
      throw error;
    }
  },

  // ===============================
  // Get one space
  // ===============================
  getSpace: async (spaceNumber: string) => {
    try {
      const db = getDb();
      const space = await db.collection('parkingSpaces').findOne({
        number: spaceNumber
      });
      return space;
    } catch (error) {
      console.error('❌ getSpace error:', error);
      throw error;
    }
  },

  // ===============================
  // Reserve space (FIXED)
  // ===============================
  reserveSpace: async (
    spaceNumber: string,
    plate: string,
    vehicleType: string,
    durationMinutes: number = 30
  ) => {
    try {
      const db = getDb();
      const spacesCollection = db.collection('parkingSpaces');

      const now = new Date();
      const expiresAt = new Date(now.getTime() + durationMinutes * 60000);

      console.log('🔍 Tentative réservation:', spaceNumber);

      // Vérifier existence
      const space = await spacesCollection.findOne({
        number: spaceNumber
      });

      if (!space) {
        throw new Error(`Place ${spaceNumber} inexistante`);
      }

      console.log('📦 Status actuel:', space.status);

      // Vérifier disponibilité
      if (space.status === 'réservé') {
        throw new Error('Place déjà réservée');
      }

      if (space.status === 'occupé') {
        throw new Error('Place occupée');
      }

      // Réservation
=======
// src/services/parkingService.ts
import { ObjectId } from 'mongodb';
import { getDb } from '../../config/mongodb';
import { ParkingSpace } from '../types/parking';

export const parkingSpaceService = {
  // S'abonner aux changements des places de parking
  subscribeToParkingSpaces: (callback: (spaces: ParkingSpace[]) => void) => {
    const db = getDb();
    const spacesCollection = db.collection('parkingSpaces');
    
    const pollSpaces = async () => {
      try {
        const spaces = await spacesCollection.find().toArray();
        const formattedSpaces: ParkingSpace[] = spaces.map(space => ({
          id: space._id.toString(),
          number: space.number,
          zone: space.zone,
          type: space.type,
          status: space.status,
          reservation: space.reservation ? {
            plate: space.reservation.plate,
            vehicleType: space.reservation.vehicleType,
            expiresAt: space.reservation.expiresAt,
            createdAt: space.reservation.createdAt
          } : undefined,
          currentSessionId: space.currentSessionId,
          createdAt: space.createdAt,
          updatedAt: space.updatedAt
        }));
        callback(formattedSpaces);
      } catch (error) {
        console.error('Error fetching parking spaces:', error);
      }
    };

    pollSpaces();
    const interval = setInterval(pollSpaces, 5000);

    return () => clearInterval(interval);
  },

  // Occuper une place
  occupySpace: async (spaceNumber: string, sessionId: string, plate: string, vehicleType: string) => {
    try {
      const db = getDb();
      const spacesCollection = db.collection('parkingSpaces');
      const now = new Date();

>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
      const result = await spacesCollection.updateOne(
        { number: spaceNumber },
        {
          $set: {
<<<<<<< HEAD
=======
            status: 'occupé',
            currentSessionId: sessionId,
            updatedAt: now
          },
          $unset: {
            reservation: ""
          }
        }
      );

      if (result.modifiedCount === 0) {
        throw new Error(`Place ${spaceNumber} non trouvée ou déjà occupée`);
      }

      console.log(`✅ Place ${spaceNumber} occupée par session ${sessionId}`);
      return true;
    } catch (error) {
      console.error('❌ Erreur occupation place:', error);
      throw error;
    }
  },

  // Libérer une place
  freeSpace: async (spaceNumber: string, sessionId: string) => {
    try {
      const db = getDb();
      const spacesCollection = db.collection('parkingSpaces');
      const now = new Date();

      const result = await spacesCollection.updateOne(
        { 
          number: spaceNumber,
          currentSessionId: sessionId 
        },
        {
          $set: {
            status: 'libre',
            updatedAt: now
          },
          $unset: {
            currentSessionId: ""
          }
        }
      );

      if (result.modifiedCount === 0) {
        console.warn(`⚠️ Place ${spaceNumber} non trouvée ou session mismatch`);
        return false;
      }

      console.log(`✅ Place ${spaceNumber} libérée de session ${sessionId}`);
      return true;
    } catch (error) {
      console.error('❌ Erreur libération place:', error);
      throw error;
    }
  },

  // Réserver une place
  reserveSpace: async (spaceNumber: string, plate: string, vehicleType: string, durationMinutes: number = 30) => {
    try {
      const db = getDb();
      const spacesCollection = db.collection('parkingSpaces');
      const now = new Date();
      const expiresAt = new Date(now.getTime() + durationMinutes * 60 * 1000);

      const result = await spacesCollection.updateOne(
        { 
          number: spaceNumber,
          status: 'libre'
        },
        {
          $set: {
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            status: 'réservé',
            reservation: {
              plate: plate.toUpperCase(),
              vehicleType,
<<<<<<< HEAD
              createdAt: now,
              expiresAt
=======
              expiresAt,
              createdAt: now
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
            },
            updatedAt: now
          }
        }
      );

<<<<<<< HEAD
      console.log('🧾 Mongo result:', result);

      if (result.modifiedCount === 0) {
        throw new Error('Mongo n’a rien modifié');
      }

      console.log('✅ Réservation enregistrée DB');
      return true;

    } catch (error) {
      console.error('❌ reserveSpace error:', error);
=======
      if (result.modifiedCount === 0) {
        throw new Error(`Place ${spaceNumber} non disponible pour réservation`);
      }

      console.log(`✅ Place ${spaceNumber} réservée pour ${plate}`);
      return true;
    } catch (error) {
      console.error('❌ Erreur réservation place:', error);
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
      throw error;
    }
  },

<<<<<<< HEAD
  // ===============================
  // Cancel reservation
  // ===============================
  cancelReservation: async (spaceNumber: string) => {
    try {
      const db = getDb();
      const result = await db.collection('parkingSpaces').updateOne(
        { number: spaceNumber },
        {
          $set: {
            status: 'libre',
            reservation: null,
            updatedAt: new Date()
=======
  // Mettre une place hors service
  setSpaceOutOfService: async (spaceNumber: string, reason: string) => {
    try {
      const db = getDb();
      const spacesCollection = db.collection('parkingSpaces');
      const now = new Date();

      const result = await spacesCollection.updateOne(
        { number: spaceNumber },
        {
          $set: {
            status: 'hors-service',
            updatedAt: now,
            outOfServiceReason: reason
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
          }
        }
      );

<<<<<<< HEAD
      return result.modifiedCount === 1;

    } catch (error) {
      console.error('❌ cancelReservation error:', error);
      throw error;
    }
  },

  // ===============================
  // Auto clean expired reservations
  // ===============================
  clearExpiredReservations: async () => {
    try {
      const db = getDb();
      const now = new Date();

      const result = await db.collection('parkingSpaces').updateMany(
        {
          status: 'réservé',
          'reservation.expiresAt': { $lte: now }
        },
        {
          $set: {
            status: 'libre',
            reservation: null,
            updatedAt: now
          }
        }
      );

      console.log(`🧹 Expired cleared: ${result.modifiedCount}`);
      return result.modifiedCount;

    } catch (error) {
      console.error('❌ clearExpiredReservations error:', error);
      throw error;
    }
  }

};
=======
      return result.modifiedCount > 0;
    } catch (error) {
      console.error('❌ Erreur mise hors service:', error);
      throw error;
    }
  }
};
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
