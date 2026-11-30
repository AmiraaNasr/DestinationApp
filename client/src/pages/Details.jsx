import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Row, Col, Button, Badge } from 'react-bootstrap';

function Details() {
  // Get the destination _id from the URL
  const { id } = useParams();
  // Hook for programmatic navigation
  const navigate = useNavigate();

  const [destination, setDestination] = useState(null);

  // Fetch the selected destination by id when the page loads
  useEffect(() => {
    axios
      .get(`http://localhost:3000/destination/${id}`)
      .then((res) => setDestination(res.data.destination))
      .catch((error) => console.error('Error loading destination details:', error));
  }, [id]);

  if (!destination) {
    return (
      <Container className="text-center py-5">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✈️</div>
        <p style={{ color: '#78350f' }}>Loading destination details...</p>
        <Button variant="primary" className="rounded-pill px-4" onClick={() => navigate('/')}>
          🏠 Return Home
        </Button>
      </Container>
    );
  }

  const stars = '★'.repeat(destination.rating) + '☆'.repeat(5 - destination.rating);

  return (
    <Container>
      <Card
        className="border-0 shadow-sm p-4 rounded-4"
        style={{ background: '#ffffff', border: '1px solid #fde8cc' }}
      >
        <Row className="g-4 align-items-center">
          <Col md={6}>
            <img
              src={destination.image}
              alt={destination.title}
              className="details-img"
            />
          </Col>

          <Col md={6}>
            {/* Title + country */}
            <div className="d-flex align-items-center gap-2 mb-2">
              <h2 className="fw-bold mb-0" style={{ color: '#1c0a00' }}>
                {destination.title}
              </h2>
              <Badge style={{ background: '#f97316' }}>{destination.country}</Badge>
            </div>

            {/* Stars */}
            <div className="rating-stars mb-3" style={{ fontSize: '1.4rem' }}>
              {stars}
            </div>

            {/* Description */}
            <p className="mb-4" style={{ color: '#78350f' }}>
              {destination.description}
            </p>

            {/* Info box */}
            <div
              className="p-3 rounded-3 mb-4"
              style={{ background: '#fff7ed', border: '1px solid #fde8cc' }}
            >
              <p className="mb-2">
                <strong>💰 Price:</strong>{' '}
                <span className="fw-bold" style={{ color: '#f97316' }}>
                  ${destination.price}
                </span>
              </p>
              <p className="mb-2">
                <strong>⏱️ Flight Duration:</strong> {destination.flightDuration}
              </p>
              <p className="mb-2">
                <strong>✈️ Airline:</strong> {destination.airline}
              </p>
              <p className="mb-0">
                <strong>🌤️ Best Season:</strong> {destination.bestSeason}
              </p>
            </div>

            {/* Navigation buttons */}
            <div className="d-flex gap-2">
              <Button
                variant="primary"
                className="rounded-pill px-4 fw-semibold"
                onClick={() => navigate('/')}
              >
                🏠 Return Home
              </Button>
              <Button
                variant="outline-primary"
                className="rounded-pill px-4"
                onClick={() => navigate('/destinations')}
              >
                🌍 All Destinations
              </Button>
            </div>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default Details;
