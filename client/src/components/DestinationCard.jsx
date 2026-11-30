import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function DestinationCard({ destination, onDelete, onEdit }) {
  // Build simple star string based on rating (1 to 5)
  const stars = '★'.repeat(destination.rating) + '☆'.repeat(5 - destination.rating);

  return (
    <Card className="h-100 destination-card shadow-sm bg-white">
      <Card.Img
        variant="top"
        src={destination.image}
        alt={destination.title}
        className="destination-card-img"
      />

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold mb-0">{destination.title}</Card.Title>
          <Badge bg="primary">{destination.country}</Badge>
        </div>

        <Card.Text className="text-muted small flex-grow-1">
          {destination.description}
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="fw-bold text-primary fs-5">${destination.price}</span>
          <span className="rating-stars" title={`${destination.rating} / 5`}>
            {stars}
          </span>
        </div>

        {/* Action buttons */}
        <div className="d-flex gap-2">
          <Link
            to={`/destinations/${destination._id}`}
            className="btn btn-primary btn-sm flex-grow-1"
          >
            View Details
          </Link>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => onEdit(destination)}
          >
            Edit
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(destination._id)}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default DestinationCard;
