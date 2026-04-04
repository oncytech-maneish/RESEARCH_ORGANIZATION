import { Link } from 'react-router-dom';
import { organization, services, footer } from '../../data/data';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__grid">

          {/* Brand col */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/image.png" alt="ESWRO Logo" className="footer__logo-icon" />
              <span className="footer__logo-name">ESWRO</span>
            </div>
            <p className="footer__brand-desc">
              {organization.fullName}. Transforming information into actionable insights for governments, NGOs and corporates across India.
            </p>
            <p className="footer__since">SINCE {organization.founded}</p>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__list">
              {footer.quickLinks.map((link, i) => (
                <li key={i}><Link to={link.path} className="footer__link">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__list">
              {services.map((service, i) => (
                <li key={i}><Link to="/services" className="footer__link">{service.title}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <span>{organization.registeredOffice}</span>
              </li>
              <li>
                <a href={`tel:${organization.phone.replace(/\s/g, '')}`} className="footer__link">{organization.phone}</a>
              </li>
              <li>
                <a href={`mailto:${organization.email}`} className="footer__link">{organization.email}</a>
              </li>
              <li>
                <span>{organization.website}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
