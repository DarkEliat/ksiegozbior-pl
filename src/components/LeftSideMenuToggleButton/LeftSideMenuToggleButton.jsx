import propTypes from 'prop-types';

import './LeftSideMenuToggleButton.css';

export default function LeftSideMenuToggleButton({ menuVisibilityNow, setMenuVisibility })
{
  return (
    <button className="LeftSideMenuToggleButton" onClick={() => setMenuVisibility(!menuVisibilityNow)}>
      ————
      <br />
      ————
      <br />
      ————
    </button>
  );
}

LeftSideMenuToggleButton.propTypes = {
  menuVisibilityNow: propTypes.bool.isRequired,
  setMenuVisibility: propTypes.func.isRequired,
};
