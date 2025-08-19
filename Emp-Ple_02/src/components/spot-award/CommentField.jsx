import React, { useState } from "react";
import styles from "./CommentField.module.css";

const CommentField = ({ onCommentChange, maxChars = 500 }) => {
  const [comment, setComment] = useState("Need Proxy Approval for Design Reference");

  const handleCommentChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      setComment(value);
      if (onCommentChange) {
        onCommentChange(value);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.label}>Comment (Max {maxChars} Chars)</div>
      <div className={styles.inputContainer}>
        <div className={styles.inputFrame}>
          <textarea
            className={styles.textarea}
            placeholder="Need Proxy Approval for Design Reference"
            value={comment}
            onChange={handleCommentChange}
            maxLength={maxChars}
            aria-label="Comment"
          />
        </div>
      </div>
    </div>
  );
};

export default CommentField;


