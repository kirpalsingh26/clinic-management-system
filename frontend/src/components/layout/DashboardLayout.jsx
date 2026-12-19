import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileSidebar from './MobileSidebar';
import Footer from './Footer';

function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="app-shell"><Sidebar /><MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} /><div className="app-content"><Header onMenuClick={() => setMenuOpen(true)} /><main className="page-content"><Outlet /></main><Footer /></div></div>;
}
export default DashboardLayout;
