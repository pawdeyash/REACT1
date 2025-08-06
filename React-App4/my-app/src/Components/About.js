import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate();
  return (
    <div>
        <div>This is About Page</div>
        <button onClick={()=> {navigate('/')}}>Back to Home</button>
    </div>
  )
}
export default About;