import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to Crewmate Creator! 🚀</h1>
      <p className="subtitle">
        Build your dream team by creating and managing your custom crewmates.
      </p>
      
      <div className="home-content">
        <div className="feature-card">
          <h2>Create Your Crew</h2>
          <p>
            Design unique crewmates with different attributes, colors, and abilities.
            Give each one a name and special characteristics that make them stand out!
          </p>
          <Link to="/create" className="btn-primary">
            Create a Crewmate
          </Link>
        </div>

        <div className="feature-card">
          <h2>View Your Gallery</h2>
          <p>
            Browse through all your created crewmates in one place.
            See their details, edit them, or remove them from your crew.
          </p>
          <Link to="/gallery" className="btn-secondary">
            View Gallery
          </Link>
        </div>
      </div>

      <div className="info-section">
        <h3>What can you do?</h3>
        <ul className="feature-list">
          <li>✅ Create new crewmates with custom attributes</li>
          <li>✅ View all your crewmates in a gallery</li>
          <li>✅ See detailed information about each crewmate</li>
          <li>✅ Edit existing crewmates</li>
          <li>✅ Delete crewmates you no longer need</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
