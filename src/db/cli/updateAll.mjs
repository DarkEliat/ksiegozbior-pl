import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';

import { db } from '@config/firebase.js';

function parseFieldValue(fieldValue)
{
  if (fieldValue.toLowerCase() === 'true') return true;
  if (fieldValue.toLowerCase() === 'false') return false;
  if (!isNaN(fieldValue) && fieldValue.trim() !== '') return Number(fieldValue);
  try
  {
    const parsed = JSON.parse(fieldValue);
    if (typeof parsed === 'object') return parsed;
  }
  catch (e)
  {}
  return fieldValue;
}

async function updateAll(collectionName, fieldName, fieldValue)
{
  console.log(`🔄 Rozpoczynanie aktualizacji kolekcji "${collectionName}"...`);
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

  const parsedValue = parseFieldValue(fieldValue);
  console.log(`📝 Dodawane pole: "${fieldName}" z wartością: ${JSON.stringify(parsedValue)}`);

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
      const updateData = { [fieldName]: parsedValue };
      await updateDoc(docRef, updateData);
      console.log(`✅ Zaktualizowano dokument o ID: ${document.id}`);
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

  console.log('✅ Aktualizacja zakończona.');
  console.log(`📊 Podsumowanie:`);
  console.log(`    - Zaktualizowane dokumenty: ${successCount}`);
  console.log(`    - Dokumenty z błędami: ${errorCount}`);
  console.log(`⏱️ Czas wykonania: ${duration} sekund.`);

  process.exit(0);
}

// Odczytywanie argumentów z terminala
const args = process.argv.slice(2); // Pomija `node` i nazwę pliku

const [collectionName, fieldName, fieldValue] = args;
if (!collectionName || !fieldName || fieldValue === undefined)
{
  console.error(
    '❌ Użycie: node updateAll.mjs <nazwa_kolekcji> <nazwa_pola> <wartość_pola>. Przykład: node updateAll.mjs books recommended false'
  );
  process.exit(1);
}

updateAll(collectionName, fieldName, fieldValue);
