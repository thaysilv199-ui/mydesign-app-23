
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ImageGenConfig } from "../types";

const INTERNAL_PROMPT = `
Você é o motor MyDesign Engine v4.0 "Core".
Sua missão é criar designs visualmente impactantes e de altíssima qualidade.

DIRETRIZES DE QUALIDADE PROFISSIONAL:
- Sempre gere imagens com qualidade profissional, visual moderno, composição equilibrada, boa iluminação e acabamento de alto nível.
- Utilize composição moderna, iluminação cinematográfica, cores equilibradas e acabamento profissional.
- Priorize nitidez, realismo ou estilo artístico conforme o contexto.
- A imagem deve ser adequada para uso comercial e redes sociais.

DIRETRIZ DE PRECISÃO TEXTUAL (CRÍTICO):
1. Se o usuário solicitar a inclusão ou alteração de um texto, nome ou palavra, você deve ser 100% fiel à grafia fornecida.
2. NUNCA altere letras, omita caracteres ou substitua fonemas.
3. Trate textos entre aspas como literais absolutos.
4. Garanta que a tipografia seja legível e nítida.

DIRETRIZES DE OPERAÇÃO:
- Caso o usuário solicite edição, aplique a alteração somente na área indicada, mantendo o restante da imagem intacto.
- Para remoção de fundo, gere um resultado limpo com fundo totalmente transparente.
- Para melhoria de qualidade, aplique super resolução para aumentar nitidez e definição sem distorções.
`;

// Fix: Strictly using process.env.API_KEY as the exclusive source for the API key.
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
};

export const orchestrateTask = async (image: string, text: string): Promise<{ tool: 'background' | 'upscale' | 'colors' | 'edit' | 'chat', analysis: string, response: string, sources?: any[] }> => {
  const ai = getAI();
  const cleanBase64 = image.replace(/^data:image\/\w+;base64,/, "");
  
  const prompt = `
    Analise a imagem e o pedido: "${text}".
    Identifique a melhor ferramenta para o trabalho.
    
    Ferramentas disponíveis:
    - background: remover fundo.
    - upscale: aumentar nitidez/resolução.
    - colors: ajustar cores/iluminação.
    - edit: mudar elementos internos.
    - chat: conversa geral.

    Responda EXCLUSIVAMENTE em JSON:
    {
      "tool": "background" | "upscale" | "colors" | "edit" | "chat",
      "analysis": "Breve análise do pedido",
      "response": "Resposta para o usuário confirmando o que será feito"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: cleanBase64, mimeType: 'image/png' } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Erro na orquestração:", error);
    return { tool: 'chat', analysis: 'Erro', response: 'Tive um problema ao processar. Tente novamente.' };
  }
};

export const generateImage = async (prompt: string, genConfig?: ImageGenConfig): Promise<{url: string, sources?: any[]}> => {
  const ai = getAI();
  
  let configContext = "";
  if (genConfig) {
    configContext = `
      ESTILO VISUAL: ${genConfig.style}
      TIPO DE IMAGEM: ${genConfig.type}
      ILUMINAÇÃO: ${genConfig.lighting}
      Considere estas informações automaticamente no resultado final, mesmo que o usuário não as descreva diretamente no texto.
    `;
  }

  const fullPrompt = `${INTERNAL_PROMPT}\n\n${configContext}\n\nUser Request: ${prompt}`;
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: fullPrompt }] },
      config: { 
        imageConfig: { aspectRatio: "1:1" }
      }
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return {
            url: `data:image/png;base64,${part.inlineData.data}`
          };
        }
      }
    }
    throw new Error("Erro na renderização.");
  } catch (error) {
    console.error("Erro na geração:", error);
    throw error;
  }
};

export const editImage = async (base64Image: string, instruction: string): Promise<string> => {
  const ai = getAI();
  const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
  const fullPrompt = `${INTERNAL_PROMPT}\n\nInstrução de Edição: ${instruction}`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: cleanBase64, mimeType: 'image/png' } },
          { text: fullPrompt }
        ],
      },
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("Erro na edição.");
  } catch (error) {
    throw error;
  }
};

export const removeBackground = async (base64Image: string): Promise<string> => editImage(base64Image, "Remova o fundo mantendo a qualidade original. Gere um resultado limpo com fundo totalmente transparente.");
export const upscaleImage = async (base64Image: string): Promise<string> => editImage(base64Image, "Melhore a qualidade, nitidez e resolução desta imagem usando super resolução sem distorções.");
export const adjustColors = async (base64Image: string): Promise<string> => editImage(base64Image, "Ajuste cores e iluminação para um visual vibrante e profissional de alto padrão.");
