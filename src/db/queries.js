import { collection, getDocs, query } from 'firebase/firestore';

import { db } from '@config/firebase';

export async function get(collectionName, conditions)
{
  try
  {
    const queryToSend = query(collection(db, collectionName), conditions);
    const querySnapshot = await getDocs(queryToSend);

    let data = [];
    querySnapshot.forEach(doc =>
    {
      data.push({ id: doc.id, ...doc.data() });
    });

    return data;
  }
  catch (error)
  {
    console.error(`Błąd podczas wykonywania zapytania: '${conditions}' dla kolekcji '${collectionName}':`, error);
  }
}
