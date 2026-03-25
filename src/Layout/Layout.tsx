import { Outlet } from 'react-router-dom';

import { LayoutProps } from './config/types';
import SideBar from '@widgets/Sidebar';
import Navbar from '@widgets/Navbar/Navbar';


const Layout: React.FC<LayoutProps> = () => {
  return (
    <div id="dashboard">
      <div className="flex h-screen">
        <SideBar />
        <div className="flex-1 overflow-y-auto px-5 pt-2 pb-10 bg-lightGray dark:bg-gray-600">
          <div>
            <Navbar />
          </div>
          <div className="mt-2">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
