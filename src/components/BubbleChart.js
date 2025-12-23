import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import PanelHeader from "./PanelHeader";
import styles from "./BubbleChart.module.css";
import { fetchPlantEfficiencyData } from "../api/dataService";

const BubbleChart = ({ onAIExplain, onDrillDown, onDataRefresh }) => {
  const svgRef = useRef();
  const tooltipRef = useRef();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const result = await fetchPlantEfficiencyData();
      setData(result);
      onDataRefresh?.(result);
    } catch (error) {
      console.error("Error loading plant efficiency data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (data.length === 0 || !svgRef.current) return;

    const isMobile = window.innerWidth <= 480;
    const isTablet = window.innerWidth <= 768;

    const width = svgRef.current.parentElement.clientWidth - 40;
    const height = isMobile ? 220 : isTablet ? 250 : 280;
    const margin = isMobile
      ? { top: 15, right: 15, bottom: 80, left: 50 }
      : isTablet
      ? { top: 15, right: 20, bottom: 100, left: 60 }
      : { top: 20, right: 30, bottom: 120, left: 70 };

    // Clear previous chart
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    // X scale: plant names (band scale)
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.plant))
      .range([margin.left, width - margin.right])
      .padding(0.4);

    // Y scale: expense
    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.expense)])
      .range([height - margin.bottom, margin.top]);

    // Radius scale: expense/revenue ratio
    const radiusScale = d3
      .scaleSqrt()
      .domain([0, d3.max(data, (d) => d.expenseRevenueRatio)])
      .range([8, 25]);

    // Add crosshair lines group
    const crosshairs = svg.append("g").attr("class", "crosshairs");

    // Add vertical line for crosshair
    const verticalLine = crosshairs
      .append("line")
      .attr("class", "crosshair-vertical")
      .attr("y1", margin.top)
      .attr("y2", height - margin.bottom)
      .attr("stroke", "#00d4ff")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0)
      .attr("pointer-events", "none");

    // Add horizontal line for crosshair
    const horizontalLine = crosshairs
      .append("line")
      .attr("class", "crosshair-horizontal")
      .attr("x1", margin.left)
      .attr("x2", width - margin.right)
      .attr("stroke", "#00d4ff")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0)
      .attr("pointer-events", "none");

    // Helper function to show tooltip
    const showTooltip = (element, d) => {
      d3.select(element).attr("opacity", 1).attr("stroke-width", 2);

      // Get bubble position
      const bubbleX = xScale(d.plant) + xScale.bandwidth() / 2;
      const bubbleY = yScale(d.expense);

      // Update crosshairs
      verticalLine.attr("x1", bubbleX).attr("x2", bubbleX).attr("opacity", 0.6);

      horizontalLine
        .attr("y1", bubbleY)
        .attr("y2", bubbleY)
        .attr("opacity", 0.6);

      const rect = element.getBoundingClientRect();
      let tooltipX = rect.right + 10;
      let tooltipY = rect.top;

      // Ensure tooltip stays in viewport for desktop
      const tooltipWidth = 220;
      const tooltipHeight = 140;
      const margin = 10;

      if (tooltipX + tooltipWidth > window.innerWidth - margin) {
        tooltipX = rect.left - tooltipWidth - 10;
      }

      if (tooltipY + tooltipHeight > window.innerHeight - margin) {
        tooltipY = rect.top - tooltipHeight - 10;
      }

      if (tooltipY < margin) {
        tooltipY = margin;
      }

      // Create tooltip content
      const tooltipContent = `
        <div style="font-size: 12px; font-weight: 700; color: #00d4ff; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px solid rgba(0, 212, 255, 0.3);">${
          d.plant
        }</div>
        <div style="margin-bottom: 6px; display: flex; justify-content: space-between; gap: 10px;">
          <span style="color: #9d4edd; font-weight: 600; text-transform: uppercase; font-size: 11px;">Category:</span>
          <span style="color: #e6f1ff; font-size: 11px;">${d.category}</span>
        </div>
        <div style="margin-bottom: 6px; display: flex; justify-content: space-between; gap: 10px;">
          <span style="color: #9d4edd; font-weight: 600; text-transform: uppercase; font-size: 11px;">Expense:</span>
          <span style="color: #39ff14; font-weight: 700; font-family: 'Courier New', monospace; font-size: 11px;">₹${(
            d.expense / 10000000
          ).toFixed(2)} Cr</span>
        </div>
        <div style="margin-bottom: 6px; display: flex; justify-content: space-between; gap: 10px;">
          <span style="color: #9d4edd; font-weight: 600; text-transform: uppercase; font-size: 11px;">Revenue:</span>
          <span style="color: #39ff14; font-weight: 700; font-family: 'Courier New', monospace; font-size: 11px;">₹${(
            d.revenue / 10000000
          ).toFixed(2)} Cr</span>
        </div>
        <div style="display: flex; justify-content: space-between; gap: 10px;">
          <span style="color: #9d4edd; font-weight: 600; text-transform: uppercase; font-size: 11px;">Exp/Rev:</span>
          <span style="color: #ff6b9d; font-weight: 700; font-size: 11px;">${(
            d.expenseRevenueRatio * 100
          ).toFixed(2)}%</span>
        </div>
      `;

      // Update or create tooltip
      if (tooltipRef.current) {
        tooltipRef.current.innerHTML = tooltipContent;
        tooltipRef.current.style.display = "block";
        tooltipRef.current.style.left = tooltipX + "px";
        tooltipRef.current.style.top = tooltipY + "px";
      }
    };

    // Helper function to hide tooltip
    const hideTooltip = () => {
      svg.selectAll("circle").attr("opacity", 0.7).attr("stroke-width", 1);

      // Hide crosshairs
      verticalLine.attr("opacity", 0);
      horizontalLine.attr("opacity", 0);

      if (tooltipRef.current) {
        tooltipRef.current.style.display = "none";
      }
    };

    // Add bubbles
    svg
      .selectAll(".bubble")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", styles.bubble)
      .attr("cx", (d) => xScale(d.plant) + xScale.bandwidth() / 2)
      .attr("cy", (d) => yScale(d.expense))
      .attr("r", (d) => radiusScale(d.expenseRevenueRatio))
      .attr("fill", "#E50000")
      .attr("opacity", 0.7)
      .on("mouseenter", function (event, d) {
        showTooltip(this, d);
      })
      .on("touchstart", function (event, d) {
        event.preventDefault();
        showTooltip(this, d);
      })
      .on("mouseleave", function () {
        hideTooltip();
      })
      .on("touchend", function () {
        hideTooltip();
      })
      .on("click", (event, d) => {
        onDrillDown?.({ type: "plant", data: d });
      });

    // Add X axis
    const xAxis = d3.axisBottom(xScale);
    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(xAxis)
      .attr("class", styles.axis)
      .selectAll("text")
      .attr("transform", "rotate(45)")
      .style("text-anchor", "start")
      .style("font-size", "11px")
      .style("fill", "#E6F1FF");

    // Add Y axis with limited ticks to prevent repetition
    const yAxis = d3
      .axisLeft(yScale)
      .ticks(4)
      .tickFormat((d) => `₹${(d / 10000000).toFixed(0)}Cr`);
    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(yAxis)
      .attr("class", styles.axis)
      .selectAll("text")
      .style("fill", "#E6F1FF");

    // Add Y axis label
    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - height / 2)
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("fill", "#E6F1FF")
      .style("font-size", "12px")
      .style("font-weight", "600")
      .text("Expense (₹ Cr)");

    // Add X axis label
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", height - 10)
      .style("text-anchor", "middle")
      .style("fill", "#E6F1FF")
      .style("font-size", "12px")
      .style("font-weight", "600")
      .text("Plant Name");
  }, [data, onDrillDown]);

  return (
    <>
      <div className={styles.panel}>
        <PanelHeader
          title="Plant Efficiency Summary"
          onAIExplain={onAIExplain}
          onRefresh={loadData}
          onDrillDown={() => onDrillDown?.({ type: "efficiency", data: data })}
          isLoading={isLoading}
        />

        <div className={styles.chartContainer}>
          <svg ref={svgRef}></svg>
        </div>

        <div className={styles.legend}>
          <div className={styles.legendItem}>
            <span
              className={styles.legendColor}
              style={{ backgroundColor: "#9d4edd" }}
            ></span>
            <span>Manufacturing</span>
          </div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendColor}
              style={{ backgroundColor: "#00d4ff" }}
            ></span>
            <span>Logistics</span>
          </div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendColor}
              style={{ backgroundColor: "#39ff14" }}
            ></span>
            <span>Distribution</span>
          </div>
          <div className={styles.legendItem}>
            <span
              className={styles.legendColor}
              style={{ backgroundColor: "#ff6b9d" }}
            ></span>
            <span>Textiles</span>
          </div>
        </div>
      </div>

      <div
        ref={tooltipRef}
        style={{
          position: "fixed",
          display: "none",
          backgroundColor: "rgba(7, 27, 38, 0.98)",
          border: "2px solid rgba(0, 212, 255, 0.6)",
          borderRadius: "10px",
          padding: "12px 14px",
          minWidth: "220px",
          boxShadow: "0 10px 40px rgba(0, 212, 255, 0.4)",
          zIndex: 10000,
          backdropFilter: "blur(12px)",
          pointerEvents: "auto",
          fontSize: "12px",
          color: "#e6f1ff",
        }}
      />
    </>
  );
};

export default BubbleChart;
