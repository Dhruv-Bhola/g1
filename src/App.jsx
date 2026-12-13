import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Divider from './components/Divider.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Journey from './components/Journey.jsx';
import Credentials from './components/Credentials.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <Work />
        <About />
        <Journey />
        <Credentials />
      </main>
      <Footer />
    </>
  );
}
