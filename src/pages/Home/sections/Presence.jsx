import { statesCovered, presence } from '../../../data/data';
import './Presence.css';

const Presence = () => {
  return (
    <section className="presence section">
      <div className="container">
        <div className="presence__header">
          <span className="section-label">{presence.label}</span>
          <h2 className="section-title presence__title">
            {presence.title} <span className="presence__accent">{presence.titleAccent}</span>
          </h2>
          <p className="section-subtitle presence__subtitle">{presence.subtitle}</p>
        </div>

        <div className="presence__states">
          {statesCovered.map((state, i) => (
            <div className="presence__state" key={i}>
              <span className="presence__state-dot" />
              {state}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Presence;
