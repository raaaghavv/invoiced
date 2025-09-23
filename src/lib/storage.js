import { templateData, fallback_PDF_HTML } from "../data/templateData";
const STORAGE_KEYS = {
  JSON_INPUT: "invoiced_json_input",
  TEMPLATES: "invoiced_templates",
};

export const getStoredJsonInput = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.JSON_INPUT);
    return stored || fallback_PDF_HTML;
  } catch (e) {
    console.error("Error reading JSON input from storage:", e);
    return fallback_PDF_HTML;
  }
};

export const getStoredTemplates = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    return stored ? JSON.parse(stored) : templateData;
  } catch (e) {
    console.error("Error reading templates from storage:", e);
    return templateData;
  }
};

export const setStoredJsonInput = (jsonInput) => {
  try {
    localStorage.setItem(STORAGE_KEYS.JSON_INPUT, jsonInput);
  } catch (e) {
    console.error("Error saving JSON input to storage:", e);
  }
};

export const setStoredTemplates = (templates) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
  } catch (e) {
    console.error("Error saving templates to storage:", e);
  }
};
