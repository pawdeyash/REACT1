//React Router - use for navigate between multiple pages without refreshing page.
import { Route,Routes } from 'react-router-dom';
import './App.css';
import { NavLink } from 'react-router-dom';
import MainHeader from "./Components/MainHeader"
import Home from "./Components/Home"
import Support from "./Components/Support" 
import About from "./Components/About"
import Labs from "./Components/Labs"
import NotFound from "./Components/NotFound"
function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/lab">Labs</NavLink>
          </li>
          <li>
            <NavLink to="/support">Support</NavLink>
          </li>
        </ul>
      </nav>
      <Routes className='text'>
        <Route path= "/" element= {<MainHeader/>}>
          <Route index element= {<Home/>}/>
          <Route path= '/support' element= {<Support/>}/>
          <Route path= '/about' element= {<About/>}/>
          <Route path= '/lab' element= {<Labs/>}/>
          <Route path= '*' element= {<NotFound/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
