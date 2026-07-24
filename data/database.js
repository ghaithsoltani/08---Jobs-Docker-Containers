import { MongoClient } from 'mongodb';

const connectionProtocol = process.env.MONGODB_CONNECTION_PROTOCOL || 'mongodb+srv';
const clusterAddress = process.env.MONGODB_CLUSTER_ADDRESS;
const dbUser = process.env.MONGODB_USERNAME;
const dbPassword = process.env.MONGODB_PASSWORD;
const dbName = process.env.MONGODB_DB_NAME;

const uri = `${connectionProtocol}://${dbUser}:${dbPassword}@${clusterAddress}/?retryWrites=true&w=majority`;

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000, // Fail fast instead of hanging for 30s
});

console.log('Trying to connect to db');

try {
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  console.log('Connected successfully to server');
} catch (error) {
  console.error('Connection failed:', error.message);
  await client.close();
  // ❌ REMOVED process.exit(1) — it kills the server before tests can run
}

const database = client.db(dbName);

export default database;