import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Support = () => {
    const navigate = useNavigate();
  return (
    <div>
        <div>This is Suppport Page</div>
        <button onClick={()=> {navigate('/')}}>Back to Home</button>
    </div>
  )
}
export default Support;