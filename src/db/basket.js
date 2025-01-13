import { auth, db } from '@config/firebase';

import { userBasket } from '@contexts/GlobalContext/hooks';

export async function updateBasket()
{
  const user = auth.currentUser;
  const basket = userBasket();

  try
  {
    auth.onAuthStateChanged(async user =>
    {
      if (user)
      {
        const userId = user.uid;
        const userRef = db.collection('users').doc(userId);
        await userRef.set({ basket: basket });
      }
    });
  }
  catch (error)
  {
    console.error(`Błąd przy aktualizacji koszyka usera '${user}': `, error);
  }
}
