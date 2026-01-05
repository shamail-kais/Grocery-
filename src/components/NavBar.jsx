import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">
              OceanTrack
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <NavItem label="Home" />
            <NavItem label="Services" />
            <NavItem label="Bookings" />
            <NavItem label="Contact" />
          </div>

          {/* Buttons */}
          <div className="hidden md:flex space-x-3">
            <button className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
              Login
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="text-gray-700 focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 py-3 space-y-3">
            <MobileNavItem label="Home" />
            <MobileNavItem label="Services" />
            <MobileNavItem label="Bookings" />
            <MobileNavItem label="Contact" />
            <button className="w-full py-2 text-blue-600 border border-blue-600 rounded-lg">
              Login
            </button>
            <button className="w-full py-2 text-white bg-blue-600 rounded-lg">
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavItem({ label }) {
  return (
    <a
      href="#"
      className="text-gray-700 hover:text-blue-600 font-medium"
    >
      {label}
    </a>
  );
}

function MobileNavItem({ label }) {
  return (
    <a
      href="#"
      className="block text-gray-700 hover:text-blue-600 font-medium"
    >
      {label}
    </a>
  );
}
