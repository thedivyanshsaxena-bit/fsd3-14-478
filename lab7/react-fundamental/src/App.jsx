// Component - any js function returns html directory
// component can be called as html tag 
// the tag must be closed 
// component first character must be Capital  

import BookList from "./components/BookList"

export default function App() {    // with export we can access our function outside this file 

  {return(
   <>
    <h1>Hello React!</h1>
    <BookList />
    </> 
  )  
  } 
    
    
    /*{return (
  <>
   < h1>Hello React !</h1>
   <Hello name="Let Us C" price="355" author="Yashwant Kanitkar" />
   <Hello name="The Song of Ice And Fire" price="500" author="R.R Martin" />
   <Hello {...books[0]} />
   
  </>);            // <></> : fragment is used to group multiple but it will work only in java script }*/}

