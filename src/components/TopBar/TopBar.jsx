import LeftSideMenuToggleButton from '../LeftSideMenuToggleButton';
import Logo from '../Logo';
import SearchBar from '../SearchBar';
import BasketButton from '../BasketButton';
import ProfileButton from '../ProfileButton';

import './TopBar.css';

export default function TopBar()
{
  return (
    <header id="TopBar">
      <LeftSideMenuToggleButton />
      <Logo />
      <SearchBar />
      <BasketButton />
      <ProfileButton />
    </header>
  );
}
