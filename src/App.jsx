import './App.css';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import HowItWorks from './components/HowItWorks/HowItWorks';
import HowYardDrives from './components/HowYardDrives/HowYardDrives';
import RealYield from './components/RealYield/RealYield';
import TokenDesign from './components/TokenDesign/TokenDesign';
import WhatIsBackyard from './components/WhatIsBackyard/WhatIsBackyard';

function App() {
  return (
    <div className="mainContainer">
      <Header />
      <Hero />
      <WhatIsBackyard />
      <HowItWorks />
      <TokenDesign />
      <HowYardDrives />
      <RealYield />
      <Footer />
    </div>
  );
}

export default App;
