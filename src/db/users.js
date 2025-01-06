import { db } from '../config/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

const auth = getAuth();
const usersCollection = 'users';

export async function createUserWithEmail(email, password, userData)
{
  if (!email || !password || !userData)
  {
    throw new Error('Email, password and user data are required');
  }

  try
  {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('Rejestracja udana, UID:', user.uid);

    // Zapis danych użytkownika w Firestore
    await addDoc(collection(db, usersCollection), {
      uid: user.uid,
      email: email,
      displayName: userData.displayName || '',
      role: userData.role || 'user', // Domyślnie zwykły użytkownik
      createdAt: new Date(),
    });

    return user;
  }
  catch (error)
  {
    console.error('Błąd podczas rejestracji:', error);
    throw error;
  }
}

export async function loginWithEmail(email, password)
{
  try
  {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('Zalogowano użytkownika:', user.email);
    return user;
  }
  catch (error)
  {
    console.error('Błąd podczas logowania:', error);
    throw error;
  }
}

export async function loginWithGoogle()
{
  try
  {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;

    console.log('Zalogowano użytkownika Google:', user.displayName);

    // Sprawdzenie, czy użytkownik istnieje już w Firestore
    const existingUsers = await getDocs(collection(db, usersCollection));
    const userExists = existingUsers.docs.some(doc => doc.data().uid === user.uid);

    if (!userExists)
    {
      // Dodanie użytkownika, jeśli nie istnieje
      await addDoc(collection(db, usersCollection), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
        role: 'user',
        createdAt: new Date(),
      });
    }

    return user;
  }
  catch (error)
  {
    console.error('Błąd podczas logowania Google:', error);
    throw error;
  }
}

export async function logoutUser()
{
  try
  {
    await signOut(auth);
    console.log('Wylogowano użytkownika.');
  }
  catch (error)
  {
    console.error('Błąd podczas wylogowania:', error);
    throw error;
  }
}

export async function getAllUsers()
{
  try
  {
    const querySnapshot = await getDocs(collection(db, usersCollection));
    const users = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log('Pobrano użytkowników:', users);
    return users;
  }
  catch (error)
  {
    console.error('Błąd podczas pobierania użytkowników:', error);
    throw error;
  }
}

export async function updateUser(userId, updatedData)
{
  try
  {
    const userDocRef = doc(db, usersCollection, userId);
    await updateDoc(userDocRef, updatedData);
    console.log('Zaktualizowano dane użytkownika:', userId);
  }
  catch (error)
  {
    console.error('Błąd podczas aktualizacji użytkownika:', error);
    throw error;
  }
}

export async function deleteUser(userId)
{
  try
  {
    await deleteDoc(doc(db, usersCollection, userId));
    console.log('Usunięto użytkownika:', userId);
  }
  catch (error)
  {
    console.error('Błąd podczas usuwania użytkownika:', error);
    throw error;
  }
}
