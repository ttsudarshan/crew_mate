import { Link } from 'react-router-dom';

function CrewmateCard({ crewmate }) {
  return (
    <div className="crewmate-card">
      <Link to={`/crewmate/${crewmate.id}`} className="card-link">
        <h3>{crewmate.name}</h3>
        <div className="card-info">
          {crewmate.speed && (
            <div className="info-item">
              <strong>Speed:</strong> {crewmate.speed}
            </div>
          )}
          {crewmate.color && (
            <div className="info-item">
              <strong>Color:</strong> {crewmate.color}
            </div>
          )}
          {crewmate.attribute && (
            <div className="info-item">
              <strong>Attribute:</strong> {crewmate.attribute}
            </div>
          )}
        </div>
      </Link>
      <div className="card-actions">
        <Link to={`/edit/${crewmate.id}`} className="btn-edit">
          Edit
        </Link>
      </div>
    </div>
  );
}

export default CrewmateCard;
