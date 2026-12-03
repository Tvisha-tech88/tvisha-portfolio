import { useState } from 'react';
import { ArrowRight, Code2, Cpu } from 'lucide-react';
import type { ArchitectureNode } from '../data/projects';

interface CaseStudyArchitectureProps {
  intro: string;
  flowSummary: string;
  nodes: ArchitectureNode[];
  accent: string;
}

export function CaseStudyArchitecture({
  intro,
  flowSummary,
  nodes,
  accent,
}: CaseStudyArchitectureProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-[#AEB2BA] sm:text-base">{intro}</p>

      {/* End-to-End Flow Strip */}
      <div className="rounded-2xl border border-white/15 bg-[#101012] p-4 sm:p-5">
        <div className="font-mono text-[10px] tracking-[0.2em] text-[#85858D]">
          VERIFIED DATA &amp; CONTROL FLOW
        </div>
        <div className="mt-2 font-mono text-xs leading-relaxed text-[#F7F7F7] sm:text-sm">
          {flowSummary}
        </div>
      </div>

      {/* Interactive Component Diagram */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {nodes.map((node, idx) => {
          const isSelected = node.id === activeNode?.id;
          const isDownstream = activeNode?.outputsTo?.includes(node.id);

          return (
            <div key={node.id} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`flex w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#15161B] text-[#F7F7F7]'
                    : isDownstream
                    ? 'border-white/35 bg-[#101012] text-[#F7F7F7]'
                    : 'border-white/15 bg-[#0C0C0E] text-[#AEB2BA] hover:border-white/35'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: accent,
                        boxShadow: `0 0 0 1px ${accent}55`,
                      }
                    : undefined
                }
              >
                <div>
                  <div
                    className="font-mono text-[9px] tracking-[0.18em]"
                    style={{ color: isSelected ? accent : '#85858D' }}
                  >
                    0{idx + 1} · {node.layer.toUpperCase()}
                  </div>
                  <div className="mt-2 font-display text-sm font-bold leading-snug text-[#F7F7F7]">
                    {node.title}
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#85858D]">
                  {node.tech}
                </div>
              </button>

              {idx < nodes.length - 1 && (
                <div className="hidden items-center justify-center px-1 text-white/25 md:flex">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Module Inspector */}
      {activeNode && (
        <div className="rounded-2xl border border-white/20 bg-[#101012] p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <div
                className="font-mono text-[10px] tracking-[0.2em]"
                style={{ color: accent }}
              >
                COMPONENT DETAIL // {activeNode.layer.toUpperCase()}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F7F7F7] sm:text-2xl">
                {activeNode.title}
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080808] px-3.5 py-1.5 font-mono text-[11px] text-[#AEB2BA]">
              <Code2 className="h-3.5 w-3.5" style={{ color: accent }} />
              {activeNode.sourcePath}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
            <p className="text-sm leading-relaxed text-[#AEB2BA] sm:text-base md:col-span-8">
              {activeNode.summary}
            </p>
            <div className="rounded-xl border border-white/10 bg-[#080808] p-3.5 md:col-span-4">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#85858D]">
                <Cpu className="h-3.5 w-3.5" />
                STACK / MODULE
              </div>
              <div className="mt-1.5 font-mono text-xs text-[#F7F7F7]">{activeNode.tech}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
