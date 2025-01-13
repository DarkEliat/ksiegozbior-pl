import { collection, getDocs } from 'firebase/firestore';
import fs from 'fs/promises'; // do zapisu danych do pliku

import { db } from '@config/firebase.js';

// Lista kolekcji do backupu
const predefinedCollections = ['books', 'users', 'orders'];

async function backupCollection(collectionName)
{
  console.log(`📥 Pobieranie danych z kolekcji "${collectionName}"...`);
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  const documents = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
  return documents;
}

async function backupAllCollections()
{
  const backupData = {};
  for (const collectionName of predefinedCollections)
  {
    backupData[collectionName] = await backupCollection(collectionName);
  }
  return backupData;
}

async function saveBackupToFile(data, filePath)
{
  try
  {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`✅ Backup zapisano do pliku: ${filePath}`);
  }
  catch (error)
  {
    console.error(`❌ Błąd podczas zapisu pliku: ${error.message}`);
  }
}

async function performBackup(arg)
{
  let backupData = {};

  if (arg === '.all' || arg === '.a')
  {
    arg = 'ALL';
    console.log('📦 Rozpoczynam backup wszystkich kolekcji...');
    backupData = await backupAllCollections();
  }
  else
  {
    console.log(`📦 Rozpoczynam backup kolekcji "${arg}"...`);
    backupData[arg] = await backupCollection(arg);
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filePath = `.backups/DB_Backup_${arg}_${timestamp}.json`;

  await saveBackupToFile(backupData, filePath).then(() => process.exit(0));
}

const args = process.argv.slice(2); // Pobieramy argumenty od użytkownika
const backupArg = args[0]; // Pierwszy argument użytkownika

if (!backupArg)
{
  console.error('❌ Użycie: node createBackup.mjs <.all | .a | nazwa_kolekcji>. Przykłady:');
  console.error('   - Backup wszystkich kolekcji: node createBackup.mjs .all');
  console.error('   - Backup jednej kolekcji: node createBackup.mjs books');
  process.exit(1);
}

performBackup(backupArg);
