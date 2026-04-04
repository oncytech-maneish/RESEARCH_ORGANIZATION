import { whyPartner } from '../../../data/data';
import './WhyPartner.css';

const WhyPartner = () => {
  return (
    <section className="why-partner section">
      <div className="container">
        <div className="why-partner__header">
          <span className="section-label">{whyPartner.label}</span>
          <h2 className="section-title">{whyPartner.title}</h2>
          <div className="divider" />
          <p className="section-subtitle">{whyPartner.subtitle}</p>
        </div>

        <div className="why-partner__grid">
          {whyPartner.cards.map((card, i) => (
            <div className="why-partner__card" key={i}>
              <div className="why-partner__body">
                <h3 className="why-partner__title">{card.title}</h3>
                <ul className="why-partner__points">
                  {card.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;
