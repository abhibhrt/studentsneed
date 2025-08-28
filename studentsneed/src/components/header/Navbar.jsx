import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        // check localStorage for student
        const storedUser = localStorage.getItem("student");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("student");
        setUser(null);
        navigate("/signin");
    };

    return (
        <>
            <nav className={`navbar-container ${isScrolled ? "navbar-scrolled" : ""}`}>
                <div className="navbar-content">
                    <div className="navbar-inner">
                        {/* Logo */}
                        <div className="navbar-logo">
                            <NavLink to="/" className="navbar-logo-link">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="navbar-icon-svg"
                                    width="30"
                                    height="30"
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783" />
                                </svg>
                                <span>
                                    Students <span>Need</span>
                                </span>
                            </NavLink>
                        </div>

                        {/* Desktop Menu */}
                        <div className="navbar-links">
                            <NavLink to="/" className="navbar-link">
                                Home
                            </NavLink>
                            <NavLink to="/colleges" className="navbar-link">
                                Colleges
                            </NavLink>
                            <NavLink to="/about" className="navbar-link">
                                About Us
                            </NavLink>
                            <NavLink to="/contact" className="navbar-link">
                                Contact
                            </NavLink>
                        </div>

                        {/* Auth Section */}
                        <div className="navbar-auth">
                            {user ? (
                                <div className="navbar-user">
                                    <div className="navbar-user-infocont">
                                        <NavLink to={"/profile"} className="navbar-user-avatar">
                                            {user.email.charAt(0).toUpperCase()}
                                        </NavLink>
                                        <div className="navbar-user-info">
                                            <span className="navbar-name">{user.name}</span>
                                            <span className="navbar-username">{user.email}</span>
                                        </div>
                                    </div>
                                    <button onClick={handleLogout} className="navbar-link-logout">
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <NavLink to="/signin" className="navbar-link-signin">
                                        Sign In
                                    </NavLink>
                                    <NavLink to="/signup" className="navbar-link-signup">
                                        Sign Up
                                    </NavLink>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="navbar-mobile-toggle">
                            <button
                                onClick={toggleMenu}
                                className="navbar-icon"
                                aria-label="Toggle menu"
                                aria-expanded={isOpen}
                            >
                                <svg
                                    className="navbar-icon-svg"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d={
                                            isOpen
                                                ? "M6 18L18 6M6 6l12 12"
                                                : "M4 6h16M4 12h16m-7 6h7"
                                        }
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="navbar-mobile-menu">
                        <div className="navbar-mobile-links">
                            <NavLink to="/" className="navbar-link" onClick={toggleMenu}>
                                Home
                            </NavLink>
                            <NavLink to="/colleges" className="navbar-link" onClick={toggleMenu}>
                                Colleges
                            </NavLink>
                            <NavLink to="/about" className="navbar-link" onClick={toggleMenu}>
                                About Us
                            </NavLink>
                            <NavLink to="/contact" className="navbar-link" onClick={toggleMenu}>
                                Contact
                            </NavLink>

                            {user ? (
                                <div className="navbar-user">
                                    <div className="navbar-user-infocont">
                                        <NavLink to={"/profile"} className="navbar-user-avatar">
                                            {user.name.charAt(0).toUpperCase()}
                                        </NavLink>
                                        <div className="navbar-user-info">
                                            <span className="navbar-name">{user.name}</span>
                                            <span className="navbar-username">{user.email}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            handleLogout();
                                            toggleMenu();
                                        }}
                                        className="navbar-link-logout">
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <NavLink
                                        to="/signin"
                                        className="navbar-link-signin"
                                        onClick={toggleMenu}
                                    >
                                        Sign In
                                    </NavLink>
                                    <NavLink
                                        to="/signup"
                                        className="navbar-link-signup"
                                        onClick={toggleMenu}>
                                        Sign Up
                                    </NavLink>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;