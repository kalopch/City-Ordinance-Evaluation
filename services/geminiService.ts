import { GoogleGenAI, Type, Schema } from "@google/genai";
import { OrdinanceAnalysis } from "../types";

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A short, generated title for the ordinance based on content." },
    summary: { type: Type.STRING, description: "A concise summary of what the ordinance mandates." },
    legislativeMemo: { 
      type: Type.STRING, 
      description: "A formal, professional memorandum addressed to the City Council. It should summarize the analysis scores, explicitly state whether the ordinance is recommended for passing in its current form, and provide a bulleted list of specific text clarifications or amendments required to resolve ambiguity or excessive strictness." 
    },
    dimensions: {
      type: Type.OBJECT,
      properties: {
        clarity: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score. High score means terms are clearly defined and resident resolution options are explicit." },
            reasoning: { type: Type.STRING, description: "Explanation focusing on definitions and clarity of resolution steps." }
          },
          required: ["score", "reasoning"]
        },
        precision: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score. 100 is precise/specific, 0 is extremely vague." },
            reasoning: { type: Type.STRING, description: "Explanation for the precision/vagueness score." }
          },
          required: ["score", "reasoning"]
        },
        fairness: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score. 100 is fair/unbiased, 0 is discriminatory." },
            reasoning: { type: Type.STRING, description: "Explanation regarding general equity and bias." }
          },
          required: ["score", "reasoning"]
        },
        flexibility: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score. 100 is flexible (reasonable penalties, appeals allowed), 0 is rigid/draconian." },
            reasoning: { type: Type.STRING, description: "Analysis of penalty severity, scope of restrictions, and exceptions/appeals." }
          },
          required: ["score", "reasoning"]
        },
        societalUtility: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "0-100 score. 100 is highly beneficial to society, 0 is harmful or useless." },
            reasoning: { type: Type.STRING, description: "Explanation of the societal impact." }
          },
          required: ["score", "reasoning"]
        }
      },
      required: ["clarity", "precision", "fairness", "flexibility", "societalUtility"]
    },
    overallScore: { type: Type.NUMBER, description: "A calculated average weighted score 0-100." },
    redFlags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of potential legal or ethical issues, loopholes, or excessive punishments."
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of specific ways to improve the text."
    }
  },
  required: ["title", "summary", "legislativeMemo", "dimensions", "overallScore", "redFlags", "recommendations"]
};

export const analyzeOrdinance = async (text: string): Promise<OrdinanceAnalysis> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Using gemini-3-pro-preview for advanced reasoning capabilities suitable for legal text
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze the following city ordinance text. Evaluate it on these specific dimensions:

    1. Clarity: Are key terms explicitly defined? Does the ordinance clearly indicate what options a resident has to resolve a delinquent report or violation? High scores require both.
    2. Precision: Is the language specific or vague?
    3. Fairness: Is the law free from bias and equitable?
    4. Flexibility & Strictness: Consider the severity of penalties, the scope of restrictions, and any provisions for exceptions or appeals processes. A high score implies reasonable penalties and clear avenues for appeal. A low score implies harsh, zero-tolerance policies.
    5. Societal Utility: Is this beneficial for the community?

    Additionally, generate a formal "Legislative Memo". This should be a printable statement for the City Council that summarizes these findings and lists specific clarifications or amendments (e.g., "Define 'loitering' in Section 2", "Add appeal process for first-time offenders") that should be introduced if the ordinance is to be accepted.
    
    Ordinance Text:
    """
    ${text}
    """`,
    config: {
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
      thinkingConfig: {
        thinkingBudget: 2048, 
      }
    },
  });

  const jsonText = response.text;
  if (!jsonText) {
    throw new Error("No response from AI");
  }

  try {
    return JSON.parse(jsonText) as OrdinanceAnalysis;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Failed to parse analysis results");
  }
};