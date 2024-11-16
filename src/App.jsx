import { useState } from 'react';

import TopBar from './components/TopBar';
import BasketButton from './components/BasketButton';
import LeftSideMenu from './components/LeftSideMenu';
import VerticalAd from './components/VerticalAd';
import Footer from './components/Footer';

import './App.css';

export default function App()
{
  const [menuVisible, setMenuVisible] = useState(true);

  return (
    <>
      <TopBar menuVisibilityNow={menuVisible} setMenuVisibility={setMenuVisible} />
      <BasketButton />
      {menuVisible ? <LeftSideMenu /> : <></>}
      <VerticalAd />
      <Footer />
    </>
  );
}
