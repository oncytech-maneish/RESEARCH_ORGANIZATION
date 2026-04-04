import PageHero from '../../components/PageHero/PageHero';
import ScopeOfServices from './sections/ScopeOfServices';
import ProcessSection from './sections/ProcessSection';
import { services } from '../../data/data';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      <PageHero
        label="What We Do"
        title="Comprehensive Research & Consulting Services"
        subtitle="From field surveys to policy advisory — ESWRO offers a full spectrum of research, analytics, and capacity-building solutions tailored to your needs."
        dark
      />
      <ScopeOfServices />
      <ProcessSection />
    </div>
  );
};

export default Services;
