import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import CrewmateCard from '../components/CrewmateCard';

function Gallery() {
  const [crewmates, setCrewmates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCrewmates();
  }, []);

  const fetchCrewmates = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setCrewmates(data || []);
    } catch (error) {
      setError(error.message || 'Failed to fetch crewmates');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading crewmates...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="gallery-page">
      <h1>Your Crewmate Gallery</h1>
      <p className="subtitle">
        {crewmates.length === 0
          ? "You haven't created any crewmates yet. Start building your crew!"
          : `You have ${crewmates.length} crewmate${crewmates.length !== 1 ? 's' : ''} in your crew.`}
      </p>

      {crewmates.length === 0 ? (
        <div className="empty-state">
          <p>Your gallery is empty.</p>
          <a href="/create" className="btn-primary">Create Your First Crewmate</a>
        </div>
      ) : (
        <div className="crewmates-grid">
          {crewmates.map((crewmate) => (
            <CrewmateCard key={crewmate.id} crewmate={crewmate} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;
