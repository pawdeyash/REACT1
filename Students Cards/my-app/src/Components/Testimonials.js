import React, {useState} from 'react'
import Card from './Card'
import './Testimonials.css'
const Testimonials = (props) => {
  let reviews = props.reviews;
  const [index, setIndex] = useState(0)
  let review = reviews[index];

  function leftHandler() {
  setIndex((prevIndex) => {
    if (prevIndex === 0) {
      return reviews.length - 1;
    } 
    else {
      return prevIndex - 1; // <-- ✅ Add return here
    }
  });
}
  function rightHandler() {
    setIndex((prevIndex) => {
    if (prevIndex === reviews.length - 1) {
      return prevIndex = 0;
    } 
    else {
      return prevIndex + 1; // <-- ✅ Add return here
    }
  });
  }
  function Surprise() {
    let randoIndex = Math.floor(Math.random() * reviews.length);
    setIndex(randoIndex);
  }
  return (
    <div className='Testimonials'>
        <Card review = {reviews[index]}></Card>
        <div className="button">
          <span>
            <button className='leftButton' onClick={leftHandler}> {'<'}</button>
            <button className='rightButton' onClick={rightHandler}> {'>'} </button>
          </span>
        </div>
        <div>
          <button className='lastButton' onClick={Surprise}>Surprise Me</button>
        </div>
    </div>
  )
}
export default Testimonials;