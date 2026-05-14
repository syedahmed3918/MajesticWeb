import React, { useState } from 'react';
import logo from './g5sample.png';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [
    'https://images.squarespace-cdn.com/content/v1/61084be6010cdc16a11b5142/1631989162214-7BF3OMYCL93UDUCC7QEW/sm_IMG_5888.png',
    'https://assets.website-files.com/630cde4fe53efee470c2e93c/63c83dbee68cf3183fae108c_avante-ax-frosted-black-single-garage-door.png',
    'https://st.hzcdn.com/simgs/78116f52074daceb_14-5635/home-design.jpg',
  ];

  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide === images.length - 1 ? 0 : prevSlide + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide === 0 ? images.length - 1 : prevSlide - 1));
  };

  return (
    <div style = {{height: "300vh"}}>
    <div style={{ width: '100%', display: 'flex',  }}>      
  
    
    <button
        onClick={prevSlide}
        style={{ marginRight: '10px', padding: '8px 12px', backgroundColor: '#ccc', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >Previous</button>



    
      <img src={images[currentSlide]} alt="Slider"         style={{ height: '400px',  width: '100%', objectFit: 'cover'}}
       // Apply the height style here
/>
<button
        onClick={nextSlide}
        style={{ marginLeft: '10px', padding: '8px 12px', backgroundColor: '#ccc', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Next 
      </button>    
      </div>
      <br></br>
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
      <br></br>
      <br></br>
      <br></br>
      <br></br>

      <div style={{ position: 'relative' }}>
      <button style={{ position: 'absolute', left: '25%' }}>Left Button</button>
      <button style={{ position: 'absolute', left: '75%' }}>Right Button</button>
    </div>
    <br></br>
    <br></br>
    <br></br>
    <p  style={{ position: 'absolute', left: '25%' }}> Click here for parts</p>
    <p  style={{ position: 'absolute', left: '75%' }}>Click here for Service </p>

<br></br>
<br></br>

<br></br>
<br></br>
<br></br>
<br></br>
<br></br>

      <div style={{ background: 'black', height: '300vh' }}>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br>
      <div style={{ background: 'white', height: '100vh', width: '100vh', position: 'absolute',  right: '20%', transform: 'translate(-34%, -50%)' }}>

        <img src = {logo} style={{ height: '500px', width: '550px' }}></img>
      </div>
      <br></br>
        <br></br><br></br>
        <br></br>
        <br></br>
        <div style={{ background: 'white', height: '100vh', width: '100vh', position: 'absolute',  right: '20%', transform: 'translate(29%, 79%)' }}>
        <img src = {logo} style={{ height: '500px', width: '550px' }}></img>

        </div>

    </div>
    <br></br>
        <br></br><br></br>
        <br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <p style={{ textAlign: 'center' }}>REVIEW PLACEHOLDER</p>
        <br></br><br></br>
        <br></br>
        <br></br><br></br>
        <br></br>
        <p style={{ textAlign: 'center' }}>Maps placeholder</p>
      </div>

      
  );
};

export default Home;
