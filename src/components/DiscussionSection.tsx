import React from "react";
import "../css/HomePage.css";
import { useUserContext } from "../context/UserContext"; // 👈 thêm

interface Comment {
  user: string;
  content: string;
}

interface DiscussionProps {
  comments: Comment[];
  newComment: string;
  onNewCommentChange: (value: string) => void;
  onAddComment: () => void;
}

const DiscussionSection: React.FC<DiscussionProps> = ({
  comments,
  newComment,
  onNewCommentChange,
  onAddComment
}) => {
  const { currentUser } = useUserContext(); // 👈 lấy user đang đăng nhập

  return (
    <section className="discussion-section">
      <h3>🗣️ Thảo luận giữa người dùng</h3>

      {currentUser && (
        <p className="current-user-info">👤 Đang đăng nhập: <strong>{currentUser.username}</strong></p>
      )}

      <div className="discussion-box">
        {comments.map((comment, index) => (
          <p key={index}><strong>{comment.user}:</strong> {comment.content}</p>
        ))}
      </div>

      <div className="comment-input-section">
        <textarea
          placeholder="Nhập bình luận của bạn..."
          className="comment-textarea"
          value={newComment}
          onChange={(e) => onNewCommentChange(e.target.value)}
        />
        <button className="comment-submit-btn" onClick={onAddComment}>Gửi</button>
      </div>
    </section>
  );
};

export default DiscussionSection;
