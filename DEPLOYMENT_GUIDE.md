# SAP Financial Intelligence Platform – Deployment & Integration Guide

## 🚀 Deployment Guide

### Local Development Setup

#### Prerequisites
- Node.js 14+ 
- npm 6+ or yarn
- Git (optional)
- Code editor (VS Code recommended)

#### Step 1: Install Dependencies
```bash
cd sap-financial-dashboard
npm install
```

This will install:
- React 18.2.0
- D3.js 7.8.5
- Axios 1.6.0
- React Scripts 5.0.1

#### Step 2: Start Development Server
```bash
npm start
```

The application will:
- Start on `http://localhost:3000`
- Open browser automatically
- Enable hot module reloading
- Show compilation errors

#### Step 3: Verify Installation
- Dashboard displays 4 panels
- All icons visible and clickable
- Charts render without errors
- Tooltips appear on hover
- Chatbot modal opens

---

## 🔧 Integration with Backend

### Step 1: Update API Endpoints

Edit `src/api/dataService.js`:

```javascript
// Before: Mock API
import { riskReviewData } from '../data/mockData';

// After: Real API
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const fetchRiskReviewData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/risk-review`);
    return response.data;
  } catch (error) {
    console.error('Error fetching risk review data:', error);
    throw error;
  }
};
```

### Step 2: Configure Environment Variables

Create `.env.local`:
```
REACT_APP_API_BASE_URL=http://your-api-domain.com
REACT_APP_API_KEY=your_api_key_here
```

### Step 3: Update Mock Data

Replace `src/data/mockData.js` with real data structure:

```javascript
// Ensure API responses match this structure
{
  id: number,
  riskItem: string,
  exposure: number,      // ₹ amount
  riskScore: number,     // 0-100
  confidence: number     // 0-100 %
}
```

### Step 4: Add Error Handling

```javascript
const [error, setError] = useState(null);

const loadData = async () => {
  setIsLoading(true);
  try {
    const result = await fetchRiskReviewData();
    setData(result);
  } catch (error) {
    setError('Failed to load data. Please try again.');
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};
```

### Step 5: Implement Data Caching

```javascript
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const cache = {};

export const fetchRiskReviewData = async (forceRefresh = false) => {
  if (!forceRefresh && cache.riskReview && 
      Date.now() - cache.riskReview.timestamp < CACHE_TTL) {
    return cache.riskReview.data;
  }
  
  const response = await axios.get(`${API_BASE_URL}/risk-review`);
  cache.riskReview = {
    data: response.data,
    timestamp: Date.now()
  };
  return response.data;
};
```

---

## 📊 Data Structure Integration

### API Response Format - Risk Review

```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "riskItem": "Inventory Obsolescence - Plant A",
      "exposure": 24500000,
      "riskScore": 85,
      "confidence": 92
    }
  ]
}
```

### API Response Format - Financial Exposure

```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "category": "Raw Materials",
      "amount": 45000000,
      "unit": "Cr"
    }
  ]
}
```

### API Response Format - Plant Efficiency

```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "plant": "Plant A - Mumbai",
      "spend": 12500000,
      "efficiency": 82,
      "riskScore": 45,
      "category": "Manufacturing"
    }
  ]
}
```

---

## 🔐 Authentication Integration

### Add JWT Authentication

```javascript
// src/api/dataService.js
const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

export const fetchRiskReviewData = async () => {
  const response = await axios.get(
    `${API_BASE_URL}/api/risk-review`,
    { headers: getAuthHeaders() }
  );
  return response.data;
};
```

### Add Login Flow

```javascript
// src/api/authService.js
export const login = async (username, password) => {
  const response = await axios.post(
    `${API_BASE_URL}/api/auth/login`,
    { username, password }
  );
  localStorage.setItem('authToken', response.data.token);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('authToken');
};
```

---

## 🏗️ Production Build

### Step 1: Create Production Build
```bash
npm run build
```

This creates:
- Optimized bundle
- Minified CSS/JS
- Asset optimization
- Source maps

### Step 2: Test Production Build Locally
```bash
npm install -g serve
serve -s build
```

### Step 3: Deploy

#### Option A: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

#### Option B: Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Option C: Docker
```dockerfile
FROM node:16 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:16
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

#### Option D: AWS S3 + CloudFront
```bash
aws s3 sync build/ s3://your-bucket-name/
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

---

## 🔄 Real-Time Data Updates

### Option 1: WebSocket Integration

```javascript
import { useEffect } from 'react';

export const useDataSubscription = (dataType, onUpdate) => {
  useEffect(() => {
    const ws = new WebSocket('wss://your-api.com/data-stream');
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === dataType) {
        onUpdate(data.payload);
      }
    };
    
    return () => ws.close();
  }, [dataType, onUpdate]);
};

