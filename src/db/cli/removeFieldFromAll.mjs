import { collection, doc, getDocs, updateDoc, deleteField } from 'firebase/firestore';

import { db } from '@config/firebase.js';

async function removeFieldFromAll(collectionName, fieldName)
{
  console.log(`🔄 Rozpoczynanie usuwania pola "${fieldName}" z kolekcji "${collectionName}"...`);
  const startTime = new Date();

  if (typeof collectionName !== 'string' || collectionName.trim() === '')
  {
    console.error('❌ Błąd: Podano niepoprawną nazwę kolekcji.');
    process.exit(1);
  }
  if (typeof fieldName !== 'string' || fieldName.trim() === '')
  {
    console.error('❌ Błąd: Podano niepoprawną nazwę pola.');
    process.exit(1);
  }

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
      const updateData = { [fieldName]: deleteField() }; // Usunięcie pola przez `deleteField()`
      await updateDoc(docRef, updateData);
      console.log(`✅ Usunięto pole "${fieldName}" z dokumentu o ID: ${document.id}`);
      successCount++;
    }
    catch (error)
    {
      console.error(`❌ Błąd podczas aktualizacji dokumentu o ID: ${document.id}. Szczegóły: ${error.message}`);
      errorCount++;
    }
  }

  const endTime = new Date();
  const duration = ((endTime - startTime) / 1000).toFixed(2);

  console.log('✅ Usuwanie zakończone.');
  console.log(`📊 Podsumowanie:`);
  console.log(`   - Dokumenty z usuniętym polem: ${successCount}`);
  console.log(`   - Dokumenty z błędami: ${errorCount}`);
  console.log(`⏱️ Czas wykonania: ${duration} sekund.`);

  process.exit(0);
}

const args = process.argv.slice(2); // Pomija `node` i nazwę pliku

const [collectionName, fieldName] = args;

if (!collectionName || !fieldName)
{
  console.error(
    '❌ Użycie: node removeFieldFromAll.mjs <nazwa_kolekcji> <nazwa_pola>. Przykład: node removeField.mjs books recommended'
  );
  process.exit(1);
}

removeFieldFromAll(collectionName, fieldName);
