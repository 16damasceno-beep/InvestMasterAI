
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeAsset = async (assetTicker: string, data: any) => {
  const ai = getAI();
  const prompt = `Analise o ativo ${assetTicker} baseado nestes dados financeiros: ${JSON.stringify(data)}. 
  Dê um veredito de 'Comprar', 'Vender' ou 'Neutro'. 
  Explique o porquê, liste 3 pontos positivos e 3 riscos.
  Seja profissional e aja como um analista sênior de investimentos (CNPI).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rating: { type: Type.NUMBER },
            verdict: { type: Type.STRING },
            summary: { type: Type.STRING },
            risks: { type: Type.ARRAY, items: { type: Type.STRING } },
            positives: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["rating", "verdict", "summary", "risks", "positives"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return null;
  }
};

export const simulateUserCustody = async (userName: string) => {
  const ai = getAI();
  const prompt = `Gere uma carteira de investimentos realista para um usuário chamado ${userName}. 
  Inclua 3 Ações Brasileiras, 2 FIIs e 2 Ações Americanas. 
  Retorne um array de objetos com ticker, quantity, averagePrice e type.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              ticker: { type: Type.STRING },
              quantity: { type: Type.NUMBER },
              averagePrice: { type: Type.NUMBER },
              type: { type: Type.STRING }
            },
            required: ["ticker", "quantity", "averagePrice", "type"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Erro ao simular custódia:", error);
    return [];
  }
};

export const getMarketRecommendations = async () => {
  const ai = getAI();
  const prompt = `Liste 5 oportunidades de investimento hoje (Ações/FIIs/Stocks).`;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              ticker: { type: Type.STRING },
              reason: { type: Type.STRING },
              expectedYield: { type: Type.STRING }
            },
            required: ["ticker", "reason", "expectedYield"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return [];
  }
};
