import { Container, Card } from 'react-bootstrap';

function About() {
  return (
    <Container style={{ maxWidth: '800px' }}>
      <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
        <h2 className="fw-bold text-primary mb-3">About TravelTime</h2>
        <p className="text-muted">
          TravelTime is a full-stack Travel Destinations web application built as a
          university practical project (TP N°4 – React Hooks and TP N°5 – React Router DOM).
        </p>
        <p className="text-muted mb-0">
          It allows users to browse destinations, search by title, filter by rating, view
          detailed travel information, and add, edit, or delete destinations stored in MongoDB
          through an Express.js and Mongoose REST API.
        </p>
      </Card>
    </Container>
  );
}

export default About;
