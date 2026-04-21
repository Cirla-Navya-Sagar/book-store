import { FaStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import { GrFavorite } from "react-icons/gr";
import { FaEye } from "react-icons/fa";
import { PiShuffleSimple } from "react-icons/pi";
import {Link} from 'react-router'
import './index.css'
const BookItem=({bookItemDetails})=>{
    const {title, price, imageurl, description, rating} = bookItemDetails
    return (
        <li>
        <Link className="remove-underline">
        <article className="card">
            <img src={imageurl} alt="" />
            <div className="card-text">
                <h1>{title}</h1>
                <h3>${price}</h3>
                <div className="stars-container">
                    <FaStar className="stars"/>
                    <FaStar className="stars"/>
                    <FaStar className="stars"/>
                    <FaStar className="stars"/>
                    <FaStarHalfStroke className="stars"/>
                    </div>
                <p>{description}</p>
                <div className="btn-icon-cont">
                    <button className="add-to-cart-btn">Add to Cart</button>
                    <span className="icon-cont">
                        <span className="icons-bg"><GrFavorite className="icon"/></span>
                        <span className="icons-bg"><PiShuffleSimple className="icon"/></span>
                        <span className="icons-bg"><FaEye className="icon"/></span>
                    </span>
                </div>
            </div>
        </article>
        </Link>
        </li>
    )
}
export default BookItem