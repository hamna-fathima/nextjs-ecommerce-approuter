
"use client";

import Carousel from 'react-bootstrap/Carousel';

const slides = [
  {
    src: 'https://i.ytimg.com/vi/gTqz7b67bM8/maxresdefault.jpg',
    alt: 'Slide 1',
    caption: 'Caption for Slide 1',
    description: 'Description for slide 1 goes here.'
  },
  {
    src: 'https://via.placeholder.com/1200x500?text=Slide+2',
    alt: 'Slide 2',
    caption: 'Caption for Slide 2',
    description: 'Description for slide 2 goes here.'
  },
  {
    src: 'https://via.placeholder.com/1200x500?text=Slide+3',
    alt: 'Slide 3',
    caption: 'Caption for Slide 3',
    description: 'Description for slide 3 goes here.'
  }
];

export default function HomeCarousel() {
  return (
    <Carousel>
      {slides.map((slide, idx) => (
        <Carousel.Item key={idx} interval={3000}>
          <img
            className="d-block w-100 rounded"
            src={slide.src}
            alt={slide.alt}
            style={{ objectFit: 'cover', maxHeight: '500px' }}
          />
          <Carousel.Caption>
            <h3>{slide.caption}</h3>
            <p>{slide.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
