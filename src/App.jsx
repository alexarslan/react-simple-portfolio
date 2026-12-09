import NavMenu from './components/NavMenu.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Features from './components/Features.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

import projectImg01 from './components/images/project/caw.png';
import projectImg02 from './components/images/project/cr.png';
import projectImg03 from './components/images/project/cbd.png';

import AOS from 'aos';
import 'aos/dist/aos.css';
import './styles/custom.css';

function App() {
  AOS.init();
  return (
    <>
      <NavMenu />
      <About />
      <div
        id="projects"
        className="mx-auto col-lg-12 text-center"
        style={{ paddingTop: '50px' }}
      >
        <div className="col-lg-8 mx-auto mb-4">
          <h2 id="project-heading" style={{ paddingTop: '25px' }}>
            Please check out some of my completed projects
          </h2>
        </div>
      </div>
      <div className="container">
        <div className="row" data-aos="slide-up">
          <div className="col-lg-4">
            <Projects
              img={projectImg01}
              company="JL Auto Inc."
              webUrl="http://charlotteautowiz.com/"
              description="Local Auto Mechanic Shop asked us to build a booking system for their business."
            />
          </div>
          <div className="col-lg-4">
            <Projects
              img={projectImg02}
              company="Carolina Recycles Inc."
              webUrl="https://carolinarecycles.com"
              description="Hawk Sanitation Rebranding, Company name change, logo and static website."
            />
          </div>
          <div className="col-lg-4">
            <Projects
              img={projectImg03}
              company="Charlotte Budget Dumpster Inc."
              webUrl="https://charlottebudgetdumpster.com"
              description="Our clients at Charlotte Budget Dumpster wanted an online ordering system."
            />
          </div>
        </div>
      </div>
      <Features />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
