import React, { useState } from "react";
import styles from "./JustificationSelect.module.css";
import SelectTrigger from "../common/SelectTrigger.jsx";

const JustificationSelect = ({ onSelectionChange, options = ["Test", "Option 1", "Option 2", "Option 3"] }) => {
  const [selectedValue, setSelectedValue] = useState("Test");
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value) => {
    setSelectedValue(value);
    setIsOpen(false);
    if (onSelectionChange) {
      onSelectionChange(value);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.frame}>
        <SelectTrigger
          text={selectedValue}
          onToggle={() => setIsOpen(!isOpen)}
          isOpen={isOpen}
        />
      </div>
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "white",
            border: "1px solid #cccccc",
            borderTop: "none",
            borderRadius: "0 0 5px 5px",
            zIndex: 1000,
            maxHeight: "200px",
            overflowY: "auto",
          }}
        >
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleSelect(option)}
              style={{
                padding: "12px",
                cursor: "pointer",
                borderBottom: index < options.length - 1 ? "1px solid #eeeeee" : "none",
                fontSize: "12px",
                color: "#333333",
                fontFamily: "Samsung InterFace, sans-serif",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#f5f5f5")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "white")}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JustificationSelect;


