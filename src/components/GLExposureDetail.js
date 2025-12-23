import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import PanelHeader from './PanelHeader';
import styles from './GLExposureDetail.module.css';
import { fetchFactorDataset } from '../api/dataService';

const GLExposureDetail = ({
  factor,
  glAccount,
  exposureMetric,
  onBack,
}) => {
  const svgRef = useRef();
  const containerRef = useRef();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tooltipData, setTooltipData] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  // Map factor names to their keys
  const factorKeyMap = {
    'Vendor Concentration': 'vendor_concentration',
    'Transaction Frequency': 'transaction_frequency',
    'Manual Adjustments': 'large_manual_adjustments',
    'Long Tail GL Spend': 'long_tail_gl_spend',
    'Unauthorized Postings': 'unauthorized_postings',
    'Rare Vendor High Value': 'rare_vendor_high_value',
  };

  useEffect(() => {
    loadData();
  }, [factor]);

  const loadData = async () => {
    if (!factor) return;

    setIsLoading(true);
    setError(null);
    try {
      const factorKey = factorKeyMap[factor];
      if (!factorKey) {
        throw new Error(`Unknown factor: ${factor}`);
      }

      const result = await fetchFactorDataset(factorKey);
      
      // Sort by exposure metric descending
      const exposureKey = Object.keys(result[0] || {}).find(
        key => key.toLowerCase().includes('spend') || 
                key.toLowerCase().includes('frequency') || 
                key.toLowerCase().includes('count') ||
                key.toLowerCase().includes('value')
      ) || exposureMetric;

      const sortedData = result.sort((a, b) => {
        return (b[exposureKey] || 0) - (a[exposureKey] || 0);
      });

      setData(sortedData);
    } catch (err) {
      console.error('Error loading GL exposure data:', err);
      setError('Failed to load GL exposure data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (data.length === 0 || !svgRef.current || !containerRef.current) return;

    const containerWidth = containerRef.current.clientWidth;
    const containerHeight = containerRef.current.clientHeight;

    const width = containerWidth - 40;
    const height = containerHeight - 20;
    const margin = { top: 20, right: 40, bottom: 120, left: 70 };

    // Clear previous chart
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Reattach SVG
    svg
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    // Find the exposure metric column
    const exposureKey = Object.keys(data[0]).find(
      key => key.toLowerCase().includes('spend') || 
              key.toLowerCase().includes('frequency') || 
              key.toLowerCase().includes('count') ||
              key.toLowerCase().includes('value')
    ) || exposureMetric;

    // Create scales
    const xScale = d3.scaleBand()
      .domain(data.map((d, i) => d.GL_Account || `GL_${i}`))
      .range([margin.left, width - margin.right])
      .padding(0.4);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d[exposureKey] || 0)])
      .range([height - margin.bottom, margin.top]);

    // Add grid lines
    svg.append('g')
      .attr('class', styles.gridLine)
      .call(d3.axisLeft(yScale)
        .tickSize(-(width - margin.left - margin.right))
        .tickFormat('')
      )
      .attr('transform', `translate(${margin.left},0)`);

    // Add bars
    svg.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', styles.bar)
      .attr('x', d => xScale(d.GL_Account || 'GL'))
      .attr('y', d => yScale(d[exposureKey] || 0))
      .attr('width', xScale.bandwidth())
      .attr('height', d => height - margin.bottom - yScale(d[exposureKey] || 0))
      .attr('fill', d => d.GL_Account === glAccount ? '#E50000' : '#8B0000')
      .on('mouseenter', function(event, d) {
        d3.select(this).attr('opacity', 0.8);

        const rect = this.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        let tooltipX = event.clientX - containerRect.left + 15;
        let tooltipY = event.clientY - containerRect.top + 10;

        tooltipX = Math.max(10, Math.min(tooltipX, containerRect.width - 250));
        tooltipY = Math.max(10, Math.min(tooltipY, containerRect.height - 200));

        setTooltipPosition({ x: tooltipX, y: tooltipY });
        setTooltipData({
          glAccount: `GL ${d.GL_Account}`,
          exposureValue: (d[exposureKey] || 0).toFixed(2),
          exposureMetric: exposureKey,
          highlighted: d.GL_Account === glAccount,
        });
      })
      .on('mouseleave', function() {
        d3.select(this).attr('opacity', 1);
        setTooltipData(null);
      });

    // Add value labels on bars
    svg.selectAll('.barLabel')
      .data(data)
      .enter()
      .append('text')
      .attr('class', styles.barLabel)
      .attr('x', d => xScale(d.GL_Account || 'GL') + xScale.bandwidth() / 2)
      .attr('y', d => yScale(d[exposureKey] || 0) - 5)
      .attr('text-anchor', 'middle')
      .style('fill', '#E6F1FF')
      .style('font-size', '10px')
      .style('font-weight', '600')
      .text(d => {
        const val = (d[exposureKey] || 0).toFixed(1);
        return val;
      });

    // Add X axis
    const xAxis = d3.axisBottom(xScale);
    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(xAxis)
      .attr('class', styles.axis)
      .selectAll('text')
      .style('text-anchor', 'end')
      .attr('dx', '-0.5em')
      .attr('dy', '1em')
      .attr('transform', 'rotate(-45)')
      .style('fill', '#E50000')
      .style('font-size', '11px');

    // Add Y axis
    const yAxis = d3.axisLeft(yScale)
      .ticks(8)
      .tickFormat(d => d.toFixed(0));

    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(yAxis)
      .attr('class', styles.axis)
      .selectAll('text')
      .style('fill', '#E50000')
      .style('font-size', '11px');

    // Add Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left)
      .attr('x', 0 - (height / 2))
      .attr('dy', '1em')
      .style('text-anchor', 'middle')
      .style('fill', '#E6F1FF')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text(exposureKey);

    // Add X axis label
    svg.append('text')
      .attr('x', width / 2)
      .attr('y', height - 5)
      .attr('text-anchor', 'middle')
      .style('fill', '#E6F1FF')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text('GL Accounts');

    // Cleanup
    return () => {
      svg.selectAll('*').remove();
    };
  }, [data, glAccount, exposureMetric]);

  return (
    <div className={styles.detailPanel}>
      <PanelHeader
        title={`${factor} - All GL Accounts`}
        onAIExplain={() => {}}
        onRefresh={loadData}
        onDrillDown={() => {}}
        isLoading={isLoading}
      />

      <button className={styles.backButton} onClick={onBack}>
        ← Back to Summary
      </button>

      <div className={styles.chartContainer} ref={containerRef}>
        {isLoading && (
          <div className={styles.loadingOverlay}>
            <div className={styles.spinner}></div>
          </div>
        )}

        {error && <div className={styles.errorMessage}>{error}</div>}

        {!isLoading && data.length > 0 && (
          <>
            <svg ref={svgRef}></svg>

            {tooltipData && (
              <div
                className={styles.tooltip}
                style={{
                  position: 'absolute',
                  left: `${tooltipPosition.x}px`,
                  top: `${tooltipPosition.y}px`,
                }}
              >
                <div className={styles.tooltipContent}>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>GL Account:</span>
                    <span className={tooltipData.highlighted ? styles.tooltipValueHighlight : styles.tooltipValue}>
                      {tooltipData.glAccount}
                    </span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>Exposure:</span>
                    <span className={styles.tooltipAmount}>
                      {tooltipData.exposureValue}
                    </span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>Metric:</span>
                    <span className={styles.tooltipValue}>{tooltipData.exposureMetric}</span>
                  </div>
                  {tooltipData.highlighted && (
                    <div className={styles.tooltipRow}>
                      <span className={styles.tooltipHighlight}>⭐ Top Exposure</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {!isLoading && data.length === 0 && !error && (
          <div className={styles.errorMessage}>No data available</div>
        )}
      </div>
    </div>
  );
};

export default GLExposureDetail;
