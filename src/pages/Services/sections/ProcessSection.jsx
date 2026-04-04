import { Link } from 'react-router-dom';
import { processSection } from '../../../data/data';
import './ProcessSection.css';

const ProcessSection = () => {
  return (
    <section className="process section">
      <div className="container">
        <div className="process__header">
          <span className="section-label">{processSection.label}</span>
          <h2 className="section-title">{processSection.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{processSection.subtitle}</p>
        </div>

        <div className="process__steps">
          {processSection.steps.map((s, i) => (
            <div className="process__step" key={i}>
              <div className="process__step-num">{s.num}</div>
              {i < processSection.steps.length - 1 && <div className="process__connector" />}
              <div className="process__step-body">
                <h3 className="process__step-title">{s.title}</h3>
                <p className="process__step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="process__cta">
          <div className="process__cta-card">
            <div className="process__cta-text">
              <h3 className="process__cta-title">{processSection.cta.title}</h3>
              <p className="process__cta-desc">{processSection.cta.desc}</p>
            </div>
            <Link to="/contact" className="btn btn-accent process__cta-btn">{processSection.cta.button}</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
