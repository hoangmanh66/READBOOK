import React from "react";
import "../css/HomePage.css";

const RightSidebar: React.FC = () => (
  <div className="right-sidebar">
    <h3>Gợi ý hôm nay</h3>
    <ul>
      <li><a href="/book/1">📘 Thiền và Não Bộ</a></li>
      <li><a href="/book/2">📗 Elon Musk</a></li>
      <li><a href="/book/3">📕 Lược Sử Thời Gian</a></li>
      <li><a href="/book/4">📙 Kỷ Luật Bản Thân</a></li>
    </ul>

    <h3>Thư viện yêu thích</h3>
    <ul>
      <li><a href="/category/science">📚 Khoa học</a></li>
      <li><a href="/category/fiction">📚 Tiểu thuyết</a></li>
      <li><a href="/category/literature">📚 Văn học</a></li>
      <li><a href="/category/self-help">📚 Tự học</a></li>
    </ul>

    <h3>Thông báo</h3>
    <p>Đừng bỏ lỡ sự kiện sách mới sắp diễn ra tại thư viện của chúng tôi!</p>
  </div>
);

export default RightSidebar;
