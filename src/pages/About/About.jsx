import PageHero from '../../components/PageHero/PageHero';
import WhoWeAre from './sections/WhoWeAre';
import MissionVision from './sections/MissionVision';
import CoreObjectives from './sections/CoreObjectives';
import Leadership from './sections/Leadership';
import { about } from '../../data/data';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <PageHero
        label={about.hero.label}
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        dark
      />
      <WhoWeAre />
      <MissionVision />
      <CoreObjectives />
      <Leadership />
    </div>
  );
};

export default About;
