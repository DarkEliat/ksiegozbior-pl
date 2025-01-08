import { useContext, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { Container, Flex } from '@chakra-ui/react';

import { GlobalContext } from '@components/GlobalContext';
import NavBar from '@components/NavBar';
import MainContainer from '@components/MainContainer';
import LeftSideMenu from '@components/LeftSideMenu';
import Navigation from '@components/Navigation';
import Content from '@components/Content';
import LoadingPlaceholder from '@components/LoadingPlaceholder';
import VerticalAd from '@components/VerticalAd';
import Footer from '@components/Footer';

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
