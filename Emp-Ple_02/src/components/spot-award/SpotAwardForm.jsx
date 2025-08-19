import React, { useState } from "react";
import styles from "./SpotAwardForm.module.css";
import EmployeeAndJustification from "./EmployeeAndJustification.jsx";
import AwardReceivedQuestion from "./AwardReceivedQuestion.jsx";
import CommentField from "./CommentField.jsx";

const SpotAwardForm = ({ onSubmit }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [justification, setJustification] = useState("");
  const [awardReceived, setAwardReceived] = useState("yes");
  const [comment, setComment] = useState("");

  return (
    <div className={styles.rectangle}>
      <div className={styles.inner}>
        <EmployeeAndJustification
          onEmployeeNameChange={setEmployeeName}
          onJustificationChange={setJustification}
        />
        <div style={{ marginBottom: 16 }}>
          <AwardReceivedQuestion onSelectionChange={setAwardReceived} />
        </div>
        <CommentField onCommentChange={setComment} />
      </div>
    </div>
  );
};

export default SpotAwardForm;


