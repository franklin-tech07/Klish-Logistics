import { useState } from 'react';
import './index.css';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Home    from './pages/Home';
import About   from './pages/About';
import Services from './pages/Services';
import Tracking from './pages/Tracking';
import Contact  from './pages/Contact';

const PAGES = { home: Home, about: About, services: Services, tracking: Tracking, contact: Contact };

export default function App() {
  const [page, setPage] = useState('home');

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const Page = PAGES[page] || Home;

  return (
    <div className="page-shell">
      <Navbar active={page} navigate={navigate} />
      <main className="page-body">
        <Page navigate={navigate} />
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
