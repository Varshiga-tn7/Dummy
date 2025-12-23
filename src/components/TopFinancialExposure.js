import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import PanelHeader from './PanelHeader';
import styles from './TopFinancialExposure.module.css';
import { fetchTopFinancialExposures, fetchFactorDataset } from '../api/dataService';

const TopFinancialExposure = ({
  onAIExplain,
  onDrillDown,
  onDataRefresh,
  factorKeys = [
    'vendor_concentration',
    'transaction_frequency',
    'large_manual_adjustments',
    'long_tail_gl_spend',
    'unauthorized_postings',
    'rare_vendor_high_value',
  ],
}) => {
  const svgRef = useRef();
  const containerRef = useRef();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tooltipData, setTooltipData] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  // Memoize factorKeys to prevent unnecessary re-fetches
  const memoizedFactorKeys = useMemo(() => factorKeys, [factorKeys.join(',')]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memoizedFactorKeys]);

  const loadData = async () => {
    // Prevent multiple simultaneous requests
    if (isLoading) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchTopFinancialExposures(memoizedFactorKeys);
      setData(result);
      onDataRefresh?.(result);
    } catch (err) {
      console.error('Error loading top financial exposures:', err);
      setError('Failed to load exposure data. Using fallback data.');
      // Set fallback data on error
      setData([]);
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
    const margin = { top: 20, right: 40, bottom: 60, left: 200 };

    // Clear previous chart completely
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Reattach SVG with proper dimensions
    svg
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    // Create scales
    const xScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.exposureValue)])
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleBand()
      .domain(data.map(d => d.factor))
      .range([margin.top, height - margin.bottom])
      .padding(0.3);

    // Add grid lines
    svg.append('g')
      .attr('class', styles.gridLine)
      .call(d3.axisBottom(xScale)
        .tickSize(-(height - margin.top - margin.bottom))
        .tickFormat('')
      )
      .attr('transform', `translate(0,${height - margin.bottom})`);

    // Add bars with solid color
    svg.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', styles.bar)
      .attr('x', margin.left)
      .attr('y', d => yScale(d.factor))
      .attr('width', d => xScale(d.exposureValue) - margin.left)
      .attr('height', yScale.bandwidth())
      .attr('fill', '#E50000')
      .on('mouseenter', function(event, d) {
        d3.select(this).attr('opacity', 0.8);
        
        const rect = this.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        
        // Position tooltip near cursor
        let tooltipX = event.clientX - containerRect.left + 15;
        let tooltipY = event.clientY - containerRect.top + 10;

        // Keep tooltip within bounds
        tooltipX = Math.max(10, Math.min(tooltipX, containerRect.width - 250));
        tooltipY = Math.max(10, Math.min(tooltipY, containerRect.height - 150));

        setTooltipPosition({ x: tooltipX, y: tooltipY });
        setTooltipData({
          factor: d.factor,
          glAccount: `GL ${d.glAccount}`,
          exposureValue: d.exposureValue.toFixed(2),
          unit: d.unit,
          exposureMetric: d.exposureMetric,
          riskScore: d.riskScore,
        });
      })
      .on('mouseleave', function() {
        d3.select(this).attr('opacity', 1);
        setTooltipData(null);
      })
      .on('click', (event, d) => {
        onDrillDown?.({
          type: 'financialExposureFactor',
          factor: d.factor,
          glAccount: d.glAccount,
          exposureValue: d.exposureValue,
          exposureMetric: d.exposureMetric,
        });
      });

    // Add value labels on bars
    svg.selectAll('.barLabel')
      .data(data)
      .enter()
      .append('text')
      .attr('class', styles.barLabel)
      .attr('x', d => xScale(d.exposureValue) - 5)
      .attr('y', d => yScale(d.factor) + yScale.bandwidth() / 2)
      .attr('dy', '0.35em')
      .attr('text-anchor', 'end')
      .style('fill', '#E6F1FF')
      .style('font-size', '11px')
      .style('font-weight', '600')
      .text(d => {
        const unit = d.unit === 'Cr' ? ' Cr' : '';
        return `${d.exposureValue.toFixed(1)}${unit}`;
      });

    // Add X axis
    const xAxis = d3.axisBottom(xScale)
      .ticks(5)
      .tickFormat(d => {
        const unit = d > 0 ? ' Cr' : '';
        return `₹${(d / 10).toFixed(0)}${unit}`;
      });

    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(xAxis)
      .attr('class', styles.axis);

    // Add X axis label
    svg.append('text')
      .attr('class', styles.axisLabel)
      .attr('x', width / 2)
      .attr('y', height - 10)
      .attr('text-anchor', 'middle')
      .style('fill', '#E6F1FF')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text('Financial Exposure (₹ Cr)');

    // Add Y axis
    const yAxis = d3.axisLeft(yScale);
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(yAxis)
      .attr('class', styles.axis)
      .selectAll('text')
      .style('fill', '#E6F1FF')
      .style('font-size', '12px')
      .style('font-weight', '500');

    // Cleanup function
    return () => {
      svg.selectAll('*').remove();
    };
  }, [data]);

  return (
    <div className={styles.panel}>
      <PanelHeader
        title="Top Financial Exposure by Risk Factor"
        subtitle="GL-Level Exposure Derived from Factor Datasets"
        onAIExplain={onAIExplain}
        onRefresh={loadData}
        onDrillDown={() => onDrillDown?.({ type: 'exposureFactors', data })}
        isLoading={isLoading}
      />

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
                    <span className={styles.tooltipLabel}>Factor:</span>
                    <span className={styles.tooltipValue}>{tooltipData.factor}</span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>GL Account:</span>
                    <span className={styles.tooltipValue}>{tooltipData.glAccount}</span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>Exposure:</span>
                    <span className={styles.tooltipAmount}>
                      {tooltipData.exposureValue} {tooltipData.unit}
                    </span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>Metric:</span>
                    <span className={styles.tooltipValue}>{tooltipData.exposureMetric}</span>
                  </div>
                  <div className={styles.tooltipRow}>
                    <span className={styles.tooltipLabel}>Risk Score:</span>
                    <span className={styles.tooltipRiskScore}>{tooltipData.riskScore}</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {!isLoading && data.length === 0 && !error && (
          <div className={styles.errorMessage}>No exposure data available</div>
        )}
      </div>
    </div>
  );
};

export default TopFinancialExposure;
