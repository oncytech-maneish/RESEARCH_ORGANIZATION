import Hero from './sections/Hero';
import Stats from './sections/Stats';
import WhyPartner from './sections/WhyPartner';
import Presence from './sections/Presence';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Stats />
      <WhyPartner />
      <Presence />
    </div>
  );
};

export default Home;
