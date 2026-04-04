import { Link } from 'react-router-dom';
import { whoWeAre } from '../../../data/data';
import './WhoWeAre.css';

const WhoWeAre = () => {
  return (
    <section className="who-we-are section">
      <div className="container who-we-are__inner">
        <div className="who-we-are__content">
          <span className="section-label">{whoWeAre.label}</span>
          <h2 className="section-title">{whoWeAre.title}</h2>
          <p className="who-we-are__text">{whoWeAre.description1}</p>
          <p className="who-we-are__text">{whoWeAre.description2}</p>
          <div className="who-we-are__actions">
            <Link to="/services" className="btn btn-primary btn-sm">{whoWeAre.ctaPrimary}</Link>
            <Link to="/contact" className="btn btn-outline btn-sm">{whoWeAre.ctaSecondary}</Link>
          </div>
        </div>

        <div className="who-we-are__visual">
          <div className="who-we-are__img-wrap">
            <img src="/whoweare.svg" alt="Research and Data Analysis" className="who-we-are__img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
