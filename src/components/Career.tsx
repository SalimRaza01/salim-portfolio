import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>React Native Trainee</h4>
                <h5>Mobiloitte Technologies</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
    Worked as a React Native trainee developing a fitness application with
    features like workout tracking, activity monitoring, and user progress
    management. Focused on learning mobile app architecture, UI development,
    and API integration for real-time fitness data.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer</h4>
                <h5>AgVa Healthcare</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
                Developed healthcare mobile applications including ventilator monitoring
    and insulin tracking systems. Implemented real-time medical data handling,
    device monitoring features, and secure backend integrations using Flutter
    and cloud services.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter Developer</h4>
                <h5>FiberiseFit</h5>
              </div>
              <h3>PRESENT</h3>
            </div>
            <p>
              Working on the Lyte Health mobile application focused on fitness and health
    tracking. Implemented wearable device integration, activity monitoring,
    step tracking, and real-time synchronization with backend services for
    health analytics and user insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
