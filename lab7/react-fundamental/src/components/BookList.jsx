import Book from './Book'
import {books} from '../data.js'

const BookList = () => {
 return(
    <>
    <h1>Book List are: total {books.length} found</h1>

    {
    books.map((item)=>< Book {...item}/>)  // loop to use from book
    }
    </>
 )
}

export default BookList