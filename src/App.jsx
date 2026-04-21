import { BrowserRouter,Routes,Route } from "react-router"
import Home from './components/Home'
import BookDetails from './components/BookDetails'
import BookList from "./components/BookList"
import Cart from "./components/Cart"
import Checkout from "./components/Checkout"
import NotFound from "./components/NotFound"
const App=()=>{
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/books" element={<BookList/>}/>
      <Route path="/books/:id" element={<BookDetails/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App