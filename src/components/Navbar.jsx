import React from 'react';
import { Search, Bell, Menu, Sun } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ pageTitle }) => {
    return (
        <header className="navbar">
            <div className="navbar-left">
                <button className="mobile-toggle">
                    <Menu size={20} />
                </button>
                <h2 className="page-title">{pageTitle}</h2>
            </div>

            <div className="navbar-center">
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="搜尋訂單、產品、報表..." />
                </div>
            </div>

            <div className="navbar-right">
                <button className="nav-action-btn">
                    <Sun size={20} />
                </button>
                <button className="nav-action-btn notification-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
