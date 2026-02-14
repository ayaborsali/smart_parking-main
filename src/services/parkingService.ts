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
      const result = await spacesCollection.updateOne(
        { number: spaceNumber },
        {
          $set: {
            status: 'réservé',
            reservation: {
              plate: plate.toUpperCase(),
              vehicleType,
              createdAt: now,
              expiresAt
            },
            updatedAt: now
          }
        }
      );

      console.log('🧾 Mongo result:', result);

      if (result.modifiedCount === 0) {
        throw new Error('Mongo n’a rien modifié');
      }

      console.log('✅ Réservation enregistrée DB');
      return true;

    } catch (error) {
      console.error('❌ reserveSpace error:', error);
      throw error;
    }
  },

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
          }
        }
      );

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
