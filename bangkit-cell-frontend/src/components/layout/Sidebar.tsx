import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Smartphone, ShoppingCart, Repeat, Package, FileText, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Service HP', href: '/service', icon: Smartphone },
    { name: 'Penjualan', href: '/pos', icon: ShoppingCart },
    { name: 'HP Second', href: '/phones', icon: Repeat },
    { name: 'Stok Sparepart', href: '/inventory', icon: Package },
    { name: 'Laporan', href: '/reports', icon: FileText },
    { name: 'Pengaturan', href: '/settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col w-64 bg-primary text-white h-screen fixed left-0 top-0 overflow-y-auto z-20">
      <div className="p-6 border-b border-blue-800">
        <h1 className="text-2xl font-bold">Bangkit Cell</h1>
        <p className="text-xs text-blue-300 mt-1">Management System</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              clsx(
                'flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'text-blue-100 hover:bg-blue-800 hover:text-white'
              )
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-800">
        <button className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-200 hover:text-red-100 hover:bg-red-900/20 rounded-lg transition-colors">
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
