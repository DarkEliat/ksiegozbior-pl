import admin from 'firebase-admin';
import { Storage } from '@google-cloud/storage';

const firestore = admin.firestore();
const storage = new Storage();

export async function backupFirestoreData()
{
  const collections = await firestore.listCollections();
  for (const collection of collections)
  {
    const snapshot = await collection.get();
    const data = [];
    snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() }));
    await saveToStorage(collection.id, data);
  }
}

export async function saveToStorage(collectionName, data)
{
  const bucketName = 'your-bucket-name';
  const fileName = `${collectionName}.json`;
  const file = storage.bucket(bucketName).file(fileName);
  await file.save(JSON.stringify(data));
}
