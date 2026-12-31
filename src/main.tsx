import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/theme.css';
import './styles/lesson.css';
import App from './App';
createRoot(document.getElementById('root')!).render(<App />);
