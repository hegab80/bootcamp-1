import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

// Pass a function to report results (for example: reportWebVitals(console.log))
export default function reportWebVitals(onPerfEntry) {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    getCLS(onPerfEntry);
    getFID(onPerfEntry);
    getFCP(onPerfEntry);
    getLCP(onPerfEntry);
    getTTFB(onPerfEntry);
  }
}
