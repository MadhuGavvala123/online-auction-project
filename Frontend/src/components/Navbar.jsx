
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.webp';
import './Navbar.css';

function Navbar() {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const userInfo = localStorage.getItem('user');

        if (userInfo) {
            const userData = JSON.parse(userInfo);

            setUser(userData);
            setIsAdmin(
                userData.isAdmin ||
                userData.email === 'admin@auction.com'
            );
        }
    }, []);

    const handleLogout = () => {
        navigate('/logout');
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    const getLinkClass = (path) => {
        return `nav-link ${isActive(path) ? 'nav-link-active' : ''}`;
    };

    return (
        <div className="navbar-container">
            <header className="heading">
                <h1 className="main-title">
                           <img src={logo}  style={{ width: '100px',height: '100px',}}
           alt="Logo" /> ONLINE AUCTION SYSTEM
                </h1>

                <h2 className="sub-title">
                    Welcome To Home Page!
                </h2>
            </header>

            {/* User Information Section */}
            {user && (
                <div className="user-info">
                    <div className="user-details">
                        <span>Welcome, </span>
                        <span className="user-name">
                            {user.name}!
                        </span>

                        {isAdmin && (
                            <span className="admin-badge">
                                Admin
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="logout-btn-small"
                    >
                        Logout
                    </button>
                </div>
            )}

            {/* Navigation Section */}
            <nav className="nav-options">
                <ul className="nav-list">

                    <li>
                        <Link
                            to="/home"
                            className={getLinkClass('/home')}
                        >
                            HOME
                        </Link>
                    </li>

                    {user && (
                        <>
                            <li>
                                <Link
                                    to="/sell"
                                    className={getLinkClass('/sell')}
                                >
                                    SELL
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/viewbids"
                                    className={getLinkClass('/viewbids')}
                                >
                                    VIEW ALL BIDS
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/winner"
                                    className={getLinkClass('/winner')}
                                >
                                    BID WINNERS
                                </Link>
                            </li>
                        </>
                    )}

                    <li>
                        <Link
                            to="/aboutus"
                            className={getLinkClass('/aboutus')}
                        >
                            ABOUT US
                        </Link>
                    </li>

                    {!user && (
                        <>
                            <li>
                                <Link
                                    to="/signin"
                                    className={getLinkClass('/signin')}
                                >
                                    SIGN IN
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/signup"
                                    className={getLinkClass('/signup')}
                                >
                                    SIGN UP
                                </Link>
                            </li>
                        </>
                    )}

                </ul>
            </nav>

            {/* Footer Section */}
            <footer className="footer">
            </footer>

        </div>
    );
}

export default Navbar;

