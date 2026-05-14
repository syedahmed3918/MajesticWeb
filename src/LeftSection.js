import './LeftSection.css';
import logo from './g5sample.png';
import GarageSelector from './GarageSelector';

import React, { useState } from 'react';


  const LeftSection = () => {
    const [myObject, setMyObject] = useState({ size: null,  color: null, windows: null, panel:null});
    const [selectedValue, setSelectedValue] = useState("");
    const [selectedValue1, setSelectedValue1] = useState("");
    const [selectedValue2, setSelectedValue2] = useState("");
    const [selectedValue3, setSelectedValue3] = useState("");

  let sizeValue = null;

  const handleClick = (colorEvent) => {
    const sizeValue = colorEvent.target.value;
  setSelectedValue(sizeValue);
    setMyObject((prevObject) => ({ ...prevObject, size: sizeValue }));

  };

  const handleClick1 = (colorEvent) => {
    setSelectedValue1 (colorEvent.target.value);
    setMyObject((prevObject) => ({ ...prevObject, panel: colorEvent.target.value }));

  };
  const handleClick2 = (colorEvent) => {
    setSelectedValue2 (colorEvent.target.value);
    setMyObject((prevObject) => ({ ...prevObject, color: colorEvent.target.value}));

  };
  const handleClick3 = (colorEvent) => {
    setSelectedValue3 (colorEvent.target.value);
    setMyObject((prevObject) => ({ ...prevObject, windows: colorEvent.target.value }));

  };
  if (myObject.size === '16ft') {
    sizeValue = 16;
  } else if (myObject.size === '14ft') {
    sizeValue = 14;
  } else if (myObject.size === '8ft') {
    sizeValue = 8;
  }
  const runner = () =>
  {
    return (
      <>
      <p>{sizeValue}</p>
        <p>Size: {myObject.size}</p>
        <p>Panel Type: {myObject.panel}</p>
        <p>Color: {myObject.color}</p>
        <p>Windows: {myObject.windows}</p>
      </>
    );
  }






  return (

    
    <div className="mainss">
<br></br>
<br></br>
    <br></br>
    <div style={{ width: '50%', margin: '0 auto', border: '1px solid #ccc', padding: '20px' }}>
      <div style={{ textAlign: 'center' }}>
          You can customize the output of the LoremIpsum component by providing additional props. For example, you can specify the
          length of sentences with the sentenceLowerBound and sentenceUpperBound props, set a specific type of content with the
          startWithLoremIpsum prop, and more. Refer to the react-lorem-ipsum documentation for more information on available props
          and customization options.
        </div>
      </div>
      <br></br>
<br></br>
    <br></br><br></br>
<br></br>
    <br></br>
      <div className="left page">
          <div className="content">
            <h2 className="section-heading"> &nbsp;&nbsp;&nbsp;&nbsp;Left Section</h2>
            
            <form>
              <label className="label">
              &nbsp;&nbsp;&nbsp;&nbsp;Select a size:
                <select value={selectedValue} onChange={handleClick} className="select">
                  <option value="16ft">16x7</option>
                  <option value="8ft">8x7</option>
                  <option value="14ft">14x7</option>
                </select>
              </label>

              <label className="label">
              &nbsp;&nbsp;&nbsp;&nbsp;Select Panel type:
                <select value={selectedValue1} onChange={handleClick1} className="select">
                  <option value="long">Long</option>
                  <option value="short">Short</option>
                  <option value="beadBoard">BeadBoard</option>
                </select>
              </label>

              <label className="label">
              &nbsp;&nbsp;&nbsp;&nbsp;Select a color:
                <select value={selectedValue2} onChange={handleClick2} className="select">
                  <option value="white">White</option>
                  <option value="black">Black</option>
                  <option value="brown">Dark Brown</option>
                </select>
              </label>

              <label className="label">
              &nbsp;&nbsp;&nbsp;&nbsp;Select Windows:
                <select value={selectedValue3} onChange={handleClick3} className="select">
                  <option value="true">true</option>
                  <option value="no">no</option>
                </select>
              </label>
            </form>
          </div>
        </div>



<div className = "page right">
<br/>
        <br/>

        <p>Right Section</p>




        <br/>
        <br/>
        <GarageSelector sizer = {sizeValue} colors = {myObject.color} panelss = {myObject.panel}/>
 {runner()}
    </div>
    </div>
  );
  }
  export default LeftSection;