import PageHero from '../../components/PageHero/PageHero';
import ContactLayout from './sections/ContactLayout';
import { contact } from '../../data/data';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <PageHero
        label={contact.hero.label}
        title={contact.hero.title}
        subtitle={contact.hero.subtitle}
        dark
      />
      <ContactLayout />
    </div>
  );
};

export default Contact;
