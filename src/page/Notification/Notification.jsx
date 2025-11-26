import "./Notification.css";
import { useNavigate } from "react-router-dom";

export default function Notification() {
  const navigate = useNavigate();

  const notifyData = {
    time: "03/11/2025, 20:00",
    status: "ยังสถานะ: รอชำระเงิน",
  };

  return (
    <div className="noti-page">
      <header className="header-row">
        <span className="back" onClick={() => navigate(-1)}>‹</span>
        <h3>การแจ้งเตือน</h3>
      </header>

      <div className="filter-row">
        <button className="filter-btn">ทั้งหมด ▼</button>
        <button className="filter-btn">วัน/เดือน/ปี ▼</button>
      </div>

      {/* คลิก item เพื่อไปหน้า HistoryDetail */}
      <div
        className="noti-item"
        onClick={() => navigate("/HistoryDetail", { state: notifyData })}
        style={{ cursor: "pointer" }}
      >
        <div>03/11/2025, 20:00</div>
        <div>ยังสถานะ: รอชำระเงิน</div>
      </div>
    </div>
  );
}
