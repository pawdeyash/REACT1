import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Labs = () => {
    const navigate = useNavigate();
  return (
    <div>
        <div>This is Labs Page</div>
        <button onClick={()=> {navigate('/')}}>Back to Home</button>
    </div>
  )
}
export default Labs;