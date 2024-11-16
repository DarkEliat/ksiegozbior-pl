import { useContext } from 'react';

import { GlobalContext } from '../GlobalContext';

import './LeftSideMenuToggleButton.css';

export default function LeftSideMenuToggleButton()
{
  const { menuVisible, setMenuVisible } = useContext(GlobalContext);

  return (
    <button className="LeftSideMenuToggleButton" onClick={() => setMenuVisible(!menuVisible)}>
      ———
      <br />
      ———
      <br />
      ———
    </button>
  );
}
