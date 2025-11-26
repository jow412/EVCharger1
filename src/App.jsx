import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import { Routes, Route } from "react-router-dom";

import { Routes, Route } from "react-router-dom";
import Home from "./page/Home/Home";
import MapPage from "./page/Map/Map";
import History from "./page/History/History";
import HistoryDetail from "./page/HistoryDetail/HistoryDetail";
import Notification from "./page/Notification/Notification";

function App() {

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Map" element={<MapPage />} />
        <Route path="/History" element={<History />} />
        <Route path="/HistoryDetail" element={<HistoryDetail />} />
        <Route path="/Notification" element={<Notification />} />
      </Routes>
    </div>
  );
}

export default App;
