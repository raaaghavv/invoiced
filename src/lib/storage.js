import { templateData } from "../data/templateData";
import sampleTemplate from "../data/sampleTemplate.json";
const STORAGE_KEYS = {
  JSON_INPUT: "invoiced_json_input",
  TEMPLATES: "invoiced_templates",
};

const sampleTemplateString = JSON.stringify(sampleTemplate);

export const getStoredJsonInput = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.JSON_INPUT);
    return stored || sampleTemplateString;
  } catch (e) {
    console.error("Error reading JSON input from storage:", e);
    return sampleTemplateString;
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
