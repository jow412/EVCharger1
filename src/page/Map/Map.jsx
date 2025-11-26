import "./Map.css";
import { useNavigate } from "react-router-dom";

export default function Map() {
  const navigate = useNavigate();

  const stationData = {
    name: "สถานีชาร์จรถ",
    time: "03/11/2025, 20:00",
  };

  return (
    <div className="map-page">
      <header>
        <div className="search-bar">
          <span>🔍</span>
          <input placeholder="ค้นหา..." />
        </div>
      </header>

      <h1 className="map-title">แผนที่</h1>

      <div className="station-box">
        <div>สถานีชาร์จรถ</div>

        <button
          onClick={() =>
            navigate("/HistoryDetail", { state: stationData })
          }
        >
          จอง
        </button>
      </div>
    </div>
  );
}
