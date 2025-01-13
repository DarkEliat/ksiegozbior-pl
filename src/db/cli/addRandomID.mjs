import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

import { db } from '@config/firebase.js';

// Funkcja generująca losowy ID (możesz zmodyfikować algorytm)
function generateRandomId(length = 5)
{
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let randomId = '';
  for (let i = 0; i < length; i++)
  {
    randomId += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return randomId;
}

// Funkcja dodająca losowe ID do każdego dokumentu w kolekcji
async function generateRandomIdForDocuments(collectionName, idFieldName = 'customId')
{
  console.log(`🔄 Rozpoczynanie generowania losowych ID dla kolekcji "${collectionName}"...`);
  const startTime = new Date();

  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  const docsList = snapshot.docs;

  if (docsList.length === 0)
  {
    console.warn(`⚠️ Kolekcja "${collectionName}" jest pusta.`);
    process.exit(0);
  }

  console.log(`📄 Liczba dokumentów do aktualizacji: ${docsList.length}`);

  let successCount = 0;
  let errorCount = 0;

  for (const document of docsList)
  {
    try
    {
      const docRef = doc(db, collectionName, document.id);

      // Sprawdzenie, czy pole już istnieje, aby uniknąć nadpisania
      if (document.data()[idFieldName])
      {
        console.log(`ℹ️ Dokument o ID: ${document.id} już posiada pole "${idFieldName}". Pominięto.`);
        continue;
      }

      const randomId = generateRandomId();
      const updateData = { [idFieldName]: randomId };

      await updateDoc(docRef, updateData);
      console.log(`✅ Dodano losowy ID "${randomId}" do dokumentu o ID: ${document.id}`);
      successCount++;
    }
    catch (error)
    {
      console.error(`❌ Błąd podczas aktualizacji dokumentu o ID: ${document.id}. Szczegóły: ${error.message}`);
      errorCount++;
      process.exit(1);
    }
  }

  const endTime = new Date();
  const duration = ((endTime - startTime) / 1000).toFixed(2);

  console.log('✅ Generowanie zakończone.');
  console.log(`📊 Podsumowanie:`);
  console.log(`   - Zaktualizowane dokumenty: ${successCount}`);
  console.log(`   - Dokumenty z błędami: ${errorCount}`);
  console.log(`⏱️ Czas wykonania: ${duration} sekund.`);

  process.exit(0);
}

const collectionName = process.argv[2]; // Nazwa kolekcji
const idFieldName = process.argv[3] || 'id'; // Nazwa pola ID (opcjonalnie)

if (!collectionName)
{
  console.error(
    '❌ Użycie: node addRandomID.mjs <nazwa_kolekcji> [nazwa_pola]. Przykład: node addRandomId.mjs books uniqueId'
  );
  process.exit(1);
}

generateRandomIdForDocuments(collectionName, idFieldName);
