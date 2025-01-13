import { collection, addDoc } from 'firebase/firestore';
import fs from 'fs/promises'; // do odczytu plików JSON

import { db } from '@config/firebase.js';

// Funkcja importująca dane z pliku JSON
async function importDataFromFile(jsonFilePath)
{
  try
  {
    console.log(`📂 Otwieranie pliku ${jsonFilePath}...`);
    const fileData = await fs.readFile(jsonFilePath, 'utf-8');
    const jsonData = JSON.parse(fileData);

    // Pobranie pierwszego klucza obiektu jako nazwy kolekcji
    const [collectionName, dataArray] = Object.entries(jsonData)[0];
    if (!Array.isArray(dataArray))
    {
      throw new Error(`Wartość pod kluczem "${collectionName}" nie jest tablicą.`);
    }

    console.log(`📚 Rozpoczynam import do kolekcji "${collectionName}"...`);
    let successCount = 0;
    let errorCount = 0;

    for (const dataItem of dataArray)
    {
      try
      {
        await addDoc(collection(db, collectionName), dataItem);
        console.log(`✅ Dodano dokument: ${JSON.stringify(dataItem)}`);
        successCount++;
      }
      catch (error)
      {
        console.error(`❌ Błąd podczas dodawania dokumentu: ${error.message}`);
        errorCount++;
      }
    }

    console.log('✅ Import zakończony!');
    console.log(`📊 Podsumowanie:`);
    console.log(`   - Dodane dokumenty: ${successCount}`);
    console.log(`   - Błędy przy dodawaniu: ${errorCount}`);

    process.exit(0);
  }
  catch (error)
  {
    console.error(`❌ Wystąpił błąd: ${error.message}`);
    process.exit(1);
  }
}

// Pobranie argumentów z terminala
const jsonFilePath = process.argv[2]; // Ścieżka do pliku .json

if (!jsonFilePath)
{
  console.error('❌ Użycie: node importFromJson.mjs <ścieżka_do_pliku.json>');
  console.log(process.argv);
  process.exit(1);
}

importDataFromFile(jsonFilePath);
