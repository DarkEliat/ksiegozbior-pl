import { useContext } from 'react';

import { GlobalContext } from './components/GlobalContext';
import TopBar from './components/TopBar';
import MainContainer from './components/MainContainer';
import LeftSideMenu from './components/LeftSideMenu';
import Content from './components/Content';
import VerticalAd from './components/VerticalAd';
import Footer from './components/Footer';

import './App.css';

export default function App()
{
  const { menuVisible } = useContext(GlobalContext);

  return (
    <>
      <TopBar />

      <MainContainer>
        {menuVisible ? <LeftSideMenu /> : <></>}
        <Content>
          Content
        </Content>
        <VerticalAd />
      </MainContainer>

      <Footer />
    </>
  );
}
