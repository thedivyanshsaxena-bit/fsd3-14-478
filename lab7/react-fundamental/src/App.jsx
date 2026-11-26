// Component - any js function returns html directory
// component can be called as html tag 
// the tag must be closed 
// component first character must be Capital  


function Hello(args){
  return(    
    <div>                {/* Function must return single element so to make than one we use div*/}
    <h1>Name: {args.name}</h1>
    <h2>Rs.{args.price}</h2>
    <h3>Author: {args.author}</h3>
    <h4>Rating: {args.rating}</h4>
    <img src={args.imageUrl} alt={args.name} style={{height:"700px",width:"700px"}}></img>
    </div>
)
}





export default function App() {    // with export we can access our function outside this file 

  const books=[
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 299,
    "rating": 4.7,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 499,
    "rating": 4.8,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 399,
    "rating": 4.6,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    "name": "Think and Grow Rich",
    "author": "Napoleon Hill",
    "price": 249,
    "rating": 4.5,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg"
  },
  {
    "name": "Ikigai",
    "author": "Hector Garcia",
    "price": 350,
    "rating": 4.6,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 450,
    "rating": 4.8,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9789390166268-L.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 420,
    "rating": 4.7,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
  },
  {
    "name": "The Power of Now",
    "author": "Eckhart Tolle",
    "price": 380,
    "rating": 4.6,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg"
  },
  {
    "name": "Sapiens",
    "author": "Yuval Noah Harari",
    "price": 599,
    "rating": 4.8,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg"
  },
  {
    "name": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 320,
    "rating": 4.7,
    "imageUrl": "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
  }
  ]

  return (
  <>
   < h1>Hello React !</h1>
   <Hello name="Let Us C" price="355" author="Yashwant Kanitkar" />
   <Hello name="The Song of Ice And Fire" price="500" author="R.R Martin" />
   <Hello {...books[0]} />
   {
    books.map((item)=><Hello {...item}/>)  // loop to use from book
   }
  </>);            // <></> : fragment is used to group multiple but it will work only in java script
}
