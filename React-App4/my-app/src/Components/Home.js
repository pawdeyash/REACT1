import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

  return (
    <div>
        <div>This is home Page</div> 
        <button onClick={()=> {navigate('/about')}}>Move to About</button> <br />
        <button onClick={()=> {navigate('/support')}}>Move to Support</button> <br />
        <button onClick={()=> {navigate('/lab')}}>Move to Labs</button> <br />
    </div>
  )
}
export default Home;