import { useState, useEffect, useRef } from "react";
import "./Header.scss";

const NavBar = () => {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth <= 900 : false
    );
    const [isOpen, setIsOpen] = useState(false);
    const checkboxRef = useRef(null);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth <= 900);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    useEffect(() => {
        if (checkboxRef.current) checkboxRef.current.checked = isOpen;
    }, [isOpen]);

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const closeMenuWithItem = () => {
        setIsOpen(false);
    };

    return (

        <div className="menu__wrapper">
            <nav className="menu container">

                <div className="menu__header">
                    <img src="/logo.png" alt="Logo" />

                    <div className={`menu__items ${isOpen ? "show" : ""}`}>
                        <ul>
                            <li onClick={closeMenuWithItem}>Home</li>
                            <li onClick={closeMenuWithItem}>Drops</li>
                            <li onClick={closeMenuWithItem}>Marketplace</li>
                            <li onClick={closeMenuWithItem}>Activity</li>
                            <li onClick={closeMenuWithItem}>Company</li>
                        </ul>
                    </div>

                    <button
                        className={`btn__see-opensea ${isOpen ? "show" : ""}`}
                        onClick={closeMenuWithItem}
                    >
                        Ver en opensea
                    </button>

                    {isMobile && (
                        <label
                            className="menu__hamburger"
                            onClick={(e) => {
                                e.preventDefault();
                                toggleMenu();
                            }}
                        >
                            <input
                                ref={checkboxRef}
                                type="checkbox"
                                className="menu__checkbox"
                                checked={isOpen}
                                onChange={(e) => setIsOpen(e.target.checked)}
                            />
                            <svg viewBox="0 0 32 32">
                                <path
                                    className="line line-top-bottom"
                                    d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
                                />
                                <path className="line" d="M7 16 27 16" />
                            </svg>
                        </label>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default NavBar;