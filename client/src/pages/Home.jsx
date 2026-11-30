import { useState } from 'react';
import { Carousel, Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Carousel slides — each has an image, country name, and caption
const slides = [
  {
    img: '/images/paris.jpg',
    country: 'Paris, France',
    caption: 'The city of love, lights, and world-famous cuisine.',
  },
  {
    img: '/images/Santorini.jpg',
    country: 'Santorini, Greece',
    caption: 'Whitewashed villages perched above the blue Aegean sea.',
  },
  {
    img: '/images/maldives.jpg',
    country: 'Maldives',
    caption: 'Crystal-clear lagoons and white sandy beaches year-round.',
  },
  {
    img: '/images/dubai.jpg',
    country: 'Dubai, UAE',
    caption: 'Futuristic skylines, golden deserts, and luxury at every turn.',
  },
  {
    img: '/images/rome.jpg',
    country: 'Rome, Italy',
    caption: 'Walk through millennia of history in the Eternal City.',
  },
  {
    img: '/images/istanbul.jpg',
    country: 'Istanbul, Turkey',
    caption: 'Where East meets West — mosques, bazaars, and the Bosphorus.',
  },
  {
    img: '/images/spain.jpg',
    country: 'Spain',
    caption: 'Vibrant culture, flamenco rhythms, and stunning architecture.',
  },
  {
    img: '/images/tunisia.jpg',
    country: 'Tunisia',
    caption: 'Ancient ruins, Sahara dunes, and Mediterranean coastline.',
  },
  {
    img: '/images/london.jpg',
    country: 'London, UK',
    caption: 'Royal history, iconic red buses, and world-class museums.',
  },
];

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Container>
      {/* ── HERO SECTION ─────────────────────────────── */}
      <div className="hero-box p-5 mb-4 text-center shadow-sm">
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✈️</div>
        <h1
          className="fw-bold mb-3"
          style={{ color: '#f97316', fontSize: '2.4rem', letterSpacing: '-0.5px' }}
        >
          Discover Your Next Adventure
        </h1>
        <p
          className="mb-4 mx-auto"
          style={{ maxWidth: '620px', color: '#78350f', fontSize: '1.1rem' }}
        >
          Explore breathtaking destinations around the world. Compare prices,
          check flight times, and start planning your perfect trip today.
        </p>
        <Link to="/destinations" className="btn btn-primary btn-lg px-5 rounded-pill fw-semibold shadow-sm">
          🌍 Explore Destinations
        </Link>
      </div>

      {/* ── IMAGE CAROUSEL ───────────────────────────── */}
      <h3 className="fw-bold mb-3" style={{ color: '#92400e' }}>
        🗺️ Popular Destinations
      </h3>

      <Carousel
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
        className="home-carousel mb-5 shadow-sm rounded"
        interval={3500}
      >
        {slides.map((slide, i) => (
          <Carousel.Item key={i}>
            <img src={slide.img} alt={slide.country} />
            <Carousel.Caption>
              <h4 className="fw-bold" style={{ fontSize: '1.5rem' }}>
                📍 {slide.country}
              </h4>
              <p className="mb-0 d-none d-md-block" style={{ opacity: 0.9 }}>
                {slide.caption}
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* ── WHY TRAVELTIME SECTION ───────────────────── */}
      <h3 className="fw-bold mb-4 text-center" style={{ color: '#92400e' }}>
        ☀️ Why TravelTime?
      </h3>
      <Row className="g-4 mb-5">
        <Col md={4}>
          <Card className="h-100 text-center border-0 shadow-sm p-4" style={{ background: '#fff7ed', borderRadius: 14 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</div>
            <Card.Title className="fw-bold" style={{ color: '#c2410c' }}>Smart Search</Card.Title>
            <Card.Text style={{ color: '#78350f' }}>
              Search and filter destinations by name and rating instantly.
            </Card.Text>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center border-0 shadow-sm p-4" style={{ background: '#fff7ed', borderRadius: 14 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>✈️</div>
            <Card.Title className="fw-bold" style={{ color: '#c2410c' }}>Flight Info</Card.Title>
            <Card.Text style={{ color: '#78350f' }}>
              Check airline, flight duration, and best travel season in one place.
            </Card.Text>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center border-0 shadow-sm p-4" style={{ background: '#fff7ed', borderRadius: 14 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>💰</div>
            <Card.Title className="fw-bold" style={{ color: '#c2410c' }}>Best Prices</Card.Title>
            <Card.Text style={{ color: '#78350f' }}>
              See travel costs clearly and add your own destinations to compare.
            </Card.Text>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
