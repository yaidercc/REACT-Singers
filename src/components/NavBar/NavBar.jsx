import "./Navbar.scss";

const NavBar = () => {
    return (
        <div className="menu container">
            <p>Logo</p>

            <ul className="menu__items">
                <li>Home</li>
                <li>Drops</li>
                <li>Marketplace</li>
                <li>Activity</li>
                <li>Company</li>
            </ul>

            <button className="btn__see-opensea">
                Ver en opensea
            </button>
        </div>
    )
}

export default NavBar