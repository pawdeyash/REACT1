// // import logo from './logo.svg';

// import React, {useState} from 'react'

// function Firstdata() {
//   const [Text , setText] = useState({firstName: "", lastName: "", email: "",comment:"",isVisible:true, mode:"",favCar:""});

// //   function changeHolder(event) {
// //   const newValue = event.target.value;
// //   console.log(newValue);
// //   // setText(newValue);
// // }

// console.log(Text);
// function changeHolder (event) {
//   const {name, type, value, checked} = event.target;
//   setText ( prevData => {
//     return (
//       {
//         ...prevData,
//         [name]: type === 'checkbox' ?  checked : value
//       }
//     );
//   })
// }
//   function clickBtn(event) {
//     event.preventDefault();
//     console.log('first')
//     console.log(Text)
//   }
//   return (
//     <div className="App">
//       <form  onSubmit={clickBtn}>
//         <input type="text" 
//         placeholder='first name'
//         onChange={changeHolder}
//         name='firstName'
//         value={Text.firstName}
//         />
//         <br />
//         <br />

//         <input type="text" 
//         placeholder='last name'
//         onChange={changeHolder}
//         name='lastName'
//         value={Text.lastName}
//         />

//         <br />
//         <br />

//         <input type="email" 
//         placeholder='enter email'
//         onChange={changeHolder}
//         name='email'
//         value={Text.email}
//         />

//         <br /><br />

//         <textarea
//         onChange={changeHolder}
//         placeholder='Enter a text here'
//         name='comment'
//         value={Text.comment}/>

//         <br />
//         <br />

//         <input type="checkbox" 
//         placeholder='enter email'
//         onChange={changeHolder}
//         name='isVisible'
//         id='isVisible'
//         checked= {Text.isVisible}
//         />

//         <label htmlFor="isVisible">Am I visible?</label>
//         <br /><br />

//         <fieldset>
//           <legend>Modes</legend>
//         <input 
//         type="radio" 
//         onChange={changeHolder}
//         name='mode'
//         value='online-mode'
//         id='online-mode'
//         checked={Text.mode === 'online-mode'}
//         />
//         <label htmlFor="online-mode">Online Mode</label>

//         <input 
//         type="radio" 
//         onChange={changeHolder}
//         name='mode'
//         value='offline-mode'
//         id='offline-mode'
//         checked={Text.mode === 'online-mode'}
//         />
//         <label htmlFor="offline-mode">offline Mode</label>
//         </fieldset>

//         <label htmlFor="favCar"> Select your Favourite Car :- </label>
//         <select 
//         name="favCar" 
//         onChange={changeHolder}
//         id='favCar'>
//           <option value="Scarpio">Scarpio</option>
//           <option value="Honda">Honda</option>
//           <option value="Tharr">Tharr</option>
//           <option value="Legender">Legender</option>
//           <option value="Defender">Defender</option>
//         </select>
//         <br /><br />
//         {/* <input type="submit" value='submit'/> */}
//         <button>Submit</button>
//       </form>
//     </div>
//   );
// }
// export default Firstdata;