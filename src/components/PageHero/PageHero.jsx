import './PageHero.css';

const PageHero = ({ label, title, subtitle, dark = false }) => {
  return (
    <section className={`page-hero ${dark ? 'page-hero--dark' : ''}`}>
      <div className="container page-hero__inner">
        <span className="page-hero__label">{label}</span>
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHero;
