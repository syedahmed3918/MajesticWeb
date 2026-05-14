import React from 'react';

const Gallery = () => {
  const images = [
    { id: 1, src: 'image1.jpg', alt: 'Image 1' },
    { id: 2, src: 'image2.jpg', alt: 'Image 2' },
    { id: 3, src: 'image3.jpg', alt: 'Image 3' },
    // Add more image objects as needed
  ];

  return (
    <div>
      <h1>Gallery</h1>
      <div className="gallery">
        {images.map((image) => (
          <img key={image.id} src={image.src} alt={image.alt} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;