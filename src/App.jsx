import logo from './logo.svg';
import './App.css';
import ConfigRouter from './configRouter';
import { useActivityTimeout } from './services/auth';
function App() {
   useActivityTimeout();
   return <ConfigRouter />;
}

export default App;
