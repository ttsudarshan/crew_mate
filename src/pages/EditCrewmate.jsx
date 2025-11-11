import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function EditCrewmate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    speed: '',
    color: '',
    attribute: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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

      setFormData({
        name: data.name || '',
        speed: data.speed || '',
        color: data.color || '',
        attribute: data.attribute || ''
      });
    } catch (error) {
      setError(error.message || 'Failed to fetch crewmate');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const { error } = await supabase
        .from('crewmates')
        .update({
          name: formData.name,
          speed: formData.speed,
          color: formData.color,
          attribute: formData.attribute
        })
        .eq('id', id);

      if (error) throw error;

      alert('Crewmate updated successfully!');
      navigate(`/crewmate/${id}`);
    } catch (error) {
      setError(error.message || 'Failed to update crewmate');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this crewmate?')) {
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
    return <div className="loading">Loading crewmate...</div>;
  }

  return (
    <div className="edit-page">
      <h1>Edit Crewmate</h1>
      <p className="subtitle">Update the details of your crewmate below.</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="crewmate-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter crewmate name"
            required
          />
          <p className="current-value">Current: {formData.name}</p>
        </div>

        <div className="form-group">
          <label>Speed</label>
          <div className="radio-group">
            {['Slow', 'Medium', 'Fast'].map(speed => (
              <label key={speed} className="radio-label">
                <input
                  type="radio"
                  name="speed"
                  value={speed}
                  checked={formData.speed === speed}
                  onChange={handleChange}
                />
                {speed}
              </label>
            ))}
          </div>
          <p className="current-value">Current: {formData.speed || 'None'}</p>
        </div>

        <div className="form-group">
          <label>Color</label>
          <div className="radio-group">
            {['Red', 'Blue', 'Green', 'Yellow', 'Purple'].map(color => (
              <label key={color} className="radio-label">
                <input
                  type="radio"
                  name="color"
                  value={color}
                  checked={formData.color === color}
                  onChange={handleChange}
                />
                {color}
              </label>
            ))}
          </div>
          <p className="current-value">Current: {formData.color || 'None'}</p>
        </div>

        <div className="form-group">
          <label>Special Attribute</label>
          <div className="radio-group">
            {['Leader', 'Fighter', 'Engineer', 'Medic'].map(attr => (
              <label key={attr} className="radio-label">
                <input
                  type="radio"
                  name="attribute"
                  value={attr}
                  checked={formData.attribute === attr}
                  onChange={handleChange}
                />
                {attr}
              </label>
            ))}
          </div>
          <p className="current-value">Current: {formData.attribute || 'None'}</p>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Updating...' : 'Update Crewmate'}
          </button>
          <button type="button" onClick={handleDelete} className="btn-danger">
            Delete Crewmate
          </button>
          <Link to={`/crewmate/${id}`} className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default EditCrewmate;
