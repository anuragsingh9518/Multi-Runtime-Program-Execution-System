import React, { useContext, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { UsedContext } from './App';
import logo from '../assets/new-logo.png';
import {
    FiHome,
    FiLogIn,
    FiUserPlus,
    FiLogOut,
    FiCode,
    FiMenu,
    FiX
} from 'react-icons/fi';

const Sidebar = () => {
    const { state } = useContext(UsedContext);
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const NavItem = ({ to, icon: Icon, label }) => {
        const isActive = location.pathname === to;
        return (
            <NavLink
                to={to}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
          ${isActive
                        ? 'bg-white/10 text-white shadow-lg border border-white/10'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                onClick={() => setIsOpen(false)}
            >
                <Icon className={`text-xl ${isActive ? 'text-blue-400' : 'group-hover:text-blue-400 transition-colors'}`} />
                <span className="font-medium">{label}</span>
            </NavLink>
        );
    };

    return (
        <>
            {/* Mobile Toggle */}
            <button
                className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-black/50 backdrop-blur-md rounded-lg text-white border border-white/10"
                onClick={toggleSidebar}
            >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>

            {/* Sidebar Container */}
            <aside className={`
        fixed top-0 left-0 h-full w-72 z-40
        glass-panel rounded-l-none border-l-0 border-y-0
        flex flex-col p-6
        transition-transform duration-500 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
                {/* Logo */}
                <div className="flex items-center gap-3 mb-10 px-2">
                    <img src={logo} alt="Codo File" className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Devcode
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="flex-1 flex flex-col gap-2">
                    <NavItem to="/" icon={FiHome} label="Home" />

                    {/* Editor Links - Only show if logged in or maybe always show? 
              Based on original routes, anyone can access editors via URL, but let's list them if helpful.
              Actually, let's keep it simple for now as requested.
          */}

                    {!state ? (
                        <>
                            <div className="my-4 border-t border-white/10 mx-2"></div>
                            <NavItem to="/login" icon={FiLogIn} label="Login" />
                            <NavItem to="/register" icon={FiUserPlus} label="Register" />
                        </>
                    ) : (
                        <>
                            <div className="my-4 border-t border-white/10 mx-2"></div>
                            {/* Example of adding more links if user is logged in */}
                            <NavItem to="/logout" icon={FiLogOut} label="Logout" />
                        </>
                    )}
                </nav>

                {/* Footer / User Info */}
                <div className="mt-auto pt-6 border-t border-white/10 text-xs text-gray-500 text-center">
                    &copy; 2026 CodoFile Inc.
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
