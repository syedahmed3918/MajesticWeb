import React from 'react';
import logo from './g6sample.png';
import lpanel from './lpanelram.PNG';
import bsamp from './BeardBoardSamp.PNG';

function Function1(setss, colorSelects) {
  const imageStyle = {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    margin: '0',
    padding: '0',
    position: 'relative'
  };

  const overlayStyle = {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: colorSelects
  };

  const images = Array.from({ length: setss * 4 }).map((_, index) => (
    <div key={`img-container-${index}`} style={imageStyle}>
      <img
        key={`img-${index}`}
        src={logo}
        alt="your-image-description-here"
        style={imageStyle}
      />
      <div style={overlayStyle} />
    </div>
  ));

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${setss}, 80px)`,
        gridTemplateRows: `repeat(4, 80px)`,
        gap: '0'
      }}
    >
      {images}
    </div>
  );
}

function Function2(setss, colorSelects) {
  setss = setss/2
  const imageStyle = {
    width: '160px',
    height: '80px',
    margin: '0',
    padding: '0',
    position: 'relative'
  };

  const overlayStyle = {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: colorSelects
  };

  const images = Array.from({ length: setss * 4 }).map((_, index) => (
    <div key={`img-container-${index}`} style={imageStyle}>
      <img
        key={`img-${index}`}
        src={lpanel}
        alt="your-image-description-here"
        style={imageStyle}
      />
      <div style={overlayStyle} />
    </div>
  ));

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${setss}, 160px)`,
        gridTemplateRows: `repeat(4, 80px)`,
        gap: '0'
      }}
    >
      {images}
    </div>
  );
}

function Function3(setss, colorSelects) {
  const imageStyle = {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    margin: '0',
    padding: '0',
    position: 'relative'
  };

  const overlayStyle = {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: colorSelects
  };

  const images = Array.from({ length: setss * 4 }).map((_, index) => (
    <div key={`img-container-${index}`} style={imageStyle}>
      <img
        key={`img-${index}`}
        src={bsamp}
        alt="your-image-description-here"
        style={imageStyle}
      />
      <div style={overlayStyle} />
    </div>
  ));

  return (
    <div id = "garageBorder"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${setss}, 80px)`,
        gridTemplateRows: `repeat(4, 80px)`,
        gap: '0',
        padding: "20px",
        border: "4px solid black"

      }}
    >
      {images}
    </div>
  );
}

function GarageSelector(props) {
  const { sizer, colors, panelss } = props;
  let setss = 0;
  let colorSelects = 'rgba(0,0,0,0)';

  if (colors === 'black') {
    colorSelects = 'rgba(0,0,0,0.75)';
  } else if (colors === 'brown') {
    colorSelects = 'rgba(78, 53, 36, 0.7)';
  } else if (colors === 'white') {
    colorSelects = 'rgba(255, 255, 255, 0.4)';
  }

  if (sizer === 16) {
    setss = 8;
  } else if (sizer === 14) {
    setss = 6;
  } else if (sizer === 8) {
    setss = 4;
  }

  if (panelss === 'short') {
    return Function1(setss, colorSelects);
  } else if (panelss === 'long') {
    return Function2(setss, colorSelects);
  } else if (panelss === 'beadBoard') {
    return Function3(setss, colorSelects);
  }

  return null; // Return null if none of the conditions match
}

export default GarageSelector;