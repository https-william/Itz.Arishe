import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Home,
  CreditCard,
  Plane,
  FileCheck,
  Settings,
  Phone,
  LogOut,
  User
} from 'lucide-react';

const Sidebar = () => {
  const router = useRouter();

  const menuItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Expenses', icon: CreditCard, path: '/expenses' },
    { name: 'Trips', icon: Plane, path: '/trips' },
    { name: 'Approvals', icon: FileCheck, path: '/approvals' },
    { name: 'Settings', icon: Settings, path: '/settings' },
    { name: 'Support', icon: Phone, path: '/support' },
  ];

  return (
    <div className="sidebar">
      <div className="user-profile">
        <div className="avatar">
           <User size={32} />
        </div>
        <h3>Janice Chandler</h3>
      </div>

      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.name} className={router.pathname === item.path ? 'active' : ''}>
              <Link href={item.path} className="nav-link">
                  <item.icon size={20} />
                  <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="logo-container">
        <h3>EXPENSIO</h3>
      </div>
    </div>
  );
};

export default Sidebar;
