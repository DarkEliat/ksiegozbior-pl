import { useContext, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { Container, Flex } from '@chakra-ui/react';

import { GlobalContext } from '../GlobalContext';
import NavBar from '../NavBar';
import MainContainer from '../MainContainer';
import LeftSideMenu from '../LeftSideMenu';
import Navigation from '../Navigation';
import Content from '../Content';
import LoadingPlaceholder from '../LoadingPlaceholder';
import VerticalAd from '../VerticalAd';
import Footer from '../Footer/Footer';

export default function Layout()
{
  const { menuVisible } = useContext(GlobalContext);

  return (
    <Container fluid padding={0}>
      <Flex
        direction="column"
        justify="space-between"
        alignContent="center"
        minHeight="100vh"
        backgroundColor="gray.300"
      >
        <NavBar />

        <MainContainer>
          {menuVisible && (
            <LeftSideMenu>
              <Navigation />
            </LeftSideMenu>
          )}

          <Content>
            <Suspense fallback={<LoadingPlaceholder />}>
              <Outlet />
            </Suspense>
          </Content>

          <VerticalAd />
        </MainContainer>

        <Footer />
      </Flex>
    </Container>
  );
}
