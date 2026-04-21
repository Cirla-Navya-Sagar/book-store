import Header from "../Header"
import BookItem from '../BookItem'
import './index.css'
import {useState, useEffect} from 'react'
import {Oval} from 'react-loader-spinner'
import { FiSearch } from "react-icons/fi";

const BookList=()=>{
    const [bookList, setBookList] = useState([]);
    const [loading,isLoading] = useState(true);
    const [userInput, setUserInput] = useState("");


    useEffect(()=>{
        const getBookList=async()=>{
            const apiUrl = "https://www.jsonkeeper.com/b/X6HFZ";
            const response = await fetch(apiUrl);
            const fetchedData = await response.json();
            setBookList(fetchedData);
            isLoading(false);
        }
        getBookList();
    },[])


    const renderLoadingView=()=>{
        return (
            <div style={{display:"flex",height:"80vh",justifyContent:"center",alignItems:"center"}}>
                <Oval color="#023e8a" secondaryColor="#0096c7"/>
            </div>
        )
    }


    const renderBookList=()=>{
        return (<div>
                    <ul className="book-items-style">
                    {
                        searchBooks.map(book => <BookItem bookItemDetails={book} key={book.key} />)
                    }
                    </ul>
                </div>)
    }


    const onChangeSearchInput=(event)=>{
        setUserInput(event.target.value);
    }

    const searchBooks = bookList.filter((book) => {
        return book.title.toLowerCase().includes(userInput.toLowerCase())
    })

    return (
        <div className="container-bg">
            <Header/>
            <div className="search-input-cont">
                <input type="search" placeholder="Search Books" onChange={onChangeSearchInput} value={userInput}/>
                <button><FiSearch /></button>
            </div>
            {loading ? renderLoadingView() : renderBookList()}            
        </div>
    )
}

export default BookList