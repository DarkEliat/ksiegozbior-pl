import { useState, createContext } from 'react';
import propTypes from 'prop-types';

// eslint-disable-next-line react-refresh/only-export-components
export const GlobalContext = createContext();

export function GlobalContextProvider({ children })
{
  const [menuVisible, setMenuVisible] = useState(true);

  // prettier-ignore
  return (
    <GlobalContext.Provider value={{ menuVisible, setMenuVisible }}>
      {children}
    </GlobalContext.Provider>
  );
}

GlobalContextProvider.propTypes = {
  children: propTypes.node.isRequired,
};
