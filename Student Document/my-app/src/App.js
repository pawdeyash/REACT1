// import logo from './logo.svg';
import './App.css';
import React, {useState} from 'react'

function App() {
  const [Text , setText] = useState({firstName: "", lastName: "", email: "",comment:"", mode:""});

//   function changeHolder(event) {
//   const newValue = event.target.value;
//   console.log(newValue);
//   // setText(newValue);
// }

console.log(Text);
function changeHolder (event) {
  const {name, type, value, checked} = event.target;
  setText ( prevData => {
    return (
      {
        ...prevData,
        [name]: type === 'checkbox' ?  checked : value
      }
    );
  })
}
  function clickBtn(event) {
    event.preventDefault();
    console.log('first')
    console.log(Text)
  }
  return (
    <div className="App">
      <form  onSubmit={clickBtn}>
        <br />
        <label >First Name</label> <br />
        <input type="text" 
        placeholder='Pranay'
        onChange={changeHolder}
        name='firstName'
        value={Text.firstName}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}
        />
        <br />
        <br />

        <label >Last Name</label> <br />
        <input type="text" 
        placeholder='Gupta'
        onChange={changeHolder}
        name='lastName'
        value={Text.lastName}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}
        />

        <br />
        <br />
        <label >Email</label> <br />
        <input type="email" 
        placeholder='pgupta@duck.com'
        onChange={changeHolder}
        name='email'
        value={Text.email}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}
        />

        <br /><br />

        <label htmlFor="favCar">Country</label> <br />
        <select style={{width: '81vw', borderRadius:'5px', height:'25px'}}
        name="favCar" 
        onChange={changeHolder}
        id='favCar'>
          <option value="Scarpio">India</option>
          <option value="Honda">China</option>
          <option value="Tharr">USA</option>
          <option value="Legender">Russia</option>
          <option value="Defender">South Africa</option>
        </select>
        <br /><br />

        <label >Street Address</label> <br />
        <input
        onChange={changeHolder}
        placeholder='1234 main St'
        name='comment'
        value={Text.comment}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}/>

        <br />
        <br />
        <label >City</label> <br />
        <input
        onChange={changeHolder}
        placeholder='Asansol'
        name='comment'
        value={Text.comment}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}/>

        <br />
        <br />
        <label >State/Province</label> <br />
        <input
        onChange={changeHolder}
        placeholder='West Bengal'
        name='comment'
        value={Text.comment}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}/>

        <br />
        <br />
        <label >ZIP/Postal Code</label> <br />
        <input
        onChange={changeHolder}
        placeholder='713301'
        name='comment'
        value={Text.comment}
        style={{width: '80vw', borderRadius:'5px', height:'20px'}}/>

        <br />
        <br />
        <h3>By Email</h3>

        <label>
        <input type="checkbox"
        onChange={changeHolder}
        name='Comments'
        checked= {Text.Comments}
        ></input>
        <strong>Comments</strong>
        <div style={{ marginLeft: '4rem', color: '#555' }}>
          Get notified when someone posts a comment on a posting.
        </div>
        </label>
        <br />
        <label>
        <input type="checkbox" 
        onChange={changeHolder}
        name='Candidates'
        checked= {Text.Candidates}
        ></input>
        <strong>Candidates</strong>
        <div style={{ marginLeft: '4rem', color: '#555' }}>
          Get notified when a candidate applies for a job.
        </div>
        </label>
        <br />
        <label>
        <input type="checkbox"
        onChange={changeHolder}
        name='Offers'
        checked= {Text.Offers}
        ></input>
        <strong>Offers</strong>
        <div style={{ marginLeft: '4rem', color: '#555' }}>
           Get notified when a candidate accepts or rejects an offer.
        </div>
        </label>
        <br />

        <h3>Push Notifications</h3>
        <div style={{ marginLeft: '1rem', color: '#555', marginTop :'-1rem' }}>
           Get notified when a candidate accepts or rejects an offer.
        </div>
        <br/>
        <label htmlFor="Everything">
          <input 
        type="radio" 
        onChange={changeHolder}
        name='mode'
        value='Everything'
        id='Everything'
        checked={Text.mode === 'Everything'}
        />
        <strong>Everything</strong>
        </label>
        <br/> <br />
        <label htmlFor="Same as email">
          <input 
        type="radio" 
        onChange={changeHolder}
        name='mode'
        value='Same as email'
        id='Same as email'
        checked={Text.mode === 'Same as email'}
        />
        <strong>Same as email</strong>
        </label>
        <br/> <br />
        <label htmlFor="No push notifications">
          <input 
        type="radio" 
        onChange={changeHolder}
        name='mode'
        value='No push notifications'
        id='No push notifications'
        checked={Text.mode === 'No push notifications'}
        />
        <strong>No push notifications</strong>
        </label>

        <br /><br />
        {/* <input type="submit" value='submit'/> */}
        <button className='lastBtn' style={{width :'70px', height: '30px'}}>Save</button>
      </form>
    </div>
  );
}
export default App;