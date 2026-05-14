import React from 'react';
import Slider from "./Slider";
import logo from './M.png';
import './Services.css'; // Import the CSS file
import ContactForm from "./ContactForm"

const quotes = [
  "Excellent Service",
  "Very Fast",
  "Highly Professional",
  // Add more quotes as needed
];
const squaresData = [
  {
    id: 1,
    imageSrc: logo,
    text: 'Square 1',
  },
  {
    id: 2,
    imageSrc: logo,
    text: 'Square 2',
  },
  {
    id: 3,
    imageSrc: logo,
    text: 'Square 3',
  },
  {
    id: 4,
    imageSrc: logo,
    text: 'Square 4',
  },
  {
    id: 5,
    imageSrc: logo,
    text: 'Square 5',
  },
  {
    id: 6,
    imageSrc: logo,
    text: 'Square 6',
  },
];

const Services = () => {
  return (
    <div>
      <h1>Our Services</h1>
      
      <div>
      <Slider quotes={quotes} />
      <br></br>
      <div className="square-grid">
      {squaresData.map((square) => (
        <div key={square.id} className="square">
          <img src={square.imageSrc} alt={square.text} />
          <p>{square.text}</p>
          <button>Button</button>
        </div>
      ))}
    </div>
    </div>
    <br></br>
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
    <ContactForm />

    </div>
  );
}

export default Services;