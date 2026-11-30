import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <Container style={{ maxWidth: '650px' }}>
      <Card
        className="border-0 shadow-sm p-4 rounded-4"
        style={{ background: '#ffffff', border: '1px solid #fde8cc' }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📩</div>
        <h2 className="fw-bold mb-2" style={{ color: '#f97316' }}>
          Contact Us
        </h2>
        <p style={{ color: '#78350f' }} className="mb-4">
          Have a question about a destination? Send us a quick message!
        </p>

        {sent && (
          <Alert
            variant="warning"
            onClose={() => setSent(false)}
            dismissible
            style={{ background: '#fef3c7', borderColor: '#fbbf24', color: '#92400e' }}
          >
            🎉 Thank you! Your message has been sent.
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: '#78350f', fontWeight: 600 }}>Your Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ borderColor: '#fde8cc' }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ color: '#78350f', fontWeight: 600 }}>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ borderColor: '#fde8cc' }}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label style={{ color: '#78350f', fontWeight: 600 }}>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              style={{ borderColor: '#fde8cc' }}
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="rounded-pill px-5 fw-semibold shadow-sm"
          >
            📨 Send Message
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default Contact;
