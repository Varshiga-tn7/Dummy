import React, { useState, useEffect, useRef } from "react";
import PanelHeader from "./PanelHeader";
import Tooltip from "./Tooltip";
import styles from "./RiskReviewTable.module.css";
import { fetchRiskReviewData } from "../api/dataService";

const RiskReviewTable = ({ onAIExplain, onDrillDown, onDataRefresh }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredRowId, setHoveredRowId] = useState(null);
  const [tooltipData, setTooltipData] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const rowRefs = useRef({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const result = await fetchRiskReviewData();
      setData(result);
      onDataRefresh?.(result);
    } catch (error) {
      console.error("Error loading risk review data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRowHover = (row, event) => {
    setHoveredRowId(row.id);

    // Get position of the hovered row
    const rowElement = rowRefs.current[row.id];
    if (rowElement) {
      const rect = rowElement.getBoundingClientRect();
      // Position tooltip at the right of the row, aligned with its top
      // getBoundingClientRect returns viewport-relative coordinates, which is what we need for position: fixed
      setTooltipPosition({
        x: rect.right + 10,
        y: rect.top,
      });
    }

    setTooltipData({
      riskItem: row.riskItem,
      amount: `₹${(row.exposure / 10000000).toFixed(2)} Cr`,
      percentage: `${(row.riskScore * 1.2).toFixed(1)}%`,
      riskScore: row.riskScore,
      confidence: `${row.confidence}%`,
      category: "Financial Risk",
    });
  };

  const handleRowLeave = () => {
    setHoveredRowId(null);
    setTooltipData(null);
  };

  const handleRowClick = (row) => {
    onDrillDown?.({ type: "riskItem", data: row });
  };

  const formatCurrency = (amount) => {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  };

  const getRiskColor = (score) => {
    if (score >= 80) return "#ff6b35";
    if (score >= 60) return "#ffd60a";
    return "#39ff14";
  };

  return (
    <div className={styles.panel}>
      <PanelHeader
        title="What to Review This Month"
        onAIExplain={onAIExplain}
        onRefresh={loadData}
        onDrillDown={() => onDrillDown?.({ type: "riskReview", data: data })}
        isLoading={isLoading}
      />

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Risk Item</th>
              <th align="right">₹ Exposure</th>
              <th align="center">Risk Score</th>
              <th align="center">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.id}
                ref={(el) => (rowRefs.current[row.id] = el)}
                className={`${styles.row} ${
                  hoveredRowId === row.id ? styles.hovered : ""
                }`}
                onMouseEnter={(e) => handleRowHover(row, e)}
                onMouseLeave={handleRowLeave}
                onClick={() => handleRowClick(row)}
              >
                <td className={styles.riskItem}>{row.riskItem}</td>
                <td align="right" className={styles.amount}>
                  {formatCurrency(row.exposure)}
                </td>
                <td align="center">
                  <span
                    className={styles.riskScore}
                    style={{ color: getRiskColor(row.riskScore) }}
                  >
                    {row.riskScore}
                  </span>
                </td>
                <td align="center">
                  <span className={styles.confidence}>{row.confidence}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tooltipData && <Tooltip data={tooltipData} position={tooltipPosition} />}
    </div>
  );
};

export default RiskReviewTable;
