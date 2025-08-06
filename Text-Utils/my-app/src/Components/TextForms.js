import React, {useState} from 'react'

export default function 
(props) {
    const [text , setText] = useState("");
    //text = "New Text" //wrong way to correct text
    // setText("New Text"); //correct way

    const handleUpCase = () => {
        // console.log("Clicked");
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleLowCase = () => {
        // console.log("Clicked");
        let newText = text.toLowerCase();
        setText(newText);
    }
    const Clear_Text = () => {
        // console.log("Clicked");
        setText("");
    }
    const handleOnChange = (event) => {
        // console.log("handleOnChange");
        setText(event.target.value)
    }
    
  return (
    <div>
        <div className="mb-3">
            <h1>{props.heading}</h1>
            <textarea className="form-control" id="myBox" onChange={handleOnChange} value={text} rows="8" ></textarea>
        </div>
        <button className="btn btn-primary me-4" onClick={handleUpCase}>Convert to Upper Case</button>
        <button className="btn btn-primary ms-5 me-4" onClick={handleLowCase}>Convert to Lower Case</button>
        <button className="btn btn-primary ms-5" onClick={Clear_Text}>Clear Text Box</button>
    </div>
  )
}
