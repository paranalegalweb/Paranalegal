import { createRoot } from 'react-dom/client';
import { LandingPage } from './LandingPage';
import { uniones } from './content';
import '../styles/index.css';

createRoot(document.getElementById('root')!).render(<LandingPage content={uniones} />);
