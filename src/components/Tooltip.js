import React from "react";
import styles from "./Tooltip.module.css";

const Tooltip = ({ data, position }) => {
  // Calculate adjusted position to keep tooltip in viewport
  const getAdjustedPosition = () => {
    // Dynamic sizing based on viewport width
    const isMobile = window.innerWidth <= 480;
    const isTablet = window.innerWidth <= 768;

    const tooltipWidth = isMobile ? 200 : isTablet ? 220 : 240;
    const tooltipHeight = isMobile ? 160 : isTablet ? 180 : 200;
    const margin = 10;

    let x = position.x;
    let y = position.y;

    // Check right boundary - if tooltip goes off screen, position to the left
    if (x + tooltipWidth > window.innerWidth - margin) {
      x = position.x - tooltipWidth - 10;
    }

    // Check left boundary
    if (x < margin) {
      x = margin;
    }

    // Check bottom boundary - if tooltip goes off screen, position above
    if (y + tooltipHeight > window.innerHeight - margin) {
      y = position.y - tooltipHeight + margin;
    }

    // Check top boundary
    if (y < margin) {
      y = margin;
    }

    return { x, y };
  };

  const adjustedPos = getAdjustedPosition();

  return (
    <div
      className={styles.tooltip}
      style={{
        position: "fixed",
        left: `${adjustedPos.x}px`,
        top: `${adjustedPos.y}px`,
      }}
    >
      <div className={styles.content}>
        {data.riskItem && (
          <div className={styles.row}>
            <span className={styles.label}>Risk Item:</span>
            <span className={styles.value}>{data.riskItem}</span>
          </div>
        )}
        {data.plant && (
          <div className={styles.row}>
            <span className={styles.label}>Plant:</span>
            <span className={styles.value}>{data.plant}</span>
          </div>
        )}
        {data.category && (
          <div className={styles.row}>
            <span className={styles.label}>Category:</span>
            <span className={styles.value}>{data.category}</span>
          </div>
        )}
        {data.amount && (
          <div className={styles.row}>
            <span className={styles.label}>Amount:</span>
            <span className={styles.amount}>{data.amount}</span>
          </div>
        )}
        {data.percentage && (
          <div className={styles.row}>
            <span className={styles.label}>Contribution:</span>
            <span className={styles.percentage}>{data.percentage}</span>
          </div>
        )}
        {data.efficiency && (
          <div className={styles.row}>
            <span className={styles.label}>Efficiency:</span>
            <span className={styles.value}>{data.efficiency}</span>
          </div>
        )}
        {data.riskScore && (
          <div className={styles.row}>
            <span className={styles.label}>Risk Score:</span>
            <span className={styles.riskScore}>{data.riskScore}</span>
          </div>
        )}
        {data.risk_score && (
          <div className={styles.row}>
            <span className={styles.label}>Risk Score:</span>
            <span className={styles.riskScore}>{data.risk_score}</span>
          </div>
        )}
        {data.confidence && (
          <div className={styles.row}>
            <span className={styles.label}>Confidence:</span>
            <span className={styles.value}>{data.confidence}</span>
          </div>
        )}
        {data.value && !data.amount && (
          <div className={styles.row}>
            <span className={styles.label}>Value:</span>
            <span className={styles.value}>
              ₹{(data.value / 10000000).toFixed(2)} Cr
            </span>
          </div>
        )}
        {data.expense && (
          <div className={styles.row}>
            <span className={styles.label}>Expenditure:</span>
            <span className={styles.amount}>{data.expense}</span>
          </div>
        )}
        {data.revenue && (
          <div className={styles.row}>
            <span className={styles.label}>Revenue:</span>
            <span className={styles.amount}>{data.revenue}</span>
          </div>
        )}
        {data.ratio && (
          <div className={styles.row}>
            <span className={styles.label}>Expense/Revenue Ratio:</span>
            <span className={styles.value}>{data.ratio}</span>
          </div>
        )}
      </div>
      <div className={styles.arrow}></div>
    </div>
  );
};

export default Tooltip;
