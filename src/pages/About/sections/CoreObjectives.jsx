import { coreObjectives } from '../../../data/data';
import './CoreObjectives.css';

const CoreObjectives = () => {
  return (
    <section className="core-objectives section">
      <div className="container">
        <div className="core-objectives__header">
          <span className="section-label">{coreObjectives.label}</span>
          <h2 className="section-title">{coreObjectives.title}</h2>
          <div className="divider" />
        </div>

        <div className="core-objectives__grid">
          {coreObjectives.objectives.map((obj, i) => (
            <div className="core-objectives__item" key={i}>
              <div className="core-objectives__num">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#2563eb" strokeWidth="2"/>
                  <path d="M8 12l3 3 5-5" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="core-objectives__text">{obj}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreObjectives;
