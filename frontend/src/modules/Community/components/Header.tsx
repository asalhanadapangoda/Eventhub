import React from 'react';
import { TraceNavbar } from '../../../common/TraceNavbar';

export const Header: React.FC = () => {
  return <TraceNavbar activeKey="community" fixed />;
};

export default Header;
