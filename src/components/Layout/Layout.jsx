import { useContext, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { GlobalContext } from '../GlobalContext';
import TopBar from '../TopBar';
import MainContainer from '../MainContainer';
import LeftSideMenu from '../LeftSideMenu';
import Navigation from '../Navigation';
import Content from '../Content';
import LoadingPlaceholder from '../LoadingPlaceholder';
import VerticalAd from '../VerticalAd';
import Footer from '../Footer';

export default function Layout()
{
  const { menuVisible } = useContext(GlobalContext);

  return (
    <>
      <TopBar />

      <MainContainer>
        {menuVisible ? (
          <LeftSideMenu>
            <Navigation />
          </LeftSideMenu>
        ) : (
          <></>
        )}
        <Content>
          <Suspense fallback={<LoadingPlaceholder />}>
            <Outlet />
          </Suspense>
        </Content>
        <VerticalAd />
      </MainContainer>

      <Footer />
    </>
  );
}
