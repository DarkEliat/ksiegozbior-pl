import { useContext } from 'react';

import { GlobalContext } from '@contexts/GlobalContext';

export default function useBasket()
{
  return useContext(GlobalContext).basket;
}
