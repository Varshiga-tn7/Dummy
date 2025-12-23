import {
  riskReviewData,
  financialExposureData,
  plantEfficiencyData,
} from '../data/mockData';

// Mock API wrapper for fetching risk review data
export const fetchRiskReviewData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(riskReviewData);
    }, 300);
  });
};

// Mock API wrapper for fetching financial exposure data
export const fetchFinancialExposureData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(financialExposureData);
    }, 300);
  });
};

// Mock API wrapper for fetching plant efficiency data
export const fetchPlantEfficiencyData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(plantEfficiencyData);
    }, 300);
  });
};

// Generic refresh function
export const refreshData = async (dataType) => {
  switch (dataType) {
    case 'riskReview':
      return fetchRiskReviewData();
    case 'financialExposure':
      return fetchFinancialExposureData();
    case 'plantEfficiency':
      return fetchPlantEfficiencyData();
    default:
      return Promise.reject('Unknown data type');
  }
};

// CSV cache to prevent duplicate loads
const csvCache = new Map();

// Parse CSV string into array of objects
const parseCSV = (csvContent) => {
  const lines = csvContent.trim().split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj = {};
    headers.forEach((header, index) => {
      const trimmedValue = values[index]?.trim();
      // Try to parse as number, otherwise keep as string
      obj[header.trim()] = !isNaN(trimmedValue) && trimmedValue !== '' ? parseFloat(trimmedValue) : trimmedValue;
    });
    return obj;
  });
};

// Load CSV data from public/data folder (with caching)
export const loadCSVData = async (filename) => {
  // Return cached data if available
  if (csvCache.has(filename)) {
    return csvCache.get(filename);
  }

  try {
    const response = await fetch(`/data/${filename}`, {
      method: 'GET',
      cache: 'force-cache',
    });
    if (!response.ok) {
      throw new Error(`Failed to load ${filename}: ${response.status}`);
    }
    const csvContent = await response.text();
    const parsedData = parseCSV(csvContent);
    
    // Cache the result
    csvCache.set(filename, parsedData);
    return parsedData;
  } catch (error) {
    console.error(`Error loading CSV ${filename}:`, error);
    throw error;
  }
};

// Factor dataset configurations
const factorConfigs = {
  vendor_concentration: {
    filename: 'vendor_concentration.csv',
    label: 'Vendor Concentration',
    exposureMetric: 'Vendor_Spend_Cr',
    glAccountField: 'GL_Account',
    additionalFields: ['Vendor_ID', 'Vendor_Name', 'Risk_Indicator'],
    mockData: [
      { GL_Account: '1003', Vendor_Spend_Cr: 156.25, Vendor_ID: 'V003', Vendor_Name: 'Sharma Textiles', Risk_Indicator: 'Critical' },
    ],
  },
  transaction_frequency: {
    filename: 'transaction_frequency.csv',
    label: 'Transaction Frequency',
    exposureMetric: 'Frequency',
    glAccountField: 'GL_Account',
    additionalFields: ['Account_Description', 'Abnormal_Pattern'],
    mockData: [
      { GL_Account: '2004', Frequency: 567, Account_Description: 'Services Rendered', Abnormal_Pattern: 'Yes' },
    ],
  },
  large_manual_adjustments: {
    filename: 'large_manual_adjustments.csv',
    label: 'Manual Adjustments',
    exposureMetric: 'Spend_Cr',
    glAccountField: 'GL_Account',
    additionalFields: ['Account_Name', 'Adjustment_Count'],
    mockData: [
      { GL_Account: '3003', Spend_Cr: 234.75, Account_Name: 'Year-End Accruals', Adjustment_Count: 25 },
    ],
  },
  long_tail_gl_spend: {
    filename: 'long_tail_gl_spend.csv',
    label: 'Long Tail GL Spend',
    exposureMetric: 'Spend_Cr',
    glAccountField: 'GL_Account',
    additionalFields: ['GL_Description', 'Transaction_Count'],
    mockData: [
      { GL_Account: '4005', Spend_Cr: 198.75, GL_Description: 'Small Vendor Accruals', Transaction_Count: 2123 },
    ],
  },
  unauthorized_postings: {
    filename: 'unauthorized_postings.csv',
    label: 'Unauthorized Postings',
    exposureMetric: 'Unauthorized_Txn_Count',
    glAccountField: 'GL_Account',
    additionalFields: ['Posted_By', 'Total_Amount_Cr', 'Approval_Status'],
    mockData: [
      { GL_Account: '5003', Unauthorized_Txn_Count: 67, Posted_By: 'User_C', Total_Amount_Cr: 456.80, Approval_Status: 'Pending' },
    ],
  },
  rare_vendor_high_value: {
    filename: 'rare_vendor_high_value.csv',
    label: 'Rare Vendor High Value',
    exposureMetric: 'Transaction_Value_Cr',
    glAccountField: 'GL_Account',
    additionalFields: ['Vendor_ID', 'Vendor_Name', 'Days_Since_Last_Use'],
    mockData: [
      { GL_Account: '6003', Transaction_Value_Cr: 678.45, Vendor_ID: 'V_RARE_3', Vendor_Name: 'Imported Materials Inc', Days_Since_Last_Use: 210 },
    ],
  },
};

// Derive top exposures from factor datasets
// Returns array of {factor, glAccount, exposureValue, exposureMetric, unit, riskScore}
export const fetchTopFinancialExposures = async (factorKeys = Object.keys(factorConfigs)) => {
  try {
    const exposures = await Promise.all(
      factorKeys.map(async (key) => {
        const config = factorConfigs[key];
        if (!config) {
          console.warn(`Unknown factor key: ${key}`);
          return null;
        }
        
        let data;
        try {
          // Try to load CSV data
          data = await loadCSVData(config.filename);
        } catch (error) {
          // Fall back to mock data if CSV fails
          console.warn(`Using mock data for ${key} due to: ${error.message}`);
          data = config.mockData || [];
        }

        if (!data || data.length === 0) {
          return null;
        }
        
        // Find record with max exposure metric
        const topRecord = data.reduce((max, current) => {
          const currentValue = current[config.exposureMetric] || 0;
          const maxValue = max[config.exposureMetric] || 0;
          return currentValue > maxValue ? current : max;
        }, {});
        
        if (!topRecord || !topRecord[config.glAccountField]) {
          return null;
        }
        
        return {
          factor: config.label,
          glAccount: topRecord[config.glAccountField],
          exposureValue: topRecord[config.exposureMetric],
          exposureMetric: config.exposureMetric,
          unit: config.exposureMetric.includes('Spend') || config.exposureMetric.includes('Value') ? 'Cr' : 'count',
          riskScore: Math.floor(Math.random() * (95 - 60 + 1) + 60), // Simulated risk score
          ...topRecord,
        };
      })
    );
    
    return exposures.filter(e => e !== null);
  } catch (error) {
    console.error('Error fetching top financial exposures:', error);
    throw error;
  }
};

// Fetch full dataset for a specific factor (for drill-down)
export const fetchFactorDataset = async (factorKey) => {
  const config = factorConfigs[factorKey];
  if (!config) {
    throw new Error(`Unknown factor key: ${factorKey}`);
  }
  return loadCSVData(config.filename);
};
