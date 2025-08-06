import './App.css';
import Testimonials from "./Components/Testimonials";
import reviews from './Reviews';

function App() {
  return (
    <div className="container">
      <h1>Our Testimonials</h1>
      <hr/>
      <Testimonials reviews={reviews} />
    </div>
  );
}

export default App;
