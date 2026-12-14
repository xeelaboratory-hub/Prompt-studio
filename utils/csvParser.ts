import { PromptComponent } from '../types';

/**
 * Parses a single CSV line handling quotes.
 * Supports basic CSV rules where fields containing delimiters are quoted.
 */
function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let currentValue = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Escaped quote
        currentValue += '"';
        i++;
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // Field separator
      values.push(currentValue.trim());
      currentValue = '';
    } else {
      currentValue += char;
    }
  }
  values.push(currentValue.trim());
  return values;
}

export function parseCSVData<T>(csvContent: string): T[] {
  const lines = csvContent.trim().split('\n');
  if (lines.length === 0) return [];

  const headers = parseCSVLine(lines[0]);
  const data: T[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length !== headers.length) {
      // Basic tolerance for empty lines or malformed trailing lines
      if (values.length === 1 && values[0] === '') continue;
    }

    const entry: any = {};
    headers.forEach((header, index) => {
      // Clean header name (e.g. remove BOM if exists, though unlikely here)
      const key = header.replace(/^\uFEFF/, '');
      entry[key] = values[index] || '';
    });
    data.push(entry as T);
  }

  return data;
}

export const getDisplayName = (component: PromptComponent | null): string => {
  if (!component) return '';
  // Sometimes specific CSVs have slightly different display needs, but generic works
  return component.display_name;
};