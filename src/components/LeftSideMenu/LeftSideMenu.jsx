import propTypes from 'prop-types';

import './LeftSideMenu.css';

export default function LeftSideMenu({ children })
{
  return <div id="LeftSideMenu">{children}</div>;
}

LeftSideMenu.propTypes = {
  children: propTypes.node.isRequired,
};
