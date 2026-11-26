
const MyButton=()=>{
    const handleClick=()=>{
        alert('Button Clicked')
    }
    return (
    <button className="bg-black text-white rounded margin p-3" onClick={handleClick}>Click Me</button>
    )
}

function Event() {
  return (
    <div>Event</div>
  )
}

export default Event