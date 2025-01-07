import { collection, addDoc, getDocs, query, where, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

export async function addBook(title, author, price, stock)
{
  if (!title || !author || price === undefined || stock === undefined)
  {
    throw new Error('All book details are required');
  }

  try
  {
    const docRef = await addDoc(collection(db, 'books'), {
      title: title,
      author: author,
      price: price,
      stock: stock,
    });
    console.log('Dodano książkę z ID: ', docRef.id);
  }
  catch (e)
  {
    console.error('Błąd podczas dodawania dokumentu: ', e);
  }
}

export async function getBooks()
{
  try
  {
    const querySnapshot = await getDocs(collection(db, 'books'));
    querySnapshot.forEach(doc =>
    {
      console.log(`${doc.id} =>`, doc.data());
    });
  }
  catch (e)
  {
    console.error('Błąd podczas pobierania dokumentów: ', e);
    throw e;
  }
}

export async function updateBook(bookId, updatedData)
{
  if (!bookId || !updatedData)
  {
    throw new Error('Book ID and updated data are required');
  }

  const bookRef = doc(db, 'books', bookId);

  try
  {
    await updateDoc(bookRef, updatedData);
    console.log('Zaktualizowano książkę z ID: ', bookId);
  }
  catch (e)
  {
    console.error('Błąd podczas aktualizacji dokumentu: ', e);
    throw e;
  }
}

export async function deleteBook(bookId)
{
  await deleteDoc(doc(db, 'books', bookId));
  console.log('Książka została usunięta.');
}

export async function getBooksByCategory(category)
{
  if (!category)
  {
    throw new Error('Category is required');
  }

  try
  {
    const q = query(collection(db, 'books'), where('category', '==', category));
    const querySnapshot = await getDocs(q);
    const books = [];
    querySnapshot.forEach(doc =>
    {
      books.push({ id: doc.id, ...doc.data() });
    });
    return books;
  }
  catch (e)
  {
    console.error('Błąd podczas pobierania dokumentów: ', e);
    throw e;
  }
}
