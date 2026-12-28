import ReactDOM from 'react-dom/client';
import '../tokens/tokens.css';
import { ToastProvider } from '../index';
import { ShowcaseApp } from './ShowcaseApp';

export { ShowcaseApp } from './ShowcaseApp';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <ToastProvider position="bottom-right">
    <ShowcaseApp />
  </ToastProvider>
);
