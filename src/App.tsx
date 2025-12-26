import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./Home/Home";
import { Auguries, Combination, Description, History, } from "./Home/Components";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/description" element={<Description />} />
        <Route path="/auguries" element={<Auguries />} />
        <Route path="/Combination" element={<Combination />} />
        <Route path="/History" element={<History />} />
      </Routes>
    </Router>
  );
}

export default App;
