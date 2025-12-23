# Quick Start Guide - SAP Financial Intelligence Dashboard

## 🚀 Getting Started in 3 Minutes

### Step 1: Install Dependencies
```bash
cd sap-financial-dashboard
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The dashboard will automatically open in your browser at `http://localhost:3000`

### Step 3: Explore the Dashboard

#### Panel 1: What to Review This Month (Top-Left)
- Interactive table showing financial risks
- **Hover**: See detailed risk metrics in tooltip
- **Click**: Drill-down to risk details
- **🤖 Icon**: Open AI chatbot for risk analysis
- **🔄 Icon**: Refresh data
- **➜ Icon**: Navigate to detail view

#### Panel 2: Plant Efficiency Summary (Top-Right)
- Bubble chart analysis of plant performance
- **Bubble Size**: Represents risk score
- **X-axis**: Spend in ₹ Crores
- **Y-axis**: Efficiency percentage
- **Color**: Category (Manufacturing, Logistics, Distribution)
- **Hover**: See plant details and metrics
- **Click**: Drill-down to plant analysis

#### Panel 3: Top Financial Exposure (Bottom-Left)
- Bar chart of financial exposure by category
- **Hover**: See exposure metrics and percentage
- **Click**: Drill-down to exposure details
- **Legend**: Category labels with color coding

#### Panel 4: Coming Soon (Bottom-Right)
- Placeholder for concentration risk analysis
- Explore the UI design pattern
- Button to get notified when feature launches

## 🎮 Interactive Features

### Chatbot Assistant
1. Click the 🤖 icon on any panel
2. Chatbot modal slides in from the right
3. Auto-generated prompt appears
4. Type your question and press Enter or click Send
5. Get AI-powered insights about the data
6. Close with the ✕ button

### Drill-Down Navigation
- Click any row in the table
- Click any bar in the chart
- Click any bubble in the chart
- Triggers callback showing selected data

### Hover Interactions
- Rows highlight in the table
- Bars brighten in the chart
- Bubbles show enhanced shadow
- Tooltips appear with financial details

## 🎨 Design Highlights

- **Color Theme**: Dark navy (#1a1a2e) with neon cyan (#00d4ff) and purple (#9d4edd) accents
- **Animations**: Smooth transitions and gradient effects
- **Responsive**: Adapts from desktop to mobile
- **Modern UI**: Rounded corners, soft shadows, gradient headers

## 🔧 Customization Examples

### Change Colors
Edit `src/styles/theme.js`:
```javascript
export const colors = {
  accent: {
    cyan: '#YOUR_COLOR',  // Change primary accent
    purple: '#YOUR_COLOR' // Change secondary accent
  }
}
```

### Add New Data
1. Update `src/data/mockData.js` with your datasets
2. Create corresponding API function in `src/api/dataService.js`
3. Create new component following existing patterns
4. Add to Dashboard.js grid layout

### Modify Chart Types
- Bar Chart: Edit `src/components/BarChart.js`
- Bubble Chart: Edit `src/components/BubbleChart.js`
- Both use D3.js for rendering

## 📊 Data Sources

All data is currently mocked for demonstration:
- `fetchRiskReviewData()` - Returns risk items with exposure
- `fetchFinancialExposureData()` - Returns exposure by category
- `fetchPlantEfficiencyData()` - Returns plant performance metrics

To integrate real data:
1. Replace mock functions in `src/api/dataService.js`
2. Point to your backend API endpoints
3. Ensure data structure matches expected format

## 🎯 Next Steps

1. **Customize Data**: Replace mock data with your actual datasets
2. **Connect API**: Update dataService.js with real API endpoints
3. **Add More Panels**: Create new chart components following existing patterns
4. **Enhance Chatbot**: Integrate with real AI backend
5. **Deploy**: Build production version with `npm run build`

## 📚 File Structure Quick Reference

```
Components (Reusable UI):
- PanelHeader.js → Headers with icons
- ChatbotModal.js → AI assistant
- Tooltip.js → Hover information
- RiskReviewTable.js → Table display
- BarChart.js → D3 bar chart
- BubbleChart.js → D3 bubble chart
- PlaceholderPanel.js → Coming soon card

Data Layer:
- dataService.js → API wrapper functions
- mockData.js → Sample datasets

Styling:
- theme.js → Color scheme & design tokens
- global.css → Global styles
- *.module.css → Component-scoped styles
```

## 🚨 Common Issues

**Q: Charts not showing?**
A: Ensure D3.js is installed and check browser console for errors

**Q: Tooltips not visible?**
A: Try scrolling or moving mouse - check z-index in CSS

**Q: Chatbot modal not appearing?**
A: Click the 🤖 icon and check browser console

## 💡 Tips & Tricks

- Use browser DevTools to inspect component states
- Check React Developer Tools extension for component hierarchy
- Use network tab to monitor mock API calls
- Customize colors by editing theme.js
- Add more mock data by modifying mockData.js

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [D3.js Documentation](https://d3js.org)
- [CSS Modules Guide](https://create-react-app.dev/docs/adding-a-css-modules-stylesheet/)

---

**Enjoy exploring the SAP Financial Intelligence Platform Dashboard!** 🚀