// Usage in component
const DataComponent = () => {
  const [data, setData] = useState([]);
  useDataSubscription('riskReview', setData);
  // ...
};
```

### Option 2: Polling with Intervals

```javascript
useEffect(() => {
  const interval = setInterval(async () => {
    const newData = await fetchRiskReviewData();
    setData(newData);
  }, 30000); // Every 30 seconds
  
  return () => clearInterval(interval);
}, []);
```

### Option 3: Server-Sent Events

```javascript
useEffect(() => {
  const eventSource = new EventSource(
    `${API_BASE_URL}/stream/risk-review`
  );
  
  eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data);
    setData(data);
  };
  
  return () => eventSource.close();
}, []);
```

---

## 📊 Database Integration

### Example: MongoDB with Node.js Backend

```javascript
// backend/routes/riskReview.js
router.get('/api/risk-review', async (req, res) => {
  try {
    const risks = await RiskItem.find();
    res.json({
      status: 'success',
      data: risks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Example: SQL Database

```sql
-- queries/risk_review.sql
SELECT 
  id,
  risk_item,
  exposure,
  risk_score,
  confidence
FROM risk_items
WHERE status = 'active'
ORDER BY exposure DESC;
```

---

## 🔍 Monitoring & Analytics

### Add Error Tracking (Sentry)

```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

export default Sentry.withProfiler(App);
```

### Add Analytics (Google Analytics)

```bash
npm install react-ga
```

```javascript
import ReactGA from 'react-ga';

ReactGA.initialize(process.env.REACT_APP_GA_ID);

// Track page view
ReactGA.pageview(window.location.pathname);

// Track event
const handleDrillDown = (data) => {
  ReactGA.event({
    category: 'Engagement',
    action: 'Drill Down',
    label: data.type
  });
};
```

---

## 🔧 Advanced Customization

### Change Theme Colors

Edit `src/styles/theme.js`:

```javascript
export const colors = {
  primary: {
    dark: '#YOUR_COLOR',
    medium: '#YOUR_COLOR',
    light: '#YOUR_COLOR',
  },
  accent: {
    cyan: '#YOUR_COLOR',
    purple: '#YOUR_COLOR',
  }
};
```

### Add New Dashboard Panels

1. Create new component in `src/components/`
2. Follow existing panel pattern
3. Add to grid in `Dashboard.js`
4. Create API function in `dataService.js`

### Customize D3 Charts

```javascript
// In BarChart.js
const colorScale = d3.scaleOrdinal()
  .domain(['Category1', 'Category2'])
  .range(['#ff0000', '#00ff00']); // Your colors

// Add custom tooltip
const tooltip = d3.select('body').append('div')
  .attr('class', 'custom-tooltip')
  .style('position', 'absolute')
  .style('visibility', 'hidden');
```

---

## 🐛 Troubleshooting

### Common Issues

**Charts not rendering**
- Check D3.js is installed: `npm list d3`
- Verify SVG ref: Check browser console
- Check data structure matches expected format

**API connection failing**
- Verify REACT_APP_API_BASE_URL in .env.local
- Check CORS settings on backend
- Verify authentication token if required

**Chatbot modal not opening**
- Check modal z-index in CSS
- Verify onClick handler is bound
- Check browser console for errors

**Tooltip positioning off**
- Verify getBoundingClientRect() working
- Check viewport scroll position
- Adjust tooltip offset values

### Debug Mode

Add to `src/App.js`:

```javascript
if (process.env.NODE_ENV === 'development') {
  window.__DEBUG__ = true;
  console.log('Debug mode enabled');
}
```

---

## 📈 Performance Optimization

### Code Splitting

```javascript
import { lazy, Suspense } from 'react';

const ChatbotModal = lazy(() => import('./ChatbotModal'));

<Suspense fallback={<div>Loading...</div>}>
  <ChatbotModal isOpen={isOpen} />
</Suspense>
```

### Memoization

```javascript
import { memo } from 'react';

const BarChart = memo(BarChartComponent);
const BubbleChart = memo(BubbleChartComponent);
```

### Image Optimization

```javascript
// Use WebP format
<img src="image.webp" alt="Description" loading="lazy" />
```

---

## 🔒 Security Checklist

- [ ] Remove console.log statements
- [ ] Enable HTTPS only
- [ ] Add security headers
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Sanitize data
- [ ] Update dependencies regularly
- [ ] Add CSP headers
- [ ] Enable CORS properly
- [ ] Secure API keys

---

## 📋 Deployment Checklist

- [ ] Environment variables configured
- [ ] API endpoints verified
- [ ] Authentication tested
- [ ] Error handling verified
- [ ] Performance optimized
- [ ] Security reviewed
- [ ] Documentation updated
- [ ] Backups configured
- [ ] Monitoring enabled
- [ ] Alerts configured

---

## 🎓 Additional Resources

### Official Docs
- [React Documentation](https://react.dev)
- [D3.js Documentation](https://d3js.org)
- [MDN Web Docs](https://developer.mozilla.org)

### Tutorials
- [React Tutorial](https://react.dev/learn)
- [D3.js Tutorials](https://github.com/d3/d3/wiki/Tutorials)

### Tools
- [React DevTools](https://chrome.google.com/webstore)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- [Chrome DevTools](https://developer.chrome.com/devtools)

---

**Deployment Guide Version**: 1.0  
**Last Updated**: December 2024
