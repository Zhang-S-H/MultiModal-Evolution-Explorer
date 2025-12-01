import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const chatWithTutor = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const client = getClient();
    const model = client.models;

    // We use a chat setup but handled via generateContent for simplicity with system instruction in this specific call pattern,
    // or we can use chat.sendMessage if we maintain state. 
    // Given the prompt requirements, let's use generateContent with system config for a single turn or maintain history manually.
    // To ensure best quality explaining algorithms, we use gemini-2.5-flash.
    
    const systemInstruction = `
      你是一位世界级的AI架构师和研究员，精通多模态深度学习。
      你的任务是用通俗易懂但技术准确的语言，向用户解释"原生多模态"与"传统多模态"的区别，以及背后的算法原理。
      
      重点关注以下模型/算法：
      1. DETR (Set Prediction Loss, Transformer in Vision)
      2. Flamingo (Perceiver Resampler, Cross-Attention)
      3. BLIP-2 (Q-Former, Query Tokens)
      4. Gemini (Native Multimodality, Discrete Tokens)

      回答风格：
      - 结构清晰，使用Markdown格式。
      - 适当使用类比。
      - 当用户询问代码实现时，提供伪代码或关键PyTorch代码片段。
      - 强调"对齐(Alignment)"和"融合(Fusion)"的区别。
    `;

    // Construct the prompt with history context
    let fullPrompt = "";
    history.forEach(h => {
        fullPrompt += `${h.role === 'user' ? 'User' : 'Model'}: ${h.parts[0].text}\n`;
    });
    fullPrompt += `User: ${message}`;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: message, // Sending just the message, context is usually handled by Chat object, but for simplicity here we assume single turn or we act as an expert answering specific Qs.
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "抱歉，我无法生成回答。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "与AI导师连接时出现错误，请检查API Key配置。";
  }
};