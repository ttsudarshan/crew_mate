import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function CreateCrewmate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    speed: '',
    color: '',
    attribute: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

    setLoading(true);
    setError('');

    try {
      const { error } = await supabase
        .from('crewmates')
        .insert([
          {
            name: formData.name,
            speed: formData.speed,
            color: formData.color,
            attribute: formData.attribute
          }
        ]);

      if (error) throw error;

      alert('Crewmate created successfully!');
      navigate('/gallery');
    } catch (error) {
      setError(error.message || 'Failed to create crewmate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <h1>Create a New Crewmate</h1>
      <p className="subtitle">Fill in the details below to add a new member to your crew!</p>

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
        </div>

        <div className="form-group">
          <label>Speed</label>
          <div className="radio-group">
            {['Slow', 'Medium', 'Fast'].map((speed) => (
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
        </div>

        <div className="form-group">
          <label>Color</label>
          <div className="radio-group">
            {['Red', 'Blue', 'Green', 'Yellow', 'Purple'].map((color) => (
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
        </div>

        <div className="form-group">
          <label>Special Attribute</label>
          <div className="radio-group">
            {['Leader', 'Fighter', 'Engineer', 'Medic'].map((attr) => (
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
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Crewmate'}
        </button>
      </form>
    </div>
  );
}

export default CreateCrewmate;
