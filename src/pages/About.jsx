function About() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>About Balee Store</h1>
        <p>
          We're a passionate team building a modern e-commerce experience.
          Balee Store is a demo React application built using Components,
          Props, React Router, and a Node.js + MongoDB backend — showcasing
          full-stack development skills.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="about-card-icon">⚛️</div>
          <h3>React Frontend</h3>
          <p>Built with React 19, Vite, and React Router for blazing fast performance.</p>
        </div>
        <div className="about-card">
          <div className="about-card-icon">🗄️</div>
          <h3>Node.js Backend</h3>
          <p>Express.js server with RESTful APIs handling CRUD operations seamlessly.</p>
        </div>
        <div className="about-card">
          <div className="about-card-icon">🍃</div>
          <h3>MongoDB Database</h3>
          <p>Mongoose ODM for elegant data modeling and flexible schema design.</p>
        </div>
      </div>
    </div>
  );
}

export default About;