import { MongoClient } from 'mongodb';

const url = "mongodb+srv://vinitrinda5005_db_user:kTQeB5bwbP3P4vrs@base.4ipokqu.mongodb.net/"
const client = new MongoClient(url);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("MongoDB connected!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
