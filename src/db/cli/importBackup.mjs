import { doc, getDoc, setDoc } from 'firebase/firestore';
import fs from 'fs/promises'; // do zapisu danych do pliku

import { db } from '@config/firebase.js';

// Funkcja importująca dane do kolekcji
async function importToCollection(collectionName, data)
{
  console.log(`📥 Importowanie danych do kolekcji "${collectionName}"...`);

  let successCount = 0;
  let skippedCount = 0;
  let errorCount = 0;

  for (const docData of data)
  {
    const documentId = docData.id; // Zakładamy, że pole `id` zawiera nazwę dokumentu w Firestore
    if (!documentId)
    {
      console.warn('⚠️ Pominięto dokument bez pola `id`.');
      continue;
    }

    const docRef = doc(db, collectionName, documentId);
    const existingDoc = await getDoc(docRef);

    if (existingDoc.exists())
    {
      console.log(`ℹ️ Dokument o ID "${documentId}" już istnieje. Pominięto.`);
      skippedCount++;
      continue;
    }

    try
    {
      await setDoc(docRef, docData); // Ustawiamy dokument z własnym ID
      console.log(`✅ Dodano dokument o ID "${documentId}": ${JSON.stringify(docData)}`);
      successCount++;
    }
    catch (error)
    {
      console.error(`❌ Błąd podczas dodawania dokumentu o ID "${documentId}": ${error.message}`);
      errorCount++;
    }
  }

  console.log(`📊 Podsumowanie importu kolekcji "${collectionName}":`);
  console.log(`   - Dodane dokumenty: ${successCount}`);
  console.log(`   - Pominięte dokumenty (już istniejące): ${skippedCount}`);
  console.log(`   - Błędy przy dodawaniu: ${errorCount}`);
}

// Funkcja importująca dane ze wszystkich kolekcji
async function importAllCollections(backupData)
{
  for (const [collectionName, documents] of Object.entries(backupData))
  {
    await importToCollection(collectionName, documents);
  }
}

// Funkcja odczytująca plik JSON
async function readBackupFile(filePath)
{
  try
  {
    const fileData = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileData);
  }
  catch (error)
  {
    console.error(`❌ Błąd podczas odczytu pliku "${filePath}": ${error.message}`);
    process.exit(1);
  }
}

async function performImport(backupFilePath, collectionArg)
{
  const backupData = await readBackupFile(backupFilePath);

  if (collectionArg === '.all' || collectionArg === '.a')
  {
    console.log('📦 Import wszystkich kolekcji z pliku...');
    await importAllCollections(backupData);
  }
  else
  {
    console.log(`📦 Import jednej kolekcji "${collectionArg}"...`);
    if (!backupData[collectionArg])
    {
      console.error(`❌ W pliku nie znaleziono kolekcji "${collectionArg}".`);
      process.exit(1);
    }
    await importToCollection(collectionArg, backupData[collectionArg]);
  }

  console.log('✅ Import zakończony!');

  process.exit(0);
}

const args = process.argv.slice(2);
const backupFilePath = args[0]; // Ścieżka do pliku JSON
const collectionArg = args[1]; // .all, .a lub nazwa kolekcji

if (!backupFilePath || !collectionArg)
{
  console.error('❌ Użycie: node importBackup.mjs <ścieżka_do_pliku> <.all|.a|nazwa_kolekcji>. Przykłady:');
  console.error('    - Import wszystkich kolekcji: node importBackup.mjs .backups/backup.json .all');
  console.error('    - Import jednej kolekcji: node importBackup.mjs .backups/backup.json books');
  process.exit(1);
}

performImport(backupFilePath, collectionArg);
