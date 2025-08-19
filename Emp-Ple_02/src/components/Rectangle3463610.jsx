import React, { useState } from "react";
import styles from "./Rectangle3463610.module.css";
import Button from "./Button.jsx";
import SpotAwardForm from "./spot-award/SpotAwardForm.jsx";
import ViewPoliciesIcon from "../assets/svg/viewpolice.svg";

const Rectangle3463610 = ({ onSubmit }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [justification, setJustification] = useState("");
  const [awardReceived, setAwardReceived] = useState("yes");
  const [comment, setComment] = useState("");

  const handleAwardSelection = (selection) => {
    setAwardReceived(selection);
  };

  const handleEmployeeNameChange = (value) => {
    setEmployeeName(value);
  };

  const handleJustificationChange = (value) => {
    setJustification(value);
  };

  const handleCommentChange = (value) => {
    setComment(value);
  };

  return (
    <div className={styles.rectangle}>
      <div className={styles.inner}>
        <div className={styles.subHeader}>Employee Details</div>

        <SpotAwardForm onSubmit={onSubmit} />

        {/* Action area: View Policies */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
          <img src={ViewPoliciesIcon} alt="View Policies" width="20" height="20" />
          <span style={{ color: "#606060", fontSize: 14 }}>View Policies</span>
        </div>
      </div>
    </div>
  );
};

export default Rectangle3463610; 