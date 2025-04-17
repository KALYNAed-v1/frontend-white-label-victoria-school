/**
 * Normalizes different types of apostrophes to a single type
 * @param {string} str - Input string
 * @returns {string} - String with normalized apostrophes
 */
export const normalizeApostrophes = (str) => {
  if (!str) return str;
  
  // Replace all types of apostrophes with a single quote
  return str
    .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g, "'") // Smart quotes
    .replace(/[\u0060\u00B4\u02BB\u02BC\u02BD\u02BE\u02BF]/g, "'") // Other types of apostrophes
    .replace(/`/g, "'"); // Backtick
};

/**
 * Normalizes string for comparison by:
 * 1. Converting to lowercase
 * 2. Normalizing apostrophes
 * 3. Trimming whitespace
 * 4. Normalizing multiple spaces to single space
 * @param {string} str - Input string
 * @returns {string} - Normalized string
 */
export const normalizeStringForComparison = (str) => {
  if (!str) return str;
  
  return normalizeApostrophes(str)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}; 

export const editorReplaceNewLine = (str) => {
  if (!str) return str;
  
  return str.replace(/<p[^>]*>(.*?)<\/p>/g, (match, content) => {
    if (content.trim() === '') {
      return '<p style="color:#ffffff">|</p>';
    }
    return match;
  });
};

