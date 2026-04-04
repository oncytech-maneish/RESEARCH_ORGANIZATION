import { stats } from '../../../data/data';
import './Stats.css';

const Stats = () => {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {stats.map((s, i) => (
          <div className="stats__item" key={i}>
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
