import { collection, getDocs, doc, updateDoc, deleteDoc, getDoc, setDoc } from 'firebase/firestore';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

import { db } from '@config/firebase';

const auth = getAuth();
const usersCollection = 'users';

export async function createUserWithEmail(userData)
{
  try
  {
    if (!userData.login || !userData.email || !userData.password || !userData)
      throw new Error('Email, password and user data are required');

    const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
    const user = userCredential.user;

    console.log('Rejestracja udana, UID:', user.uid);

    // Zapis danych użytkownika w Firestore
    await setDoc(doc(db, usersCollection, user.uid), {
      uid: user.uid,
      email: userData.email,
      login: userData.login || '',
      role: 'user', // Domyślnie zwykły użytkownik
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      address: {
        street: userData.street || '',
        buildingNo: userData.buildingNo || '',
        apartmentNo: userData.apartmentNo || '',
        postcode: userData.postcode || '',
        city: userData.city || '',
      },
      createdAt: new Date(),
    });
  }
  catch (error)
  {
    console.error('Błąd podczas rejestracji:', error);
  }
}

export async function loginWithEmail(email, password)
{
  try
  {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('Zalogowano użytkownika:', user.email);
  }
  catch (error)
  {
    console.warn('Błąd podczas logowania:', error);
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
    const [firstName, lastName] = user.displayName.split(' ');

    // Sprawdzenie, czy użytkownik istnieje już w Firestore
    const existingUsers = await getDocs(collection(db, usersCollection));
    const userExists = existingUsers.docs.some(doc => doc.data().uid === user.uid);

    if (!userExists)
    {
      await setDoc(doc(db, usersCollection, user.uid), {
        uid: user.uid,
        email: user.email,
        photoURL: user.photoURL || '',
        role: 'user',
        firstName: firstName || '',
        lastName: lastName || '',
        createdAt: new Date(),
      });
    }

    return user;
  }
  catch (error)
  {
    console.error('Błąd podczas logowania Google:', error);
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
  }
}

export async function getUser(userId)
{
  try
  {
    const userDocRef = doc(db, usersCollection, userId); // Referencja do dokumentu
    console.log('Pobieranie użytkownika:', userId);
    console.log('Referencja:', userDocRef);

    const userSnapshot = await getDoc(userDocRef); // Pobranie dokumentu

    if (userSnapshot.exists())
    {
      console.log('Pobrano użytkownika:', userSnapshot.data());
      return userSnapshot.data();
    }
    else throw new Error('Użytkownik nie istnieje');
  }
  catch (error)
  {
    console.warn('Błąd podczas pobierania użytkownika:', error);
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
  }
}
