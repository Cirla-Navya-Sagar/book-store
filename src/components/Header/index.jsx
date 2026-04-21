import './index.css'
import {Link} from "react-router"
import { GrCart } from "react-icons/gr";
import { GrFavorite } from "react-icons/gr";
const Header=()=>{
    return (
        <header>
            <nav>
                <div className="logo-container">
                    <img src="https://thumbs.dreamstime.com/b/open-book-logo-icon-knowledge-education-literature-library-school-384439715.jpg" atl="logo"/>
                    <p className="logo-text">Bookle</p>
                </div>
                <ul className='nav-links'>
                    <li><Link to="/" className='link'>Home</Link></li>
                    <li><Link to="/books" className='link'>Shop</Link></li>
                    <li><Link to="/cart" className='link'>Cart</Link></li>
                </ul>
                <div className='icons-container'>
                    <div>
                        <GrFavorite />
                    </div>
                    <div>
                        <GrCart />
                    </div>
               </div>
            </nav>
        </header>
    )
}
export default Header