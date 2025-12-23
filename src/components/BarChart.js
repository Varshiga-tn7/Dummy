import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import PanelHeader from './PanelHeader';
import Tooltip from './Tooltip';
import styles from './BarChart.module.css';
import { fetchFinancialExposureData } from '../api/dataService';

const BarChart = ({
  onAIExplain,
  onDrillDown,
  onDataRefresh,
}) => {
  const svgRef = useRef();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [tooltipData, setTooltipData] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const result = await fetchFinancialExposureData();
      setData(result);
      onDataRefresh?.(result);
    } catch (error) {
      console.error('Error loading financial exposure data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (data.length === 0 || !svgRef.current) return;

    const width = svgRef.current.parentElement.clientWidth - 40;
    const height = 280;
    const margin = { top: 20, right: 30, bottom: 60, left: 70 };

    // Clear previous chart
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    const xScale = d3.scaleBand()
      .domain(data.map(d => d.category))
      .range([margin.left, width - margin.right])
      .padding(0.4);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.amount)])
      .range([height - margin.bottom, margin.top]);

    // Add gradient
    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', 'barGradient')
      .attr('x1', '0%')
      .attr('x2', '0%')
      .attr('y1', '0%')
      .attr('y2', '100%');

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#9d4edd')
      .attr('stop-opacity', 1);

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#00d4ff')
      .attr('stop-opacity', 0.7);

    // Add bars
    svg.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', styles.bar)
      .attr('x', d => xScale(d.category))
      .attr('y', d => yScale(d.amount))
      .attr('width', xScale.bandwidth())
      .attr('height', d => height - margin.bottom - yScale(d.amount))
      .attr('fill', 'url(#barGradient)')
      .on('mouseenter', function(event, d) {
        d3.select(this).attr('opacity', 0.8);
        const rect = this.getBoundingClientRect();
        setTooltipPosition({ x: rect.right + 10, y: rect.top });
        setTooltipData({
          category: d.category,
          amount: `₹${(d.amount / 10000000).toFixed(2)} Cr`,
          percentage: `${((d.amount / d3.sum(data, x => x.amount)) * 100).toFixed(1)}%`,
          value: d.amount,
          category_label: d.category,
        });
      })
      .on('mouseleave', function() {
        d3.select(this).attr('opacity', 1);
        setTooltipData(null);
      })
      .on('click', (event, d) => {
        onDrillDown?.({ type: 'exposure', data: d });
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
      .attr('transform', 'rotate(-45)');

    // Add Y axis
    const yAxis = d3.axisLeft(yScale)
      .tickFormat(d => `₹${(d / 10000000).toFixed(0)}Cr`);
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(yAxis)
      .attr('class', styles.axis);

    // Add Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left)
      .attr('x', 0 - (height / 2))
      .attr('dy', '1em')
      .style('text-anchor', 'middle')
      .style('fill', '#00d4ff')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text('Financial Exposure (₹ Cr)');

  }, [data]);

  const handleBarClick = (d) => {
    onDrillDown?.({ type: 'exposure', data: d });
  };

  return (
    <div className={styles.panel}>
      <PanelHeader
        title="Top Financial Exposure (₹ Cr)"
        onAIExplain={onAIExplain}
        onRefresh={loadData}
        onDrillDown={() => onDrillDown?.({ type: 'exposure', data: data })}
        isLoading={isLoading}
      />

      <div className={styles.chartContainer}>
        <svg ref={svgRef}></svg>
      </div>

      {tooltipData && <Tooltip data={tooltipData} position={tooltipPosition} />}
    </div>
  );
};

export default BarChart;
