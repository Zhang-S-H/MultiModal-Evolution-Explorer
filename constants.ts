import { ModelInfo } from './types';
import { Layers, Zap, BrainCircuit, Box, Anchor } from 'lucide-react';

export const MODELS: ModelInfo[] = [
  {
    id: 'detr',
    name: 'DETR (Detection Transformer)',
    year: '2020',
    type: 'Bridge',
    description: '通过将目标检测建模为集合预测问题(Set Prediction)，DETR 移除了 Anchor 和 NMS 等手工设计组件。它首次证明了 Transformer 可以直接处理视觉特征并输出结构化结果。',
    algorithmKey: 'Bipartite Matching Loss & Hungarian Algorithm',
    paperUrl: 'https://arxiv.org/abs/2005.12872',
    githubUrl: 'https://github.com/facebookresearch/detr',
    features: ['Set Prediction', 'Hungarian Loss', 'End-to-End']
  },
  {
    id: 'flamingo',
    name: 'Flamingo',
    year: '2022',
    type: 'Bridge',
    description: 'DeepMind 的视觉语言模型。核心创新是 "Gated Cross-Attention"，允许在不更新预训练 LLM 权重的情况下注入视觉信息。Perceiver Resampler 用于将任意大小的视觉特征图压缩为固定长度的 Token。',
    algorithmKey: 'Perceiver Resampler & Gated Cross-Attention',
    paperUrl: 'https://arxiv.org/abs/2204.14198',
    githubUrl: 'https://github.com/lucidrains/flamingo-pytorch',
    features: ['Zero-shot Learning', 'Frozen LLM', 'Gating Mechanism']
  },
  {
    id: 'blip2',
    name: 'BLIP-2',
    year: '2023',
    type: 'Bridge',
    description: '为了降低计算成本，BLIP-2 引入了轻量级的 "Q-Former" (Querying Transformer)。它作为图像编码器和 LLM 之间的瓶颈，分两阶段训练：首先学习视觉-语言表示，然后学习视觉到语言的生成。',
    algorithmKey: 'Q-Former (Querying Transformer) & Two-stage Pre-training',
    paperUrl: 'https://arxiv.org/abs/2301.12597',
    githubUrl: 'https://github.com/salesforce/LAVIS/tree/main/projects/blip2',
    features: ['Q-Former', 'Representation Learning', 'Parameter Efficient']
  },
  {
    id: 'gemini',
    name: 'Gemini (Native)',
    year: '2023/2024',
    type: 'Native',
    description: 'Google 的原生多模态模型。不同于之前的"缝合"方案，Gemini 从预训练开始就同时接触图像、音频、视频和文本。通过将所有模态离散化为 Token 序列，模型学会了跨模态的深度推理和联合生成能力。',
    algorithmKey: 'Native Multimodal Pre-training & Discrete/Continuous Tokenization',
    paperUrl: 'https://arxiv.org/abs/2312.11805',
    githubUrl: 'https://github.com/google-gemini',
    features: ['Any-to-Any', 'Unified Transformer', 'Reasoning']
  }
];

export const CONCEPTS = {
  traditional: {
    title: "传统多模态 (Late Fusion / Pipelined)",
    description: "传统的方案通常针对单一模态训练独立的模型（如ResNet用于图像，LSTM/BERT用于文本），然后通过简单的拼接或投影层将特征融合。这种方式存在模态间的语义鸿沟，且难以处理复杂的跨模态推理。",
    icon: Layers
  },
  native: {
    title: "原生多模态 (Native / Early Fusion)",
    description: "原生多模态模型（如Gemini, GPT-4o）从一开始就使用混合模态数据进行训练。通过统一的Token化（Tokenization）和Transformer架构，模型学会了在同一语义空间中直接理解和生成图像、音频和文本，无需中间的适配器。",
    icon: Zap
  }
};