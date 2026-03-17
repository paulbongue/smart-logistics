import mongoose from 'mongoose';

// ── Schéma Mongoose (MongoDB) ────────────
const locationSchema = new mongoose.Schema({
  latitude: Number,
  longitude: Number,
  address: String,
  timestamp: { type: String, default: () => new Date().toISOString() }
});

const trackingEntrySchema = new mongoose.Schema({
  status: String,
  location: locationSchema,
  note: String,
  timestamp: { type: String, default: () => new Date().toISOString() }
});

const deliverySchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  status: { type: String, default: 'pending' },
  currentLocation: locationSchema,
  history: [trackingEntrySchema],
  estimatedDelivery: String,
  createdAt: { type: String, default: () => new Date().toISOString() },
  updatedAt: { type: String, default: () => new Date().toISOString() }
});

const Delivery = mongoose.model('Delivery', deliverySchema);

// ── Resolvers ────────────────────────────
export const resolvers = {
  Query: {
    // Retourne toutes les livraisons
    deliveries: async () => {
      return await Delivery.find();
    },

    // Retourne une livraison par son ID MongoDB
    delivery: async (_, { id }) => {
      return await Delivery.findById(id);
    },

    // Filtre les livraisons par orderId
    deliveriesByOrder: async (_, { orderId }) => {
      return await Delivery.find({ orderId });
    },

    // Retourne uniquement l'historique de tracking
    trackingHistory: async (_, { deliveryId }) => {
      const delivery = await Delivery.findById(deliveryId);
      if (!delivery) throw new Error('Livraison introuvable');
      return delivery.history;
    }
  },

  Mutation: {
    // Crée une nouvelle livraison
    createDelivery: async (_, { orderId, estimatedDelivery }) => {
      const delivery = new Delivery({
        orderId,
        estimatedDelivery,
        status: 'pending',
        history: []
      });
      return await delivery.save();
    },

    // Met à jour le statut + ajoute une entrée dans l'historique
    updateDeliveryStatus: async (_, { id, status, latitude, longitude, address, note }) => {
      const delivery = await Delivery.findById(id);
      if (!delivery) throw new Error('Livraison introuvable');

      const now = new Date().toISOString();
      
      // Nouvelle entrée dans l'historique
      const trackingEntry = {
        status,
        location: { latitude, longitude, address, timestamp: now },
        note,
        timestamp: now
      };

      delivery.history.push(trackingEntry);
      delivery.status = status;
      delivery.currentLocation = { latitude, longitude, address, timestamp: now };
      delivery.updatedAt = now;

      return await delivery.save();
    },

    // Supprime une livraison
    deleteDelivery: async (_, { id }) => {
      const result = await Delivery.findByIdAndDelete(id);
      return !!result;
    }
  },

  // Résout l'ID MongoDB en string
  Delivery: {
    id: (delivery) => delivery._id.toString()
  }
};