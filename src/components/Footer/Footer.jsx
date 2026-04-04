import { useState } from 'react';
import { Link } from 'react-router-dom';
import { organization, services, footer } from '../../data/data';
import './Footer.css';

const Footer = () => {
  const [showMap, setShowMap] = useState(false);

  const getMapUrl = () => {
    const address = encodeURIComponent(organization.registeredOffice);
    return `https://maps.google.com/maps?q=${address}&z=15&output=embed`;
  };

  const getOpenMapsUrl = () => {
    const address = encodeURIComponent(organization.registeredOffice);
    return `https://www.google.com/maps/search/?api=1&query=${address}`;
  };

  return (
    <>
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
                  <li key={i}><Link to="/services#services" className="footer__link">{service.title}</Link></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__col-title">Contact</h4>
              <ul className="footer__contact-list">
                <li>
                  <button className="footer__address-btn" onClick={() => setShowMap(true)}>
                    {organization.registeredOffice}
                  </button>
                </li>
                <li>
                  <span className="footer__link">{organization.phone}</span>
                </li>
                <li>
                  <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${organization.email}`} target="_blank" rel="noreferrer" className="footer__link">{organization.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Map Drawer */}
      {showMap && (
        <div className="map-drawer-overlay" onClick={() => setShowMap(false)}>
          <div className="map-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="map-drawer__header">
              <div>
                <h3>Registered Office</h3>
                <p>{organization.registeredOffice}</p>
              </div>
              <button className="map-drawer__close" onClick={() => setShowMap(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="map-drawer__content">
              <iframe
                src={getMapUrl()}
                title="Office Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="map-drawer__footer">
              <a href={getOpenMapsUrl()} className="btn btn-primary">
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
