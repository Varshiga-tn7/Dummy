import React, { useState } from "react";
import RiskReviewTable from "./RiskReviewTable";
import BarChart from "./BarChart";
import BubbleChart from "./BubbleChart";
import TopFinancialExposure from "./TopFinancialExposure";
import GLExposureDetail from "./GLExposureDetail";
import PlaceholderPanel from "./PlaceholderPanel";
import ChatbotModal from "./ChatbotModal";
import LogoutModal from "./LogoutModal";
import styles from "./Dashboard.module.css";

const Dashboard = ({ onLogout }) => {
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatbotContext, setChatbotContext] = useState("");
  const [chatbotTitle, setChatbotTitle] = useState("");
  const [detailView, setDetailView] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleAIExplain = (panelTitle, context = "") => {
    setChatbotTitle(panelTitle);
    setChatbotContext(context);
    setChatbotOpen(true);
  };

  const handleDrillDown = (data) => {
    console.log("Drill-down event:", data);

    // Handle different data structures from different components
    if (data.type === "financialExposureFactor") {
      // TopFinancialExposure component data - navigate to detail view
      setDetailView({
        factor: data.factor,
        glAccount: data.glAccount,
        exposureValue: data.exposureValue,
        exposureMetric: data.exposureMetric,
      });
    } else if (data.data) {
      // Other components with data.data structure
      alert(
        `Drill-down triggered for: ${JSON.stringify(
          data.type
        )}\nData: ${JSON.stringify(data.data).substring(0, 100)}...`
      );
    } else {
      // Fallback for other data structures
      alert(
        `Drill-down triggered: ${JSON.stringify(data).substring(0, 150)}...`
      );
    }
  };

  const handleDataRefresh = (data) => {
    console.log("Data refreshed:", data);
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    onLogout();
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <div className={styles.dashboard}>
      {/* Detail View - Full Screen */}
      {detailView && (
        <div className={styles.detailViewOverlay}>
          <GLExposureDetail
            factor={detailView.factor}
            glAccount={detailView.glAccount}
            exposureMetric={detailView.exposureMetric}
            onBack={() => setDetailView(null)}
          />
        </div>
      )}

      {/* Summary View */}
      {!detailView && (
        <>
          {/* Header */}
          <header className={styles.header}>
            <div className={styles.headerContent}>
              <h1 className={styles.title}>
                SAP Financial Intelligence Platform
              </h1>
              <p className={styles.subtitle}>Summary Dashboard</p>
            </div>
            <div className={styles.headerRight}>
              <div className={styles.timestamp}>
                <span className={styles.label}>Last Updated:</span>
                <span className={styles.time}>
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
              <button
                className={styles.logoutButton}
                onClick={handleLogoutClick}
                title="Logout"
              >
                Log Out
              </button>
            </div>
          </header>

          {/* Main Grid */}
          <div className={styles.gridContainer}>
            {/* Top Left - Risk Review Table */}
            <div className={styles.gridItem}>
              <RiskReviewTable
                onAIExplain={() =>
                  handleAIExplain(
                    "What to Review This Month",
                    "Analyze risks and exposures"
                  )
                }
                onDrillDown={handleDrillDown}
                onDataRefresh={handleDataRefresh}
              />
            </div>

            {/* Top Right - Bubble Chart */}
            <div className={styles.gridItem}>
              <BubbleChart
                onAIExplain={() =>
                  handleAIExplain(
                    "Plant Efficiency Summary",
                    "Explore plant performance metrics"
                  )
                }
                onDrillDown={handleDrillDown}
                onDataRefresh={handleDataRefresh}
              />
            </div>

            {/* Bottom Left - Top Financial Exposure */}
            <div className={styles.gridItem}>
              <TopFinancialExposure
                onAIExplain={() =>
                  handleAIExplain(
                    "Top Financial Exposure by Risk Factor",
                    "Analyze GL-level exposures derived from factor datasets"
                  )
                }
                onDrillDown={handleDrillDown}
                onDataRefresh={handleDataRefresh}
              />
            </div>

            {/* Bottom Right - Placeholder */}
            <div className={styles.gridItem}>
              <PlaceholderPanel
                onAIExplain={() =>
                  handleAIExplain("Control Concentration Risk", "Coming soon")
                }
                onDrillDown={handleDrillDown}
              />
            </div>
          </div>

          {/* Chatbot Modal */}
          <ChatbotModal
            isOpen={chatbotOpen}
            onClose={() => setChatbotOpen(false)}
            context={chatbotContext}
            title={chatbotTitle}
          />

          {/* Logout Confirmation Modal */}
          <LogoutModal
            isOpen={showLogoutConfirm}
            onConfirm={handleLogoutConfirm}
            onCancel={handleLogoutCancel}
          />
        </>
      )}
    </div>
  );
};

export default Dashboard;
