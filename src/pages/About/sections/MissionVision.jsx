import { mission, vision } from '../../../data/data';
import './MissionVision.css';

const cards = [mission, vision];

const MissionVision = () => {
  return (
    <section className="mission-vision section">
      <div className="container">
        <div className="mission-vision__grid">
          {cards.map((c, i) => (
            <div className="mission-vision__card card" key={i}>
              <h3 className="mission-vision__title">{c.title}</h3>
              <p className="mission-vision__text">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
