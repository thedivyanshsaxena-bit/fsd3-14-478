
function Hello(){
  return(    
    <div>                // Function must return single element so to make than one we use div
    <h1>Book Name</h1>
    <h2>Book Price</h2>
    <h3>Book Author</h3>
    </div>
)
}





export default function App() {    // with export we can access our function outside this file 
  return (
  <>
   < h1>Hello React !</h1>
   <Hello />
  </>);            // <></> : fragment is used to group multiple but it will work only in java script
}
