// Template optimization utilities for better space utilization

export const getCompactStyles = () => ({
  // Reduced padding and margins for better space utilization
  header: {
    padding: '20px 30px', // Reduced from 40px 50px
    height: '80px', // Reduced from 140px
  },
  sidebar: {
    padding: '12px 15px', // Reduced from 25px 20px
  },
  mainContent: {
    padding: '20px 18px', // Reduced from 35px 25px
  },
  section: {
    marginBottom: '20px', // Reduced from 30px-35px
  },
  subsection: {
    marginBottom: '15px', // Reduced from 20px-25px
  },
  item: {
    marginBottom: '8px', // Reduced from 12px-15px
  },
  text: {
    fontSize: '13px', // Reduced from 14px for body text
    lineHeight: 1.4, // Reduced from 1.6
  },
  heading: {
    fontSize: '15px', // Reduced from 16px
    marginBottom: '10px', // Reduced from 15px-20px
  },
  subheading: {
    fontSize: '14px', // Reduced from 15px-18px
    marginBottom: '6px', // Reduced from 8px-15px
  }
});

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

export const optimizeSummary = (summary: string): string => {
  return truncateText(summary, 400); // Reduced from 700
};

export const optimizeDescription = (description: string): string => {
  return truncateText(description, 80); // For bullet points
};

export const getOptimizedFontSizes = () => ({
  name: '36px', // Reduced from 42px
  jobTitle: '18px', // Reduced from 20px
  sectionTitle: '15px', // Reduced from 16px
  subTitle: '14px', // Reduced from 15px
  body: '13px', // Reduced from 14px
  small: '11px', // Reduced from 12px
});

export const getOptimizedSpacing = () => ({
  xs: '4px',
  sm: '6px', // Reduced from 8px
  md: '10px', // Reduced from 12px
  lg: '15px', // Reduced from 20px
  xl: '20px', // Reduced from 25px
  xxl: '25px', // Reduced from 30px
});
