import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container>
      {/* Simple hero section */}
      <div className="hero-box p-5 mb-5 text-center shadow-sm">
        <h1 className="fw-bold text-primary mb-3">Discover Your Next Destination</h1>
        <p className="text-muted fs-5 mb-4 mx-auto" style={{ maxWidth: '650px' }}>
          Explore amazing places around the world, compare flight prices, and plan your
          next unforgettable trip with TravelTime.
        </p>
        <Link to="/destinations" className="btn btn-primary btn-lg px-4">
          Explore Destinations
        </Link>
      </div>

      {/* Popular highlights */}
      <h3 className="fw-bold mb-4 text-center">Popular Travel Inspiration</h3>
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 destination-card shadow-sm bg-white">
            <Card.Img
              variant="top"
              src="/images/paris.jpg"
              alt="Paris"
              className="destination-card-img"
            />
            <Card.Body>
              <Card.Title className="fw-bold">Paris, France</Card.Title>
              <Card.Text className="text-muted small">
                Enjoy iconic landmarks, charming streets, and world-famous cuisine.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 destination-card shadow-sm bg-white">
            <Card.Img
              variant="top"
              src="/images/Santorini.jpg"
              alt="Santorini"
              className="destination-card-img"
            />
            <Card.Body>
              <Card.Title className="fw-bold">Santorini, Greece</Card.Title>
              <Card.Text className="text-muted small">
                Whitewashed cliffside villages overlooking crystal-blue Mediterranean waters.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 destination-card shadow-sm bg-white">
            <Card.Img
              variant="top"
              src="/images/maldives.jpg"
              alt="Maldives"
              className="destination-card-img"
            />
            <Card.Body>
              <Card.Title className="fw-bold">Maldives</Card.Title>
              <Card.Text className="text-muted small">
                Relax on white sandy beaches and turquoise lagoons all year round.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
