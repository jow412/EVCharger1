import "./History.css";
import { Link } from "react-router-dom";

export default function History() {
  return (
    <div className="history-page">
      <header className="header-row">
        <span className="menu">三</span>
        <h3>ประวัติการใช้งาน</h3>
        <span className="bell">🔔</span>
      </header>

      <div className="filter-row">
        <button className="filter-btn">ทั้งหมด ▼</button>
        <button className="filter-btn">วัน/เดือน/ปี ▼</button>
      </div>

      {/* ครอบ history-item ด้วย Link */}
      <Link to="/HistoryDetail" className="history-item-link">
        <div className="history-item">
          <div>03/11/2025, 20:00</div>
          <div>ATM บางอ้อ</div>
          <div className="status">จองแล้ว</div>
        </div>
      </Link>
    </div>
  );
}

