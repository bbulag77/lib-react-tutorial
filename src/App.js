 
import './App.css';
import Nav from './component/Nav';
import Footer from './component/Footer';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './Pages/Home';
import Books from './Pages/Books';

function App() {
  return (
    <Router>
      <div className="App">
       <Nav />
       <Routes>
        <Route path="../Home" element={<Home />} />
        <Route path="/Books" element={<Books />} />
       </Routes>
       <Footer />
      </div>
    </Router>
    
  );
}

export default App;
