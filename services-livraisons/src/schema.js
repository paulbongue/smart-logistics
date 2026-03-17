export const typeDefs = `#graphql
  # Type principal représentant une livraison
  type Delivery {
    id: ID!
    orderId: String!         # Référence vers le Service Commandes
    status: String!          # pending | in_transit | delivered | failed
    currentLocation: Location
    history: [TrackingEntry!]!
    estimatedDelivery: String
    createdAt: String!
    updatedAt: String!
  }

  # Coordonnées GPS
  type Location {
    latitude: Float!
    longitude: Float!
    address: String
    timestamp: String!
  }

  # Entrée dans l'historique de tracking
  type TrackingEntry {
    status: String!
    location: Location!
    note: String
    timestamp: String!
  }

  # ─── QUERIES (lecture) ───────────────────
  type Query {
    # Récupère toutes les livraisons
    deliveries: [Delivery!]!
    
    # Récupère une livraison par ID
    delivery(id: ID!): Delivery
    
    # Récupère les livraisons d'une commande
    deliveriesByOrder(orderId: String!): [Delivery!]!
    
    # Historique complet d'une livraison
    trackingHistory(deliveryId: ID!): [TrackingEntry!]!
  }

  # ─── MUTATIONS (écriture) ────────────────
  type Mutation {
    # Crée une nouvelle livraison pour une commande
    createDelivery(orderId: String!, estimatedDelivery: String): Delivery!
    
    # Met à jour le statut et la position GPS
    updateDeliveryStatus(
      id: ID!
      status: String!
      latitude: Float
      longitude: Float
      address: String
      note: String
    ): Delivery!
    
    # Supprime une livraison
    deleteDelivery(id: ID!): Boolean!
  }
`;