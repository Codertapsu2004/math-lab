import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/theme.css';
import './styles/lesson.css';
import App from './App';
// BẢN THỬ: thêm ?toi để xem giao diện tối, ?mo để mở sẵn mọi lời giải.
if (location.search.includes('toi')) for (const sh of Array.from(document.styleSheets)) { try { for (const r of Array.from(sh.cssRules)) if (r instanceof CSSMediaRule && r.media.mediaText.includes('dark')) r.media.mediaText = 'all'; } catch { /* bỏ qua */ } }
createRoot(document.getElementById('root')!).render(<App />);
