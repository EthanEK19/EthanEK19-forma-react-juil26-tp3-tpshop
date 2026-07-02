 import {Link, Outlet} from 'react-router-dom'
 import "./router.css";

 export default function Navigation({cartLenght}){

  return (
        <div>
            <nav className="navbar">
                <ul className="nav-menu">
                    <li>
                        <Link className="nav-btn" to="/">
                            🏠 Produits
                        </Link>
                    </li>

                    <li>
                        <Link className="nav-btn" to="/cart">
                            🛒 Panier
                            {
                                (cartLenght > 0) &&
                                <span className="cart-badge">{cartLenght}</span>
                            }
                            
                        </Link>
                    </li>
                </ul>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    )
 }