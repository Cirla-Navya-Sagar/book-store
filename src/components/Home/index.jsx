import Header from "../Header"
import './index.css'
import { useNavigate } from "react-router"
const Home=()=>{
    const navigate = useNavigate();
    const onExploreNow=()=>{
        navigate('/books');
    }
    return (
        <div className="home-bg">
            <Header/>
            <div className="banner">
                <div className="banner-text">
                    <h1>Expand <br/>Your Mind. Read A Book.</h1>
                    <p>Discover your next favorite read with our professional online bookstore app, offering a curated selection of titles across all genres. Enjoy a seamless browsing experience, secure checkout, and personalized recommendations delivered straight to your device. Whether you are looking for timeless classics or the latest bestsellers, our app brings the bookstore to you.</p>
                    <button onClick={onExploreNow}>Explore Now</button>
                </div>
            </div>
        </div>
    )
}

export default Home