import React, { useState } from 'react';
import { CONCEPTS } from '../constants';
import { ArrowRight, Cpu, Image as ImageIcon, Type, Layers, Database, Code, Zap } from 'lucide-react';

const ConceptView: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
          原生多模态的核心：<span className="text-indigo-600">统一 Token 化</span>
        </h1>
        <p className="text-lg text-slate-600">
          传统多模态使用独立的编码器（如 ResNet + BERT）并在顶层拼接。
          <br />
          <strong>原生多模态 (Native)</strong> 则将所有模态视为离散或连续的序列 (Sequence)，在同一个 Transformer 中进行自注意力计算。
        </p>
      </div>

      {/* Interactive Algorithm Deep Dive */}
      <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden">
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-green-400" />
            <h2 className="text-lg font-mono font-bold">Algorithm: Unified_Transformer_Forward</h2>
          </div>
          <div className="flex space-x-2">
             {[1, 2, 3].map(step => (
               <button 
                 key={step}
                 onClick={() => setActiveStep(step)}
                 className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${activeStep === step ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
               >
                 Step {step}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
           {/* Left: Visualization */}
           <div className="p-8 bg-slate-50 border-r border-slate-200 flex flex-col justify-center">
              
              {/* Step 1: Input Processing */}
              <div className={`transition-opacity duration-500 ${activeStep === 1 ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="bg-slate-200 w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                  输入离散化 (Tokenization)
                </h3>
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative group">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center text-white shadow-lg">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-px bg-slate-200/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-slate-500">Image</span>
                  </div>
                  <ArrowRight className="w-6 h-6 text-slate-300" />
                  <div className="space-y-2">
                    <div className="bg-white border border-slate-300 px-3 py-2 rounded shadow-sm text-xs font-mono text-indigo-600">
                      Patch 1: [0.2, -0.1, ...]
                    </div>
                    <div className="bg-white border border-slate-300 px-3 py-2 rounded shadow-sm text-xs font-mono text-indigo-600">
                      Patch 2: [0.5, 0.9, ...]
                    </div>
                    <div className="text-center text-xs text-slate-400">... Flatten & Project</div>
                  </div>
                </div>
              </div>

              {/* Step 2: Sequence Construction */}
              <div className={`transition-opacity duration-500 ${activeStep === 2 ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="bg-slate-200 w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                  序列构建 (Sequence Concatenation)
                </h3>
                <div className="flex flex-wrap gap-2 mb-8 bg-slate-200 p-4 rounded-xl">
                  {/* Image Tokens */}
                  <div className="flex -space-x-1">
                     <div className="w-8 h-10 bg-indigo-500 rounded-l border-r border-indigo-400 flex items-center justify-center text-white text-[10px] font-mono">I_1</div>
                     <div className="w-8 h-10 bg-indigo-500 border-r border-indigo-400 flex items-center justify-center text-white text-[10px] font-mono">I_2</div>
                     <div className="w-8 h-10 bg-indigo-500 rounded-r flex items-center justify-center text-white text-[10px] font-mono">I_n</div>
                  </div>
                  {/* Special Token */}
                  <div className="w-8 h-10 bg-amber-500 rounded flex items-center justify-center text-white text-[10px] font-mono font-bold">SEP</div>
                  {/* Text Tokens */}
                  <div className="flex -space-x-1">
                     <div className="w-8 h-10 bg-emerald-500 rounded-l border-r border-emerald-400 flex items-center justify-center text-white text-[10px] font-mono">T_1</div>
                     <div className="w-8 h-10 bg-emerald-500 rounded-r flex items-center justify-center text-white text-[10px] font-mono">T_2</div>
                  </div>
                </div>
              </div>

              {/* Step 3: Joint Attention */}
              <div className={`transition-opacity duration-500 ${activeStep === 3 ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <span className="bg-slate-200 w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                  全注意力机制 (Full Self-Attention)
                </h3>
                <div className="relative h-24 bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-center">
                   <div className="absolute inset-x-0 top-1/2 h-px bg-slate-300"></div>
                   <div className="absolute inset-y-0 left-1/2 w-px bg-slate-300"></div>
                   <div className="z-10 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-xl text-sm font-bold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      Attention(Q, K, V)
                   </div>
                   {/* Connection lines visual */}
                   <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                      <path d="M 40 80 Q 150 20 260 80" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-500" />
                      <path d="M 80 80 Q 150 20 220 80" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-500" />
                   </svg>
                </div>
                <p className="mt-2 text-xs text-slate-500 text-center">
                  文本 Token 可以直接 "看到" 图像 Token，反之亦然。
                </p>
              </div>

           </div>

           {/* Right: Code Implementation */}
           <div className="bg-slate-900 overflow-x-auto">
             <div className="p-4">
               {activeStep === 1 && (
                 <pre className="text-xs md:text-sm font-mono text-slate-300 leading-relaxed">
{`class PatchEmbed(nn.Module):
    """
    Image to Patch Embedding
    x: (B, C, H, W) -> (B, N, Embed_Dim)
    """
    def __init__(self, img_size=224, patch_size=16, 
                 in_chans=3, embed_dim=768):
        super().__init__()
        # 核心：使用卷积层实现切片+线性投影
        self.proj = nn.Conv2d(
            in_chans, embed_dim, 
            kernel_size=patch_size, 
            stride=patch_size
        )

    def forward(self, x):
        x = self.proj(x)  # (B, E, H/P, W/P)
        x = x.flatten(2)  # (B, E, N)
        x = x.transpose(1, 2)  # (B, N, E)
        return x`}
                 </pre>
               )}

               {activeStep === 2 && (
                 <pre className="text-xs md:text-sm font-mono text-slate-300 leading-relaxed">
{`class NativeMultiModalModel(nn.Module):
    def forward(self, images, input_ids):
        # 1. 获取图像 Embeddings
        # img_embeds: [Batch, Num_Patches, Dim]
        img_embeds = self.vision_encoder(images)
        
        # 2. 获取文本 Embeddings
        # text_embeds: [Batch, Seq_Len, Dim]
        text_embeds = self.text_embeddings(input_ids)

        # 3. 添加模态指示 Embedding (可选)
        img_embeds += self.type_embed['image']
        text_embeds += self.type_embed['text']

        # 4. 拼接序列 (Concatenation)
        # 形成统一的输入序列：[Image, Text]
        combined_embeds = torch.cat(
            [img_embeds, text_embeds], 
            dim=1
        )
        
        return combined_embeds`}
                 </pre>
               )}

               {activeStep === 3 && (
                 <pre className="text-xs md:text-sm font-mono text-slate-300 leading-relaxed">
{`    def forward_transformer(self, combined_embeds):
        # 5. 统一 Transformer 处理
        # context 包含图像和文本的所有信息
        # 没有任何中间的 Adapter 或 Query Transformer
        
        hidden_states = self.transformer(
            inputs_embeds=combined_embeds,
            attention_mask=self.build_mask()
        )

        # 6. Next Token Prediction
        # 预测下一个文本 Token，或者(如果是Gemini)下一个图像Patch
        logits = self.lm_head(hidden_states)
        
        loss = F.cross_entropy(
            logits[:, :-1], 
            target_ids[:, 1:]
        )
        return loss`}
                 </pre>
               )}
             </div>
           </div>
        </div>
      </div>

      {/* Comparison Blocks */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm opacity-70 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-3 mb-4">
            <Layers className="w-6 h-6 text-slate-500" />
            <h3 className="text-xl font-bold text-slate-700">传统多模态 (Deep Alignment)</h3>
          </div>
          <p className="text-slate-600 mb-4 text-sm">
            代表模型：CLIP, ALBEF, Flamingo (Bridge)<br/>
            原理：通过对比学习 (Contrastive Loss) 拉近图像和文本向量的距离，或者通过 Cross-Attention 将视觉信息注入文本模型。
          </p>
          <div className="bg-slate-100 p-3 rounded text-xs font-mono text-slate-600">
            Loss = -log( exp(sim(I,T)) / Σ exp(sim(I, T_neg)) )
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-2xl border border-indigo-200 shadow-md">
           <div className="flex items-center gap-3 mb-4">
            <Cpu className="w-6 h-6 text-indigo-600" />
            <h3 className="text-xl font-bold text-indigo-900">原生多模态 (Native Fusion)</h3>
          </div>
          <p className="text-slate-600 mb-4 text-sm">
            代表模型：Gemini, GPT-4o, Chameleon<br/>
            原理：Any-to-Any。图像和音频经过 VQ-VAE (离散化) 或 Linear Project (连续) 变为 Token，与文本 Token 平权，共同训练。
          </p>
           <div className="bg-indigo-900 p-3 rounded text-xs font-mono text-indigo-200">
            P(Token_t | Token_0...t-1) <br/>
            where Token_i ∈ {'{Text, Image, Audio}'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptView;