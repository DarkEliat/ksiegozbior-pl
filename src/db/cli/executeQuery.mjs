import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';

import { db } from '@config/firebase.js';

async function executeQuery(queryType, collectionName, data)
{
  const collectionRef = collection(db, collectionName);

  try
  {
    switch (queryType)
    {
      case 'add': // Dodawanie dokumentu
        const docRef = await addDoc(collectionRef, JSON.parse(data));
        console.log(`Dodano dokument z ID: ${docRef.id}`);
        break;

      case 'update': // Aktualizowanie dokumentu
        const { id, ...updateData } = JSON.parse(data); // Zakładamy, że przekazujesz ID dokumentu do aktualizacji
        const docToUpdate = doc(db, collectionName, id);
        await updateDoc(docToUpdate, updateData);
        console.log(`Zaktualizowano dokument o ID: ${id}`);
        break;

      case 'delete': // Usuwanie dokumentu
        const deleteId = data; // Zakładamy, że przekazujesz ID dokumentu do usunięcia jako argument
        const docToDelete = doc(db, collectionName, deleteId);
        await deleteDoc(docToDelete);
        console.log(`Usunięto dokument o ID: ${deleteId}`);
        break;

      case 'get': // Pobieranie dokumentów
        const snapshot = await getDocs(collectionRef);
        const docsList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log('Zawartość kolekcji:');
        console.table(docsList);
        break;

      default:
        console.error('Nieznany typ zapytania. Użyj: add, update, delete lub get.');
    }

    process.exit(0);
  }
  catch (error)
  {
    console.error(`Błąd: ${error.message}`);
    process.exit(1);
  }
}

// Odczytywanie argumentów z terminala
const args = process.argv.slice(2); // Pomija `node` i nazwę pliku

const [queryType, collectionName, data] = args;
if (!queryType || !collectionName)
{
  console.error('❌ Użycie: node executeQuery.mjs <typ_zapytania> <nazwa_kolekcji> [dane]');
  console.error('Przykład dodawania: node query.mjs add "books" \'{"title":"Nowa książka", "author":"Jan Kowalski"}\'');
  process.exit(1);
}

executeQuery(queryType, collectionName, data);
