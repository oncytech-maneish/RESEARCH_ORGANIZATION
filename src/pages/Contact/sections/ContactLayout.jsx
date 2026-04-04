import { useState } from 'react';
import { organization, contact } from '../../../data/data';
import './ContactLayout.css';

const ContactLayout = () => {
  const initialFormState = Object.keys(contact.form.fields).reduce((acc, key) => {
    acc[key] = '';
    return acc;
  }, {});

  const [form, setForm] = useState(initialFormState);
  const [error, setError] = useState('');
  const [showMap, setShowMap] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const buildBody = () => {
    return `Hello,
I am ${form.fullName}${form.organisation ? ` from ${form.organisation}` : ''}.
${form.message}${form.phone ? `\nMy contact no is ${form.phone}` : ''}`;
  };

  const getGmailLink = () => {
    const recipient = organization.email;
    const subject = form.subject;
    const body = buildBody();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validateForm = () => {
    if (!form.fullName.trim()) {
      setError('Please enter your full name');
      return false;
    }
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    if (!form.email.trim() || !emailRegex.test(form.email.toLowerCase())) {
      setError('Please enter a valid Gmail address');
      return false;
    }
    if (!form.subject.trim()) {
      setError('Please enter a subject');
      return false;
    }
    if (!form.message.trim()) {
      setError('Please enter your message');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      window.open(getGmailLink(), '_blank');
    }
  };

  const getMapUrl = () => {
    const address = encodeURIComponent(organization.registeredOffice);
    return `https://maps.google.com/maps?q=${address}&z=15&output=embed`;
  };

  const getOpenMapsUrl = () => {
    const address = encodeURIComponent(organization.registeredOffice);
    return `https://www.google.com/maps/search/?api=1&query=${address}`;
  };

  const contactDetails = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" strokeWidth="2"/>
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      label: 'Registered Office',
      isAddress: true,
      lines: [organization.registeredOffice],
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 16.72V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      label: 'Phone',
      lines: [organization.phone],
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      label: 'Email',
      link: `https://mail.google.com/mail/?view=cm&fs=1&to=${organization.email}`,
      lines: [organization.email],
    },
  ];

  const textFields = ['fullName', 'organisation', 'email', 'phone', 'subject'];

  return (
    <section className="contact-layout section">
      <div className="container contact-layout__inner">

        {/* Left — Contact Info */}
        <div className="contact-info">
          <h3 className="contact-info__title">{contact.info.title}</h3>

          <div className="contact-info__list">
            {contactDetails.map((d, i) => (
              <div className="contact-info__item" key={i}>
                <div className="contact-info__icon">{d.icon}</div>
                <div className="contact-info__body">
                  <span className="contact-info__label">{d.label}</span>
                  {d.link ? (
                    <a href={d.link} className="contact-info__val contact-info__val--link">{d.lines[0]}</a>
                  ) : d.isAddress ? (
                    <button className="contact-info__address-btn" onClick={() => setShowMap(true)}>{d.lines[0]}</button>
                  ) : (
                    d.lines.map((l, j) => (
                      <span className="contact-info__val" key={j}>{l}</span>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>

          <a href={`https://wa.me/91${organization.phone.replace(/\s/g, '')}`} target="_blank" rel="noreferrer" className="whatsapp-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {contact.whatsapp}
          </a>
        </div>

        {/* Right — Form */}
        <div className="contact-form-wrap">
          <h3 className="contact-form-wrap__title">{contact.form.title}</h3>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {error && <div className="contact-form__error">{error}</div>}
            
            <div className="contact-form__row">
              <div className="contact-form__field">
                <label className="contact-form__label">
                  {contact.form.fields.fullName.label} {contact.form.fields.fullName.required && <span>*</span>}
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  className="contact-form__input"
                  placeholder={contact.form.fields.fullName.placeholder}
                  value={form.fullName}
                  onChange={handleChange}
                  required={contact.form.fields.fullName.required}
                />
              </div>
              <div className="contact-form__field">
                <label className="contact-form__label">
                  {contact.form.fields.organisation.label}
                </label>
                <input
                  id="organisation"
                  type="text"
                  name="organisation"
                  className="contact-form__input"
                  placeholder={contact.form.fields.organisation.placeholder}
                  value={form.organisation}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact-form__row">
              <div className="contact-form__field">
                <label className="contact-form__label">
                  {contact.form.fields.email.label} {contact.form.fields.email.required && <span>*</span>}
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="contact-form__input"
                  placeholder={contact.form.fields.email.placeholder}
                  value={form.email}
                  onChange={handleChange}
                  required={contact.form.fields.email.required}
                />
              </div>
              <div className="contact-form__field">
                <label className="contact-form__label">
                  {contact.form.fields.phone.label}
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  className="contact-form__input"
                  placeholder={contact.form.fields.phone.placeholder}
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label">
                {contact.form.fields.subject.label} {contact.form.fields.subject.required && <span>*</span>}
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                className="contact-form__input"
                placeholder={contact.form.fields.subject.placeholder}
                value={form.subject}
                onChange={handleChange}
                required={contact.form.fields.subject.required}
              />
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label">
                {contact.form.fields.message.label} {contact.form.fields.message.required && <span>*</span>}
              </label>
              <textarea
                id="message"
                name="message"
                className="contact-form__textarea"
                placeholder={contact.form.fields.message.placeholder}
                rows={contact.form.fields.message.rows}
                value={form.message}
                onChange={handleChange}
                required={contact.form.fields.message.required}
              />
            </div>

            <button type="submit" id="submit-contact" className="btn btn-primary contact-form__submit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {contact.form.submitButton}
            </button>
          </form>
        </div>
      </div>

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
    </section>
  );
};

export default ContactLayout;
