import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';

const container = document.getElementById('root');

if (!container) {
    throw new Error("'root' element not found");
}

const root: ReactDOM.Root = ReactDOM.createRoot(container as HTMLElement);
root.render(<App />);
