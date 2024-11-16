import propTypes from 'prop-types';

import LeftSideMenuToggleButton from '../LeftSideMenuToggleButton';
import Logo from '../Logo';
import SearchBar from '../SearchBar';
import BasketButton from '../BasketButton';
import ProfileButton from '../ProfileButton';

export default function TopBar({ menuVisibilityNow, setMenuVisibility })
{
  return (
    <div id="TopBar">
      <LeftSideMenuToggleButton menuVisibilityNow={menuVisibilityNow} setMenuVisibility={setMenuVisibility} />
      <Logo />
      <SearchBar />
      <BasketButton />
      <ProfileButton />
    </div>
  );
}

TopBar.propTypes = {
  menuVisibilityNow: propTypes.bool.isRequired,
  setMenuVisibility: propTypes.func.isRequired,
};
