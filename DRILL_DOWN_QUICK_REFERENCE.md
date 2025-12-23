# Quick Reference - Drill-Down Feature

## What's New

✅ **GLExposureDetail.js** - New component for detailed GL view
✅ **GLExposureDetail.module.css** - Styling for detail view
✅ **Dashboard.js** - Updated for detail view navigation
✅ **Dashboard.module.css** - Added detail view overlay styles
✅ **TopFinancialExposure.js** - Updated to pass exposureMetric
✅ **DRILL_DOWN_FEATURE.md** - Complete implementation guide
✅ **DRILL_DOWN_VISUAL_GUIDE.md** - Visual user walkthrough

## 5-Second Summary

**Before**: Clicking a bar showed an alert popup
**After**: Clicking a bar navigates to a full-screen detailed view showing:
- All GL accounts for that factor
- The top exposure GL highlighted in bright red
- Interactive tooltips with GL details
- A "Back to Summary" button to return

## How to Use

### For End Users
1. Open dashboard
2. Look at "Top Financial Exposure by Risk Factor" chart
3. Click any bar (e.g., "Vendor Concentration")
4. See all GL accounts for that factor
5. Click "← Back to Summary" to return

### For Developers
1. **Add new factor?** Update `factorKeyMap` in GLExposureDetail.js
2. **Change colors?** Edit GLExposureDetail.module.css
3. **Modify detail view layout?** Edit GLExposureDetail.js and CSS
4. **Change drill-down behavior?** Update `handleDrillDown()` in Dashboard.js

## File Locations

```
src/components/
├── GLExposureDetail.js          [NEW - 344 lines]
├── GLExposureDetail.module.css  [NEW - 230 lines]
├── Dashboard.js                 [UPDATED - 140 lines]
├── Dashboard.module.css         [UPDATED - added 20 lines]
└── TopFinancialExposure.js     [UPDATED - 1 line change]
```

## Testing Steps

1. **Start the app**: `npm start`
2. **View summary**: See "Top Financial Exposure" chart
3. **Click a bar**: Detail view should appear with fade animation
4. **Hover on bars**: Tooltips should show GL details
5. **Verify highlighting**: Top GL should be bright red, others darker red
6. **Click back**: Should return to summary smoothly

## Component Props

### GLExposureDetail
```javascript
<GLExposureDetail
  factor="Vendor Concentration"           // Factor name from summary
  glAccount="1003"                         // Top exposure GL
  exposureMetric="Vendor_Spend_Cr"        // CSV column name
  onBack={() => setDetailView(null)}      // Back button callback
/>
```

## Key Functions

### dataService.js
```javascript
fetchFactorDataset(factorKey)
// Fetches full CSV dataset for a factor
// Used by GLExposureDetail to load all GL accounts
```

### Dashboard.js
```javascript
const [detailView, setDetailView] = useState(null);

const handleDrillDown = (data) => {
  if (data.type === 'financialExposureFactor') {
    setDetailView(data);  // Navigate to detail
  }
};

// Conditional rendering
{detailView ? <GLExposureDetail /> : <SummaryDashboard />}
```

## Color Reference

| Element | Color | Hex |
|---------|-------|-----|
| Summary bars | Bright Red | #E50000 |
| Detail top GL | Bright Red | #E50000 |
| Detail other GLs | Dark Red | #8B0000 |
| Text | Light Blue | #E6F1FF |
| Background | Dark Blue | #021125 |

## Performance Notes

✓ CSV data cached - no duplicate fetches
✓ D3 SVG properly cleaned up on unmount
✓ No memory leaks
✓ Smooth animations (0.3s fade-in)
✓ Responsive design optimized for all devices

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Detail view doesn't appear | Check console for errors, ensure CSV file exists |
| Tooltips not showing | Hover directly over bars, check CSS scoping |
| Wrong data displayed | Verify `factorKeyMap` mapping in GLExposureDetail.js |
| Back button not working | Check `onBack` prop is properly connected |
| Mobile layout broken | Check media queries in GLExposureDetail.module.css |

## Browser Compatibility

✓ Chrome 90+
✓ Firefox 88+
✓ Safari 14+
✓ Edge 90+
✓ Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Export GL data as CSV
- [ ] Filter by GL range
- [ ] Time-series comparison
- [ ] Additional drill-down to transaction level
- [ ] Statistics (mean, median, percentiles)
- [ ] Sorting options (by exposure, alphabetical, etc.)

## Support

For issues or questions:
1. Check the documentation in DRILL_DOWN_FEATURE.md
2. Review DRILL_DOWN_VISUAL_GUIDE.md for user workflows
3. Check browser console for error messages
4. Verify CSV files exist in public/data/

