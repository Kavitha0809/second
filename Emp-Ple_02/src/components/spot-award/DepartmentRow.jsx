import React from "react";
import styles from "./DepartmentRow.module.css";

const DepartmentRow = ({
  departmentName,
  headCount,
  awardAllowed,
  awardInPipeline,
  awardIssued,
  awardBalance,
  selected,
  onSelect,
}) => {
  return (
    <tr className={`${styles.row} ${selected ? styles.rowSelected : ""}`}>
      <td className={styles.radioCell}>
        <input
          type="radio"
          name="dept-selection"
          checked={selected}
          onChange={onSelect}
          aria-label={`Select ${departmentName}`}
          style={{ width: 18, height: 18 }}
        />
      </td>
      <td className={`${styles.cell} ${styles.departmentName}`}>{departmentName}</td>
      <td className={`${styles.cell} ${styles.center}`}>{headCount}</td>
      <td className={`${styles.cell} ${styles.center}`}>{awardAllowed}</td>
      <td className={`${styles.cell} ${styles.center}`}>{awardInPipeline}</td>
      <td className={`${styles.cell} ${styles.center} ${styles.issued}`}>{awardIssued}</td>
      <td className={`${styles.cell} ${styles.center}`}>{awardBalance}</td>
    </tr>
  );
};

export default DepartmentRow;


