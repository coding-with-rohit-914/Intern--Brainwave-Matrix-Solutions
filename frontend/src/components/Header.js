import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState('login');

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const openLoginModal = () => {
        setAuthMode('login');
        setShowAuthModal(true);
    };

    const openRegisterModal = () => {
        setAuthMode('register');
        setShowAuthModal(true);
    };

    const closeAuthModal = () => {
        setShowAuthModal(false);
    };

    return (
        <>
            <header className="header">
                <div className="container">
                    <Link to="/" className="logo">
                        <h1>BlogWave</h1>
                    </Link>

                    <nav className="nav">
                        <Link to="/" className="nav-link">Home</Link>

                        {user ? (
                            <div className="user-menu">
                                <Link to="/create" className="nav-link create-btn">
                                    Write Post
                                </Link>
                                <Link to="/profile" className="nav-link">
                                    Profile
                                </Link>
                                <button onClick={handleLogout} className="logout-btn">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="auth-buttons">
                                <button onClick={openLoginModal} className="login-btn">
                                    Login
                                </button>
                                <button onClick={openRegisterModal} className="register-btn">
                                    Sign Up
                                </button>
                            </div>
                        )}
                    </nav>
                </div>
            </header>

            <AuthModal
                show={showAuthModal}
                mode={authMode}
                onClose={closeAuthModal}
                onSwitchMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            />
        </>
    );
};

export default Header;