import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <span className="menu-icon">三</span>
        <div className="user-info">ยินดีต้อนรับ, USER</div>
      </header>

      <Link to="/Map">
        <button className="btn-green">ค้นหาจุดชาร์จใกล้ฉัน</button>
      </Link>

      <div className="search-box">
        <input placeholder="กรอกข้อมูลพาหนะของคุณ" />
      </div>

      <Link to="/AddVehicle">
        <button className="btn-add">+ เพิ่มพาหนะแต่ละคัน</button>
      </Link>

      <Link to="/Map">
        <div className="box-center">แผนที่</div>
      </Link>

      <Link to="/Notification">
        <div className="qr-box">🔔</div>
      </Link>
    </div>
  );
}
