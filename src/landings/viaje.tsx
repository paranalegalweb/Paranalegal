import { createRoot } from 'react-dom/client';
import { LandingPage } from './LandingPage';
import { viaje } from './content';
import '../styles/index.css';

createRoot(document.getElementById('root')!).render(<LandingPage content={viaje} />);
