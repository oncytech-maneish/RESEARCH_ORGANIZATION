import { services, scopeOfServices } from '../../../data/data';
import './ScopeOfServices.css';

const colorMap = {
  0: 'blue',
  1: 'navy',
  2: 'blue',
  3: 'navy',
};

const ScopeOfServices = () => {
  return (
    <section id="services" className="scope section">
      <div className="container">
        <div className="scope__header">
          <span className="section-label">{scopeOfServices.label}</span>
          <h2 className="section-title">{scopeOfServices.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{scopeOfServices.subtitle}</p>
        </div>

        <div className="scope__grid">
          {services.map((cat, i) => (
            <div className={`scope__card scope__card--${colorMap[i]}`} key={i}>
              <div className="scope__card-header">
                <h3 className="scope__title">{cat.title}</h3>
              </div>
              <ul className="scope__list">
                {cat.items.map((item, j) => (
                  <li className="scope__item" key={j}>
                    <span className="scope__check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScopeOfServices;
