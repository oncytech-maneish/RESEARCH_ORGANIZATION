import { Link } from 'react-router-dom';
import { hero } from '../../../data/data';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__label">{hero.label}</span>
          <h1 className="hero__title">
            {hero.title.split(' ').map((word, i) => (
              i === 0 ? <span key={i}>{word}<br /></span> : word + ' '
            ))}
            <span className="hero__title-accent">{hero.titleAccent}</span>
          </h1>
          <p className="hero__desc">{hero.description}</p>
          <div className="hero__actions">
            <Link to="/services" className="btn btn-primary">{hero.ctaPrimary}</Link>
            <Link to="/contact" className="btn btn-outline">{hero.ctaSecondary}</Link>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-card">
            <div className="hero__visual-bg" />
            <svg className="hero__network" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="200" cy="150" r="12" fill="white" opacity="0.9"/>
              <circle cx="100" cy="80"  r="8"  fill="white" opacity="0.75"/>
              <circle cx="310" cy="70"  r="8"  fill="white" opacity="0.75"/>
              <circle cx="60"  cy="190" r="7"  fill="white" opacity="0.65"/>
              <circle cx="340" cy="200" r="7"  fill="white" opacity="0.65"/>
              <circle cx="150" cy="250" r="7"  fill="white" opacity="0.65"/>
              <circle cx="270" cy="240" r="7"  fill="white" opacity="0.65"/>
              <circle cx="80"  cy="120" r="5"  fill="white" opacity="0.5"/>
              <circle cx="330" cy="140" r="5"  fill="white" opacity="0.5"/>
              <circle cx="220" cy="60"  r="5"  fill="white" opacity="0.5"/>
              <circle cx="170" cy="190" r="5"  fill="white" opacity="0.5"/>
              <circle cx="250" cy="180" r="5"  fill="white" opacity="0.5"/>
              <line x1="200" y1="150" x2="100" y2="80"  stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="200" y1="150" x2="310" y2="70"  stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="200" y1="150" x2="60"  y2="190" stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="200" y1="150" x2="340" y2="200" stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="200" y1="150" x2="150" y2="250" stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="200" y1="150" x2="270" y2="240" stroke="white" strokeWidth="1" opacity="0.35"/>
              <line x1="100" y1="80"  x2="80"  y2="120" stroke="white" strokeWidth="1" opacity="0.25"/>
              <line x1="310" y1="70"  x2="330" y2="140" stroke="white" strokeWidth="1" opacity="0.25"/>
              <line x1="100" y1="80"  x2="220" y2="60"  stroke="white" strokeWidth="1" opacity="0.25"/>
              <line x1="310" y1="70"  x2="220" y2="60"  stroke="white" strokeWidth="1" opacity="0.25"/>
              <line x1="60"  y1="190" x2="150" y2="250" stroke="white" strokeWidth="1" opacity="0.2"/>
              <line x1="340" y1="200" x2="270" y2="240" stroke="white" strokeWidth="1" opacity="0.2"/>
              <line x1="170" y1="190" x2="150" y2="250" stroke="white" strokeWidth="1" opacity="0.2"/>
              <line x1="250" y1="180" x2="270" y2="240" stroke="white" strokeWidth="1" opacity="0.2"/>
              <line x1="200" y1="150" x2="170" y2="190" stroke="white" strokeWidth="1" opacity="0.3"/>
              <line x1="200" y1="150" x2="250" y2="180" stroke="white" strokeWidth="1" opacity="0.3"/>
            </svg>
            {hero.tags.map((tag, i) => (
              <div key={i} className={`hero__tag hero__tag--${i + 1}`}>
                <span className="hero__tag-dot" />{tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
