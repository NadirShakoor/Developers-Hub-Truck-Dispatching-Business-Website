import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Info,
  Truck,
  BadgeDollarSign,
  Phone,
  UserRoundPlus,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/about", label: "About Us", icon: Info },
    { to: "/services", label: "Services", icon: Truck },
    { to: "/pricing", label: "Pricing", icon: BadgeDollarSign },
    { to: "/contact", label: "Contact", icon: Phone },
    { to: "/driver-registration", label: "Driver Registration", icon: UserRoundPlus },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-white text-blue-700 shadow"
        : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          
          {/* Logo + Name */}
          <Link to="/" className="flex flex-col leading-tight">
            <div className="flex items-center gap-2 font-bold text-xl tracking-wide">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur">
                <Truck className="w-5 h-5" />
              </div>
              <span>DispatchPro</span>
            </div>

            {/* Your Name Under Logo */}
            <span
              className="text-[10px] sm:text-xs text-white/75 tracking-wider ml-12"
              style={{ fontFamily: "Pacifico, cursive" }}
            >
              By Nadir Shakoor Khatti
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-white/15 transition"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-blue-700 shadow"
                      : "bg-white/10 hover:bg-white/15 text-white"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}