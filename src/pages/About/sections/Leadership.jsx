import { leadership, organization } from '../../../data/data';
import leaderImage from '../../../../IMAGES/leaderimage.png';
import './Leadership.css';

const Leadership = () => {
  return (
    <section className="leadership section">
      <div className="container">
        <div className="leadership__header">
          <span className="section-label">{leadership.label}</span>
          <h2 className="section-title">{leadership.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{leadership.subtitle}</p>
        </div>

        <div className="leadership__card-wrap">
          {leadership.members.map((leader, i) => (
            <div className="leadership__card card" key={i}>
              <div className="leadership__avatar">
                <img src={leaderImage} alt={leader.name} />
              </div>

              <div className="leadership__info">
                <div>
                  <div className="leadership__role-badge">{leader.title}</div>
                  <h3 className="leadership__name">{leader.name}</h3>
                  <p className="leadership__tagline">{leader.tagline}</p>
                </div>

                <p className="leadership__bio">{leader.bio}</p>

                <div className="leadership__stats">
                  <div className="leadership__stat">
                    <span className="leadership__stat-value">{organization.statesCovered}+</span>
                    <span className="leadership__stat-label">States Covered</span>
                  </div>
                  <div className="leadership__stat">
                    <span className="leadership__stat-value">100+</span>
                    <span className="leadership__stat-label">Partners</span>
                  </div>
                  <div className="leadership__stat">
                    <span className="leadership__stat-value">36+</span>
                    <span className="leadership__stat-label">Years Experience</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
