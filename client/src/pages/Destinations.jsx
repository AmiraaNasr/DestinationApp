import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Modal } from 'react-bootstrap';
import DestinationCard from '../components/DestinationCard';

function Destinations() {
  // List of destinations fetched from MongoDB
  const [destinations, setDestinations] = useState([]);

  // Search and rating filter states
  const [search, setSearch] = useState('');
  const [rating, setRating] = useState('all');

  // Modal state (used for both Add and Edit)
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  // Form input states
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [price, setPrice] = useState('');
  const [formRating, setFormRating] = useState('5');
  const [flightDuration, setFlightDuration] = useState('');
  const [airline, setAirline] = useState('');
  const [bestSeason, setBestSeason] = useState('');

  // Fetch all destinations from the backend API and update state
  const fetchDestinations = () => {
    axios
      .get('http://localhost:3000/destination')
      .then((res) => setDestinations(res.data.destinations))
      .catch((error) => console.error('Error fetching destinations:', error));
  };

  // Load destinations when the component mounts (inline .then() avoids lint warning)
  useEffect(() => {
    axios
      .get('http://localhost:3000/destination')
      .then((res) => setDestinations(res.data.destinations))
      .catch((error) => console.error('Error fetching destinations:', error));
  }, []);

  // Reset all form inputs
  const clearForm = () => {
    setTitle('');
    setCountry('');
    setDescription('');
    setImage('');
    setPrice('');
    setFormRating('5');
    setFlightDuration('');
    setAirline('');
    setBestSeason('');
    setEditId(null);
  };

  // Open modal in Add mode
  const handleOpenAdd = () => {
    clearForm();
    setShowModal(true);
  };

  // Open modal in Edit mode and fill inputs with the selected destination
  const handleOpenEdit = (destination) => {
    setEditId(destination._id);
    setTitle(destination.title);
    setCountry(destination.country);
    setDescription(destination.description);
    setImage(destination.image);
    setPrice(destination.price);
    setFormRating(String(destination.rating));
    setFlightDuration(destination.flightDuration);
    setAirline(destination.airline);
    setBestSeason(destination.bestSeason);
    setShowModal(true);
  };

  // Close modal and clear inputs
  const handleCloseModal = () => {
    setShowModal(false);
    clearForm();
  };

  // Submit form to Add (POST) or Update (PUT) a destination
  const handleSubmit = async (e) => {
    e.preventDefault();

    const destinationData = {
      title,
      country,
      description,
      image,
      price: Number(price),
      rating: Number(formRating),
      flightDuration,
      airline,
      bestSeason,
    };

    try {
      if (editId) {
        // Update existing destination
        await axios.put(`http://localhost:3000/destination/${editId}`, destinationData);
      } else {
        // Add new destination
        await axios.post('http://localhost:3000/destination/add', destinationData);
      }

      handleCloseModal();
      fetchDestinations();
    } catch (error) {
      console.error('Error saving destination:', error);
    }
  };

  // Delete a destination by its _id
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/destination/${id}`);
      fetchDestinations();
    } catch (error) {
      console.error('Error deleting destination:', error);
    }
  };

  // Filter destinations by title search and rating select
  const filteredDestinations = destinations.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) &&
      (rating === 'all' || Number(d.rating) === Number(rating))
  );

  return (
    <Container>
      {/* Page header and Add Destination button */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: '#1c0a00' }}>
            🌍 Travel Destinations
          </h2>
          <p style={{ color: '#78350f' }} className="mb-0">
            Browse, search, add, edit, or delete destinations
          </p>
        </div>

        <Button variant="primary" className="rounded-pill px-4 fw-semibold shadow-sm" onClick={handleOpenAdd}>
          ✈️ Add Destination
        </Button>
      </div>

      {/* Search input, rating filter, and Reset button */}
      <Row className="g-3 mb-4 p-3 rounded-3 filter-bar align-items-center">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="🔍 Search destinations by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ borderColor: '#fde8cc' }}
          />
        </Col>

        <Col md={4}>
          <Form.Select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ borderColor: '#fde8cc' }}
          >
            <option value="all">⭐ All Ratings</option>
            <option value="5">★★★★★ 5 Stars</option>
            <option value="4">★★★★☆ 4 Stars</option>
            <option value="3">★★★☆☆ 3 Stars</option>
            <option value="2">★★☆☆☆ 2 Stars</option>
            <option value="1">★☆☆☆☆ 1 Star</option>
          </Form.Select>
        </Col>

        {/* Reset Filters button — only visible when filters are active */}
        <Col md={2}>
          <Button
            variant="outline-secondary"
            className="w-100 fw-semibold"
            style={{ borderColor: '#fde8cc', color: '#78350f' }}
            onClick={() => { setSearch(''); setRating('all'); }}
            disabled={search === '' && rating === 'all'}
          >
            🔄 Reset
          </Button>
        </Col>
      </Row>

      {/* Destinations grid */}
      {filteredDestinations.length === 0 ? (
        <div className="text-center p-5 rounded-3" style={{ background: '#fff7ed', border: '1px solid #fde8cc' }}>
          <p style={{ color: '#78350f' }} className="mb-0">
            No destinations match your search. Click "Add Destination" to create one.
          </p>
        </div>
      ) : (
        <Row>
          {filteredDestinations.map((destination) => (
            <Col key={destination._id} md={6} lg={4} className="mb-4">
              <DestinationCard
                destination={destination}
                onDelete={handleDelete}
                onEdit={handleOpenEdit}
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Add / Edit Destination Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton style={{ background: '#fff7ed', borderBottom: '1px solid #fde8cc' }}>
          <Modal.Title style={{ color: '#c2410c', fontWeight: 700 }}>
            {editId ? '✏️ Edit Destination' : '✈️ Add Destination'}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Paris"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Country</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. France"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Short description of the destination"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                placeholder="/images/paris.jpg or https://..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price ($)</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="e.g. 650"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <Form.Select
                    value={formRating}
                    onChange={(e) => setFormRating(e.target.value)}
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Flight Duration</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. 2h 30m"
                    value={flightDuration}
                    onChange={(e) => setFlightDuration(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Airline</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. Air France"
                    value={airline}
                    onChange={(e) => setAirline(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-2">
              <Form.Label>Best Season</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Spring"
                value={bestSeason}
                onChange={(e) => setBestSeason(e.target.value)}
                required
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer style={{ background: '#fff7ed', borderTop: '1px solid #fde8cc' }}>
            <Button variant="outline-secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" className="fw-semibold">
              {editId ? '💾 Save Changes' : '✈️ Add Destination'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default Destinations;
