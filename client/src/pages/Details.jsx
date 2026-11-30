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
    const fetchDestination = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/destination/${id}`);
        setDestination(res.data.destination);
      } catch (error) {
        console.error('Error loading destination details:', error);
      }
    };

    fetchDestination();
  }, [id]);

  if (!destination) {
    return (
      <Container className="text-center py-5">
        <p className="text-muted">Loading destination details...</p>
        <Button variant="primary" onClick={() => navigate('/')}>
          Return Home
        </Button>
      </Container>
    );
  }

  const stars = '★'.repeat(destination.rating) + '☆'.repeat(5 - destination.rating);

  return (
    <Container>
      <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
        <Row className="g-4 align-items-center">
          <Col md={6}>
            <img
              src={destination.image}
              alt={destination.title}
              className="details-img"
            />
          </Col>

          <Col md={6}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <h2 className="fw-bold mb-0">{destination.title}</h2>
              <Badge bg="primary">{destination.country}</Badge>
            </div>

            <div className="rating-stars mb-3">{stars}</div>

            <p className="text-muted mb-4">{destination.description}</p>

            <div className="bg-light p-3 rounded-3 mb-4">
              <p className="mb-2">
                <strong>Price:</strong>{' '}
                <span className="text-primary fw-bold">${destination.price}</span>
              </p>
              <p className="mb-2">
                <strong>Flight Duration:</strong> {destination.flightDuration}
              </p>
              <p className="mb-2">
                <strong>Airline:</strong> {destination.airline}
              </p>
              <p className="mb-0">
                <strong>Best Season:</strong> {destination.bestSeason}
              </p>
            </div>

            <div className="d-flex gap-2">
              <Button variant="primary" onClick={() => navigate('/')}>
                Return Home
              </Button>
              <Button
                variant="outline-primary"
                onClick={() => navigate('/destinations')}
              >
                Back to Destinations
              </Button>
            </div>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default Details;
