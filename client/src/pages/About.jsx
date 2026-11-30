import { Container, Card } from 'react-bootstrap';

function About() {
  return (
    <Container style={{ maxWidth: '800px' }}>
      <Card
        className="border-0 shadow-sm p-4 rounded-4"
        style={{ background: '#ffffff', border: '1px solid #fde8cc' }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✈️</div>
        <h2 className="fw-bold mb-3" style={{ color: '#f97316' }}>
          About TravelTime
        </h2>
        <p style={{ color: '#78350f' }}>
          TravelTime is a full-stack Travel Destinations web application built as a
          university practical project (<strong>TP N°4 – React Hooks</strong> and{' '}
          <strong>TP N°5 – React Router DOM</strong>).
        </p>
        <p style={{ color: '#78350f' }} className="mb-0">
          It allows users to browse destinations, search by title, filter by rating,
          view detailed travel information, and add, edit, or delete destinations
          stored in MongoDB through an Express.js and Mongoose REST API.
        </p>

        <hr style={{ borderColor: '#fde8cc', margin: '1.5rem 0' }} />

        <div className="d-flex flex-wrap gap-3">
          {['React 19', 'React Router DOM 6', 'React-Bootstrap', 'Axios', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-pill small fw-semibold"
              style={{ background: '#fff7ed', color: '#c2410c', border: '1px solid #fde8cc' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </Card>
    </Container>
  );
}

export default About;
