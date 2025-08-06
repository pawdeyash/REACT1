import './App.css';
import Navbar from './Components/Navbar';
import TextForms from './Components/TextForms'

function App() {
  return (
    <>
      <Navbar title="TextUtils" aboutText="About"  HomeText="Home" />
      <div className="container my-3">
        <TextForms heading="Enter A Text"/>
      </div>
    </>

  );
}

export default App;
