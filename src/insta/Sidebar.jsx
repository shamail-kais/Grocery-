import React from 'react';
import { Home, Search, Heart, User, Settings, Compass, Menu, PlusSquare } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '#' },
  { icon: Search, label: 'Search', href: '#' },
  { icon: Compass, label: 'Explore', href: '#' },
  { icon: Heart, label: 'Notifications', href: '#' },
  { icon: PlusSquare, label: 'Create', href: '#' },
  { icon: User, label: 'Profile', href: '#', active: true },
];

const Sidebar = () => {
  const user = { username: 'h/10 rundell.jug', avatar: 'placeholder.jpg' }; // Placeholder data

  return (
    <div className="flex flex-col h-full p-4">
      {/* Header Logo */}
      <div className="flex items-center justify-between py-6 px-2">
        <h1 className="text-2xl font-semibold italic text-black">Instagram</h1>
        <Menu className="w-6 h-6 text-gray-800" />
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <a 
                href={item.href}
                className={`flex items-center p-3 rounded-lg transition-colors 
                  ${item.active 
                    ? 'bg-gray-100 font-bold text-black' 
                    : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <item.icon className={`w-6 h-6 mr-3 ${item.active ? 'fill-black' : ''}`} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Profile/More Section */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <div className="flex items-center p-3 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            {/* Replace with actual image */}
            <div className="w-8 h-8 rounded-full bg-gray-300 mr-3 overflow-hidden">
                {/* <img src={user.avatar} alt="User Avatar" /> */}
            </div>
            <span className="text-sm font-medium text-gray-800">{user.username}</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;