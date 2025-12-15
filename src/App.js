import Navbar from './components/Navbar';


import { Routes, Route } from "react-router-dom";
import Home from './pages/home/Home';
import Ministries from './pages/ministries/Ministries';
import About from './pages/about/About';
import Connect from './pages/connect/Connect';
import Give from './pages/give/Give';
import Event from './pages/event/Event';
import NewHere from './pages/newHere/NewHew';

import './App.css';

function App() {
  return (
    <>
  <Navbar/>
<Routes>
 <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/connect" element={<Connect />} />
           <Route path="/ministries" element={<Ministries />} />
        <Route path="/give" element={<Give />} />
           <Route path="/event" element={<Event />} />
            <Route path="/newHere" element={<NewHere />} />


</Routes>
</>
  );
}

export default App;
