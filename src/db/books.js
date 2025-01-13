import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc, where } from 'firebase/firestore';

import { db } from '@config/firebase';
import { get } from '@db/queries';

const booksCollection = 'books';

export async function addBook(title, author, price, stock)
{
  if (!title || !author || price === undefined || stock === undefined) throw new Error('All book details are required');

  try
  {
    const docRef = await addDoc(collection(db, booksCollection), {
      title: title,
      author: author,
      price: price,
      stock: stock,
    });
    console.log('Dodano książkę z ID: ', docRef.id);
  }
  catch (error)
  {
    console.error('Błąd podczas dodawania dokumentu: ', error);
  }
}

export async function getBookById(id)
{
  try
  {
    if (!id) throw new Error('ID is required');

    let book = await get(booksCollection, where('id', '==', id));

    if (!book) throw new Error(`Book with ID '${id}' not found`);

    if (Array.isArray(book)) book = book[0];

    return book;
  }
  catch (error)
  {
    console.error(`Błąd podczas pobierania ksiązki o ID '${id}':`, error);
  }
}

export async function getBooksByAuthor(author, exceptForId = '')
{
  try
  {
    if (!author) throw new Error('Author is required');

    const books = await get(booksCollection, where('author', '==', author));

    if (exceptForId) return books.filter(book => book.id !== exceptForId);

    return books;
  }
  catch (error)
  {
    console.error(`Błąd podczas pobierania ksiązki autora '${author}':`, error);
  }
}

export async function getBooksByCategory(category)
{
  try
  {
    if (!category) throw new Error('Category is required');

    return await get(booksCollection, where('category', '==', category));
  }
  catch (error)
  {
    console.error(`Błąd podczas pobierania książek o kategorii '${category}':`, error);
  }
}

export async function getRecommendedBooks()
{
  try
  {
    return await get(booksCollection, where('recommended', '==', true));
  }
  catch (error)
  {
    console.error('Błąd podczas pobierania rekomendowanych książek: ', error);
  }
}

export async function getAllBooks()
{
  try
  {
    const querySnapshot = await getDocs(collection(db, booksCollection));
    querySnapshot.forEach(doc =>
    {
      console.log(`${doc.id} =>`, doc.data());
    });
  }
  catch (error)
  {
    console.error('Błąd podczas pobierania dokumentów: ', error);
  }
}

export async function updateBook(bookId, updatedData)
{
  try
  {
    if (!bookId || !updatedData) throw new Error('Book ID and updated data are required');

    const bookRef = doc(db, booksCollection, bookId);

    await updateDoc(bookRef, updatedData);
    console.log('Zaktualizowano książkę z ID: ', bookId);
  }
  catch (error)
  {
    console.error('Błąd podczas aktualizacji dokumentu: ', error);
  }
}

export async function deleteBook(bookId)
{
  await deleteDoc(doc(db, booksCollection, bookId));

  console.log('Książka została usunięta.');
}
