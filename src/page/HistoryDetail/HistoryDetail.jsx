import "./HistoryDetail.css";
import { useNavigate } from "react-router-dom";

export default function HistoryDetail() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <header>
        <span className="back" onClick={() => navigate(-1)}>‹</span>
        <h3>รายละเอียด</h3>
      </header>

      <div className="detail-box">
        <p>รายการจองทั้งหมด</p>
        <p>1. รายการจอง</p>
      </div>
    </div>
  );
}
