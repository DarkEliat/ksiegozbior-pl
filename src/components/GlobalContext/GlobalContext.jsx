import { useState, createContext } from 'react';
import propTypes from 'prop-types';

import { usePageTracking } from '@components/pages';

// eslint-disable-next-line react-refresh/only-export-components
export const GlobalContext = createContext();

export function GlobalContextProvider({ children })
{
  const { previousPage, currentPage } = usePageTracking();
  const [menuVisible, setMenuVisible] = useState(true);

  return (
    <GlobalContext.Provider value={{ menuVisible, setMenuVisible, previousPage, currentPage }}>
      {children}
    </GlobalContext.Provider>
  );
}

GlobalContextProvider.propTypes = {
  children: propTypes.node.isRequired,
};
