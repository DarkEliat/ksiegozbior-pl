import { useEffect, useMemo, useState } from 'react';
import propTypes from 'prop-types';

import { GlobalContext } from '@contexts/GlobalContext';
import { usePageTracking } from '@components/pages';
import { toaster } from '@ui/toaster';

export default function GlobalContextProvider({ children })
{
  const { previousPage, currentPage } = usePageTracking();
  const [menuVisible, setMenuVisible] = useState(() =>
  {
    // Odczyt stanu menuVisible z localStorage
    const savedMenuVisible = localStorage.getItem('GlobalContext_MenuVisible');
    return savedMenuVisible ? JSON.parse(savedMenuVisible) : true; // Domyślnie true
  });

  const [basketItems, setBasketItems] = useState(() =>
  {
    // Odczyt koszyka z localStorage
    const savedBasket = localStorage.getItem('GlobalContext_Basket');
    return savedBasket ? JSON.parse(savedBasket) : [];
  });

  const items = useMemo(() =>
  {
    const getBasketTotal = () => basketItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const getBasketQuantity = () => basketItems.reduce((acc, item) => acc + item.quantity, 0);
    const hasBookWithId = id => basketItems.some(item => item.id === id);
    const addToBasket = item =>
    {
      setBasketItems(prevItems =>
      {
        const itemExists = prevItems.find(i => i.id === item.id);

        toaster.create({
          title: 'Dodano książkę do koszyka',
          type: 'success',
        });

        if (itemExists)
        {
          // Jeśli produkt już jest w koszyku, zwiększ ilość
          return prevItems.map(i => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
        }
        else return [...prevItems, { ...item, quantity: 1 }];
      });
    };
    const removeFromBasket = id => setBasketItems(prevItems => prevItems.filter(item => item.id !== id));
    const setQuantity = (id, quantity) =>
      setBasketItems(prevItems => prevItems.map(item => (item.id === id ? { ...item, quantity } : item)));
    const clearBasket = () => setBasketItems([]);

    return {
      menuVisible,
      setMenuVisible,
      previousPage,
      currentPage,
      basket: {
        items: basketItems,
        total: getBasketTotal,
        quantity: getBasketQuantity,
        hasBookWithId,
        add: addToBasket,
        remove: removeFromBasket,
        setQuantity,
        clear: clearBasket,
      },
    };
  }, [menuVisible, previousPage, currentPage, basketItems]);

  // Zapis menuVisible do localStorage
  useEffect(() =>
  {
    localStorage.setItem('GlobalContext_MenuVisible', JSON.stringify(menuVisible));
  }, [menuVisible]);

  // Zapis koszyka do localStorage
  useEffect(() =>
  {
    localStorage.setItem('GlobalContext_Basket', JSON.stringify(basketItems));
  }, [basketItems]);

  return <GlobalContext.Provider value={items}>{children}</GlobalContext.Provider>;
}

GlobalContextProvider.propTypes = {
  children: propTypes.node.isRequired,
};
