import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

const ordersCollection = 'orders';

// Dodawanie zamówienia
export async function addOrder(userId, items, totalPrice, status = 'pending')
{
  if (!userId || !items || !totalPrice) throw new Error('Wszystkie dane zamówienia są wymagane');

  try
  {
    const docRef = await addDoc(collection(db, ordersCollection), {
      userId: userId,
      items: items, // lista obiektów { bookId, quantity }
      totalPrice: totalPrice,
      status: status, // np. 'pending', 'completed', 'canceled'
      createdAt: new Date(),
    });
    console.log('Dodano zamówienie z ID:', docRef.id);
    return docRef.id;
  }
  catch (e)
  {
    console.error('Błąd podczas dodawania zamówienia:', e);
    throw e;
  }
}

// Pobieranie wszystkich zamówień
export async function getOrders()
{
  try
  {
    const querySnapshot = await getDocs(collection(db, ordersCollection));
    const orders = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log('Pobrano zamówienia:', orders);
    return orders;
  }
  catch (e)
  {
    console.error('Błąd podczas pobierania zamówień:', e);
    throw e;
  }
}

// Aktualizacja zamówienia
export async function updateOrder(orderId, updatedData)
{
  if (!orderId || !updatedData) throw new Error('ID zamówienia i dane do aktualizacji są wymagane');

  try
  {
    const orderRef = doc(db, ordersCollection, orderId);
    await updateDoc(orderRef, updatedData);
    console.log('Zaktualizowano zamówienie z ID:', orderId);
  }
  catch (e)
  {
    console.error('Błąd podczas aktualizacji zamówienia:', e);
    throw e;
  }
}

// Usuwanie zamówienia
export async function deleteOrder(orderId)
{
  if (!orderId) throw new Error('ID zamówienia jest wymagane');

  try
  {
    await deleteDoc(doc(db, ordersCollection, orderId));
    console.log('Usunięto zamówienie:', orderId);
  }
  catch (e)
  {
    console.error('Błąd podczas usuwania zamówienia:', e);
    throw e;
  }
}
