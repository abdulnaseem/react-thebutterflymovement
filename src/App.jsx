import { Navigate, Routes, Route } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import ScrollManager from './components/layout/ScrollManager';
import Home from './routes/home/home';
import OurStory from './routes/our-story/our-story';
import Founder from './routes/founder/founder';
import BrawlersBoxing from './routes/brawlers-boxing/brawlers-boxing';
import Grappling from './routes/grappling/grappling';
import Contact from './routes/contact/contact';
import Team from './routes/team/team';
import NotFound from './routes/not-found/not-found';
import Projects from './routes/projects/projects';

function App() {
  return (
    <>
        <a className="tbm-skip-link" href="#content">Skip to main content</a>
        <ScrollManager />
        <Navigation />
        <div id="content" tabIndex={-1} className="outline-none">
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path='/founder' element={<Founder />} />
          <Route path="/team" element={<Team />} />
          <Route path="/projects" element={<Projects />} />
          {/* The optional part opens a gallery photograph, as in /grappling/3 */}
          <Route path="/brawlers-boxing/:imageId?" element={<BrawlersBoxing />} />
          <Route path="/grappling/:imageId?" element={<Grappling />} />
          <Route path="/contact" element={<Contact />} />

          {/* Old addresses still linked from search results and bookmarks */}
          <Route path="/about" element={<Navigate to="/our-story" replace />} />
          <Route path="/the-grapple-hub" element={<Navigate to="/grappling" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        </div>
    </>
    
  )
}

export default App