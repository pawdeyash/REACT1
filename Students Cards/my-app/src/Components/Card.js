import React from 'react'
import './Card.css'
import {FaQuoteLeft, FaQuoteRight} from 'react-icons/fa';

const Card = (props) => {
    let review = props.review;

  return (
    <div className='Card'>
        <div>
          <img src={review.image}/>
        </div>
        <div>
          <h2>{review.name}</h2>
        </div>
        <div>
          <p className='job'>{review.job}</p>
        </div>
        <div className="icon">
          <FaQuoteLeft/>
        </div>
        <div>
          <p className='text'>{review.text}</p>
          </div>
        <div className="icon">
          <FaQuoteRight/>
        </div>
        
    </div>
  )
}

export default Card;