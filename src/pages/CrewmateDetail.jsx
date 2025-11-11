import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function CrewmateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [crewmate, setCrewmate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCrewmate();
  }, [id]);

  const fetchCrewmate = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      setCrewmate(data);
    } catch (error) {
      setError(error.message || 'Failed to fetch crewmate details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${crewmate.name}?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('crewmates')
        .delete()
        .eq('id', id);
      if (error) throw error;

      alert('Crewmate deleted successfully!');
      navigate('/gallery');
    } catch (error) {
      alert('Failed to delete crewmate: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading crewmate details...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <Link to="/gallery" className="btn-secondary">Back to Gallery</Link>
      </div>
    );
  }

  if (!crewmate) {
    return (
      <div className="error-container">
        <div className="error-message">Crewmate not found</div>
        <Link to="/gallery" className="btn-secondary">Back to Gallery</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>{crewmate.name}</h1>
        
        <div className="detail-info">
          <div className="info-row">
            <span className="label">Speed:</span>
            <span className="value">{crewmate.speed || 'Not specified'}</span>
          </div>
          
          <div className="info-row">
            <span className="label">Color:</span>
            <span className="value">{crewmate.color || 'Not specified'}</span>
          </div>
          
          <div className="info-row">
            <span className="label">Special Attribute:</span>
            <span className="value">{crewmate.attribute || 'Not specified'}</span>
          </div>
          
          <div className="info-row">
            <span className="label">Created:</span>
            <span className="value">
              {new Date(crewmate.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/edit/${crewmate.id}`} className="btn-primary">
            Edit Crewmate
          </Link>
          <button onClick={handleDelete} className="btn-danger">
            Delete Crewmate
          </button>
          <Link to="/gallery" className="btn-secondary">
            Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CrewmateDetail;
