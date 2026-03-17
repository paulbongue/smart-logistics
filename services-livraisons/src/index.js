import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import mongoose from 'mongoose';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

// ── Connexion MongoDB ────────────────────
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo-livraisons:27017/livraisons_db';

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('✅ Connecté à MongoDB');
  } catch (err) {
    console.error('❌ Erreur MongoDB:', err);
    // Retry après 5s (utile au démarrage du conteneur)
    setTimeout(connectDB, 5000);
  }
}

// ── Démarrage Apollo Server ──────────────
async function startServer() {
  await connectDB();

  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000, host: '0.0.0.0' }
  });

  console.log(`🚀 Service Livraisons GraphQL prêt sur ${url}`);
}

startServer();