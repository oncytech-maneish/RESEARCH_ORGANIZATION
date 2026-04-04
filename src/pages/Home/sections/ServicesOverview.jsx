import { Link } from 'react-router-dom';
import { services } from '../../../data/data';
import './ServicesOverview.css';

const ServicesOverview = () => {
  return (
    <section className="services-overview section">
      <div className="container">
        <div className="services-overview__header">
          <div>
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Core Offerings</h2>
            <div className="divider" />
          </div>
          <p className="section-subtitle services-overview__subtitle">
            From grassroots surveys to high-level policy consulting, our services are
            designed to deliver measurable impact across government, nonprofit, and corporate sectors.
          </p>
        </div>

        <div className="services-overview__grid">
          {services.map((s, i) => (
            <div className="services-overview__card card" key={i}>
              <h3 className="services-overview__title">{s.title}</h3>
              <p className="services-overview__desc">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="services-overview__cta">
          <Link to="/services" className="btn btn-outline">
            View All Services &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
