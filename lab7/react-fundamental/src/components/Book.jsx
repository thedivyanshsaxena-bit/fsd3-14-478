export default function Book(args){
  return(    
    <div>                {/* Function must return single element so to make than one we use div*/}
    <h1>Name: {args.name}</h1>
    <h2>Rs.{args.price}</h2>
    <h3>Author: {args.author}</h3>
    <h4>Rating: {args.rating}</h4>
    <img src={args.imageUrl} alt={args.name} style={{height:"700px",width:"700px"}}></img>
    </div>
);
}