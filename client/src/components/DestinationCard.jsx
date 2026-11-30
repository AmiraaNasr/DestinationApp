import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function DestinationCard({ destination, onDelete, onEdit }) {
  // Build star string based on rating (1 to 5)
  const stars = '★'.repeat(destination.rating) + '☆'.repeat(5 - destination.rating);

  return (
    <Card className="h-100 destination-card shadow-sm">
      <Card.Img
        variant="top"
        src={destination.image}
        alt={destination.title}
        className="destination-card-img"
      />

      <Card.Body className="d-flex flex-column">
        {/* Title + country badge */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold mb-0" style={{ color: '#1c0a00' }}>
            {destination.title}
          </Card.Title>
          <Badge style={{ background: '#f97316' }}>{destination.country}</Badge>
        </div>

        {/* Description */}
        <Card.Text className="small flex-grow-1" style={{ color: '#78350f' }}>
          {destination.description}
        </Card.Text>

        {/* Price + stars */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="fw-bold fs-5" style={{ color: '#f97316' }}>
            ${destination.price}
          </span>
          <span className="rating-stars" title={`${destination.rating} / 5`}>
            {stars}
          </span>
        </div>

        {/* Action buttons */}
        <div className="d-flex gap-2">
          <Link
            to={`/destinations/${destination._id}`}
            className="btn btn-primary btn-sm flex-grow-1 fw-semibold"
          >
            👁 View Details
          </Link>
          <Button
            variant="outline-warning"
            size="sm"
            onClick={() => onEdit(destination)}
            style={{ color: '#b45309', borderColor: '#fbbf24' }}
          >
            ✏️
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(destination._id)}
          >
            🗑️
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default DestinationCard;
