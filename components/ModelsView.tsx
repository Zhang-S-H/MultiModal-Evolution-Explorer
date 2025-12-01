import React from 'react';
import { MODELS } from '../constants';
import { ExternalLink, Github, Code, GitBranch, Terminal } from 'lucide-react';

const ModelsView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">演进之路：关键算法与代码实现</h2>
        <p className="mt-2 text-slate-600">
          解析从“检测”到“理解”的关键算法突破。以下展示了各模型最核心的机制实现。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {MODELS.map((model) => (
          <div key={model.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
            
            {/* Header Area */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
               <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-bold text-slate-900">{model.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
                      model.type === 'Native' ? 'bg-indigo-100 text-indigo-700' :
                      model.type === 'Bridge' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {model.type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 font-mono mt-1">{model.year} • {model.algorithmKey}</p>
               </div>
               <div className="flex gap-3">
                  <a href={model.paperUrl} target="_blank" rel="noopener noreferrer" className="flex items-center px-3 py-1.5 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors">
                    <ExternalLink className="w-4 h-4 mr-2" /> Paper
                  </a>
                  <a href={model.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center px-3 py-1.5 bg-slate-900 border border-slate-900 rounded-md text-sm font-medium text-white hover:bg-slate-800 transition-colors">
                    <Github className="w-4 h-4 mr-2" /> Code
                  </a>
               </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Description Column */}
              <div className="lg:col-span-1 space-y-4">
                <p className="text-slate-600 leading-relaxed text-sm">
                  {model.description}
                </p>
                <div>
                   <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Key Innovations</h4>
                   <div className="flex flex-wrap gap-2">
                     {model.features.map((feature, idx) => (
                       <span key={idx} className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded border border-blue-100 text-xs font-medium">
                         {feature}
                       </span>
                     ))}
                   </div>
                </div>
              </div>

              {/* Algorithm/Code Column */}
              <div className="lg:col-span-2">
                 <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 shadow-inner">
                   <div className="px-4 py-2 bg-slate-800 border-b border-slate-700 flex items-center gap-2">
                     <Terminal className="w-4 h-4 text-slate-400" />
                     <span className="text-xs font-mono text-slate-300">
                        {model.id === 'detr' && 'detr_loss.py'}
                        {model.id === 'flamingo' && 'gated_cross_attention.py'}
                        {model.id === 'blip2' && 'q_former.py'}
                        {model.id === 'gemini' && 'native_multimodal_training.py'}
                     </span>
                   </div>
                   <div className="p-4 overflow-x-auto">
                     
                     {/* DETR CODE */}
                     {model.id === 'detr' && (
                       <pre className="text-xs font-mono text-indigo-100 leading-relaxed">
{`# DETR: Set Prediction Loss (Hungarian Matcher)
import torch
from scipy.optimize import linear_sum_assignment

def hungarian_matcher(pred_boxes, pred_logits, gt_boxes, gt_labels):
    # 1. Compute Cost Matrix
    # cost_class: -prob of target class
    # cost_bbox: L1 distance + GIoU distance
    cost = cost_class + cost_bbox + cost_giou
    
    # 2. Bipartite Matching
    # Find optimal assignment (i, j) minimizing total cost
    indices = linear_sum_assignment(cost.cpu())
    
    # 3. Return matched indices for Loss calculation
    return indices

# Transformer Forward
h = transformer(src + pos_embed, query_embed)
outputs_class = class_embed(h)
outputs_coord = bbox_embed(h)`}
                       </pre>
                     )}

                     {/* FLAMINGO CODE */}
                     {model.id === 'flamingo' && (
                       <pre className="text-xs font-mono text-indigo-100 leading-relaxed">
{`# Flamingo: Gated Cross Attention Layer
class GatedCrossAttention(nn.Module):
    def __init__(self, dim):
        super().__init__()
        self.attn = nn.MultiheadAttention(dim, ...)
        # Initialize gate to 0 for stable training start
        self.gate = nn.Parameter(torch.tensor([0.])) 

    def forward(self, x_text, x_visual):
        # x_text: (Text_Seq, B, Dim) - Query
        # x_visual: (Vis_Seq, B, Dim) - Key, Value
        
        # 1. Cross Attention
        attn_out, _ = self.attn(
            query=x_text, 
            key=x_visual, 
            value=x_visual
        )
        
        # 2. Gated Connection + Residual
        # Initially gate is 0, so model behaves like original LLM
        return x_text + torch.tanh(self.gate) * attn_out`}
                       </pre>
                     )}

                     {/* BLIP-2 CODE */}
                     {model.id === 'blip2' && (
                       <pre className="text-xs font-mono text-indigo-100 leading-relaxed">
{`# BLIP-2: Q-Former Mechanism
class QFormer(nn.Module):
    def __init__(self, num_query_tokens=32):
        super().__init__()
        # Learnable Queries
        self.query_tokens = nn.Parameter(
            torch.zeros(1, num_query_tokens, hidden_dim)
        )
        self.bert = BertLMHeadModel(...) # Frozen or Tunable

    def forward(self, image_embeds, text):
        # image_embeds: Frozen ViT output
        
        # Queries interact with Image via Cross-Attention
        # Queries interact with Text via Self-Attention (masked)
        query_output = self.bert(
            query_embeds=self.query_tokens,
            encoder_hidden_states=image_embeds,
            ...
        )
        return query_output`}
                       </pre>
                     )}

                     {/* GEMINI CODE */}
                     {model.id === 'gemini' && (
                       <pre className="text-xs font-mono text-indigo-100 leading-relaxed">
{`# Native Multimodal (Conceptual)
# No separate Q-Former or Cross-Attn Adapter needed.
# All data is just tokens in a single stream.

def training_step(batch):
    # 1. Tokenize Everything
    img_toks = visual_tokenizer(batch['image']) # e.g. VQ-VAE
    aud_toks = audio_tokenizer(batch['audio'])
    txt_toks = text_tokenizer(batch['text'])

    # 2. Interleave Sequence
    # [IMG]...[IMG] [AUDIO]...[AUDIO] [TEXT]...
    sequence = concatenate([img_toks, aud_toks, txt_toks])

    # 3. Standard Autoregressive Loss
    logits = model(sequence)
    loss = cross_entropy(logits, targets)
    
    return loss`}
                       </pre>
                     )}

                   </div>
                 </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelsView;