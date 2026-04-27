import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Music, BarChart2 } from 'lucide-react';

const BottomNav: React.FC = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={24} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/read" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <BookOpen size={24} />
        <span>Read</span>
      </NavLink>
      <NavLink to="/phonics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Music size={24} />
        <span>Phonics</span>
      </NavLink>
      <NavLink to="/progress" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <BarChart2 size={24} />
        <span>Progress</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
