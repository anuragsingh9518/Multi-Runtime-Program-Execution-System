import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
        FaJs,
        FaHtml5,
        FaCss3Alt,
        FaPython,
        FaJava,
        FaImage,
        FaMicrophone
} from 'react-icons/fa';

const LangItem = ({ to, icon: Icon, activeColor }) => {
        const isMatch = useLocation().pathname === to;
        return (
                <NavLink
                        to={to}
                        className={`p-3 rounded-lg transition-all duration-300 ${isMatch
                                        ? `bg-white/10 text-white shadow-[0_0_15px_${activeColor}] scale-110`
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                >
                        <Icon size={24} className={isMatch ? activeColor : ''} />
                </NavLink>
        );
};

function LangList() {
        return (
                <div className="flex items-center justify-center gap-2 mb-6 p-2 rounded-2xl glass-panel w-fit mx-auto">
                        <LangItem to="/editor/javascript" icon={FaJs} activeColor="text-yellow-400" />
                        <LangItem to="/editor/html" icon={FaHtml5} activeColor="text-orange-500" />
                        <LangItem to="/editor/css" icon={FaCss3Alt} activeColor="text-blue-500" />
                        <LangItem to="/editor/python" icon={FaPython} activeColor="text-blue-400" />
                        <LangItem to="/editor/java" icon={FaJava} activeColor="text-red-500" />
                        <div className="w-px h-6 bg-white/10 mx-2"></div>
                        <LangItem to="/editor/image2text" icon={FaImage} activeColor="text-green-400" />
                        <LangItem to="/editor/voice2text" icon={FaMicrophone} activeColor="text-purple-400" />
                </div>
        );
}

export default LangList;