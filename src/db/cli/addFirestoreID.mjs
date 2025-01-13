import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

import { db } from '@config/firebase.js';

// Funkcja dodająca pole `id` z wartością równą nazwie dokumentu
async function addDocumentIdField(collectionName, idFieldName = 'documentId')
{
  console.log(`🔄 Rozpoczynanie dodawania pola "${idFieldName}" do kolekcji "${collectionName}"...`);
  const startTime = new Date();

  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  const docsList = snapshot.docs;

  if (docsList.length === 0)
  {
    console.warn(`⚠️ Kolekcja "${collectionName}" jest pusta.`);
    return;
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

      const updateData = { [idFieldName]: document.id };

      await updateDoc(docRef, updateData);
      console.log(`✅ Dodano pole "${idFieldName}" z wartością "${document.id}" do dokumentu.`);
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

  console.log('✅ Aktualizacja zakończona.');
  console.log(`📊 Podsumowanie:`);
  console.log(`   - Zaktualizowane dokumenty: ${successCount}`);
  console.log(`   - Dokumenty z błędami: ${errorCount}`);
  console.log(`⏱️ Czas wykonania: ${duration} sekund.`);

  process.exit(0);
}

const collectionName = process.argv[2]; // Nazwa kolekcji
const idFieldName = process.argv[3] || 'id'; // Nazwa pola (opcjonalnie)

if (!collectionName)
{
  console.error(
    '❌ Użycie: node addFirestoreId.mjs <nazwa_kolekcji> [nazwa_pola]. Przykład: node addFirestoreId.mjs books firestoreId'
  );
  process.exit(1);
}

addDocumentIdField(collectionName, idFieldName);
