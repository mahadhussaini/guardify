// Chart Data Validation Utilities
// These utilities help prevent Recharts errors by validating data before passing to components

/**
 * Validates and filters chart data to prevent Recharts errors
 * @param {Array} data - The data array to validate
 * @param {Array} requiredFields - Array of required field names that must be present and valid
 * @returns {Array} - Filtered and validated data array
 */
export const validateChartData = (data, requiredFields = []) => {
  if (!Array.isArray(data)) {
    console.warn('[ChartUtils] Data is not an array:', data);
    return [];
  }

  if (data.length === 0) {
    return [];
  }

  return data.filter(item => {
    // Check if item exists and is an object
    if (!item || typeof item !== 'object') {
      console.warn('[ChartUtils] Invalid data item:', item);
      return false;
    }

    // Check required fields
    for (const field of requiredFields) {
      const value = item[field];

      // Check if field exists
      if (value === undefined || value === null) {
        console.warn(`[ChartUtils] Missing required field '${field}' in data item:`, item);
        return false;
      }

      // Check if numeric fields are actually numbers
      if (typeof value === 'number' && isNaN(value)) {
        console.warn(`[ChartUtils] Invalid numeric value for field '${field}':`, value);
        return false;
      }
    }

    return true;
  });
};

/**
 * Safely formats a value for chart tooltips
 * @param {any} value - The value to format
 * @param {string} prefix - Optional prefix (e.g., '$')
 * @param {string} fallback - Fallback text for invalid values
 * @returns {Array} - [formattedValue, label] for Recharts tooltip
 */
export const safeTooltipFormat = (value, prefix = '', fallback = 'N/A') => {
  if (value === null || value === undefined || (typeof value === 'number' && isNaN(value))) {
    return [fallback, ''];
  }

  if (typeof value === 'number') {
    return [`${prefix}${value.toLocaleString()}`, ''];
  }

  return [`${prefix}${value}`, ''];
};

/**
 * Enhanced tooltip formatter with proper error handling
 * @param {any} value - The value to format
 * @param {string} name - The name/label for the data point
 * @param {Object} options - Formatting options
 * @returns {Array} - [formattedValue, formattedName] for Recharts
 */
export const enhancedTooltipFormatter = (value, name, options = {}) => {
  const {
    prefix = '',
    suffix = '',
    fallback = 'N/A',
    nameFallback = ''
  } = options;

  // Handle invalid values
  if (value === null || value === undefined || (typeof value === 'number' && isNaN(value))) {
    return [fallback, name || nameFallback];
  }

  let formattedValue = value;

  // Format numbers
  if (typeof value === 'number') {
    if (prefix === '$') {
      formattedValue = value.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      });
    } else {
      formattedValue = `${prefix}${value.toLocaleString()}${suffix}`;
    }
  } else {
    formattedValue = `${prefix}${value}${suffix}`;
  }

  return [formattedValue, name || nameFallback];
};

/**
 * Validates data for pie chart components
 * @param {Array} data - Pie chart data
 * @returns {Array} - Validated data for Pie component
 */
export const validatePieData = (data) => {
  return validateChartData(data, ['value']).map(item => ({
    ...item,
    value: Number(item.value) || 0
  }));
};

/**
 * Validates data for line/bar/area chart components
 * @param {Array} data - Chart data
 * @param {Array} dataKeys - Array of data keys that should be numeric
 * @returns {Array} - Validated data
 */
export const validateSeriesData = (data, dataKeys = []) => {
  const requiredFields = ['name', 'label', 'date', 'monthName'].filter(field =>
    data.length > 0 && field in data[0]
  );

  return validateChartData(data, requiredFields).map(item => {
    const validatedItem = { ...item };

    // Ensure numeric data keys are actually numbers
    dataKeys.forEach(key => {
      if (key in validatedItem) {
        validatedItem[key] = Number(validatedItem[key]) || 0;
      }
    });

    return validatedItem;
  });
};

/**
 * Creates a safe fallback component for when chart data is unavailable
 * @param {Object} props - Component props
 * @returns {JSX.Element} - Fallback component
 */
export const ChartFallback = ({ icon, title, message, className = '' }) => {
  return (
    <div className={`flex items-center justify-center h-full ${className}`}>
      <div className="text-center">
        {icon && <icon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />}
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {message}
        </p>
      </div>
    </div>
  );
};

/**
 * Wrapper component for Recharts with built-in error handling
 * @param {Object} props - Props including chart component and data
 * @returns {JSX.Element} - Safe chart component
 */
export const SafeChart = ({
  data,
  requiredFields = [],
  fallbackIcon,
  fallbackTitle = 'No Data Available',
  fallbackMessage = 'Add some data to see insights.',
  ...chartProps
}) => {
  const validatedData = validateChartData(data, requiredFields);

  if (!validatedData || validatedData.length === 0) {
    return (
      <ChartFallback
        icon={fallbackIcon}
        title={fallbackTitle}
        message={fallbackMessage}
      />
    );
  }

  return (
    <ChartComponent
      data={validatedData}
      {...chartProps}
    />
  );
};
