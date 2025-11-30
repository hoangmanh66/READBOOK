import React from "react";
import "../css/HomePage.css";

const AuthorSection: React.FC = () => (
  <section className="authors-section">
    <h3>👨‍🏫 Tác giả nổi tiếng</h3>
    <ul className="author-list">
      <li>📘 Paulo Coelho</li>
      <li>📕 Dale Carnegie</li>
      <li>📗 J.K. Rowling</li>
      <li>📙 George Orwell</li>
      <li>📘 Stephen Covey</li>
    </ul>
  </section>
);

export default AuthorSection;
