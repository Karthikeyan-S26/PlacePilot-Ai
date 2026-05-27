// src/components/dashboard/roadmap/RoadmapTree.tsx
"use client";

import { useRef, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { useAppStore } from '../../../lib/store';
import { RoadmapNode } from '../../../types/index';
import { CheckCircle, Play, Lock, ChevronRight, HelpCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface NodeCardProps {
  node: RoadmapNode;
  index: number;
  totalInGroup: number;
  previousNodeName: string | null;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'LOCKED';
  isSelected: boolean;
  onSelect: (node: RoadmapNode) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function NodeCard({
  node,
  index,
  totalInGroup,
  previousNodeName,
  status,
  isSelected,
  onSelect,
}: NodeCardProps) {
  const isCompleted = status === 'COMPLETED';
  const isInProgress = status === 'IN_PROGRESS';
  const isLocked = status === 'LOCKED';
  const score = node.progress?.[0]?.score;

  // Visual classes based on status
  const cardStyle = isCompleted
    ? 'border-[#00D4AA]/30 bg-[#00D4AA]/5 hover:bg-[#00D4AA]/10 text-white'
    : isInProgress
    ? 'border-[#6C63FF]/50 bg-[#6C63FF]/8 text-white shadow-[0_0_15px_rgba(108,99,255,0.15)]'
    : 'border-white/5 bg-transparent text-white/40 cursor-not-allowed';

  const leftAccent = isCompleted
    ? 'bg-[#00D4AA]'
    : isInProgress
    ? 'bg-[#6C63FF] shadow-[0_0_8px_#6C63FF]'
    : 'bg-white/20';

  const handleCardClick = () => {
    if (isLocked) {
      toast.error(`Unlock by completing "${previousNodeName || 'previous topic'}" first!`);
      return;
    }
    onSelect(node);
  };

  return (
    <div className="relative pl-10 pb-6 group">
      {/* Connector lines between nodes within the same category */}
      {index < totalInGroup - 1 && (
        <div
          className={`absolute left-[17px] top-8 bottom-0 w-0.5 transition-all duration-500 ${
            isCompleted
              ? 'bg-[#00D4AA]'
              : 'border-l-2 border-dashed border-white/10'
          }`}
        />
      )}

      {/* Node status icon bullet on line */}
      <div className="absolute left-1.5 top-5 z-10 -translate-y-1/2">
        {isCompleted && (
          <div className="w-6 h-6 rounded-full bg-[#0A0A0F] border border-[#00D4AA] flex items-center justify-center text-[#00D4AA]">
            <CheckCircle className="w-4 h-4 fill-[#00D4AA]/10" />
          </div>
        )}
        {isInProgress && (
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-6 rounded-full bg-[#0A0A0F] border border-[#6C63FF] flex items-center justify-center text-[#6C63FF]"
          >
            <Play className="w-3.5 h-3.5 fill-[#6C63FF]/20 ml-0.5" />
          </motion.div>
        )}
        {isLocked && (
          <div className="w-6 h-6 rounded-full bg-[#0A0A0F] border border-white/10 flex items-center justify-center text-white/30">
            <Lock className="w-3 h-3" />
          </div>
        )}
      </div>

      {/* Actual Card Body */}
      <motion.div
        variants={cardVariants}
        onClick={handleCardClick}
        className={`flex items-center justify-between p-4 h-[80px] rounded-xl border transition-all duration-300 relative overflow-hidden ${cardStyle} ${
          isSelected ? 'ring-1 ring-[#6C63FF] border-transparent' : ''
        } ${!isLocked ? 'cursor-pointer hover:translate-x-1.5' : ''}`}
      >
        {/* Left colored border line inside card */}
        <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${leftAccent}`} />

        {/* Shimmer overlay for active node */}
        {isInProgress && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none" />
        )}

        <div className="flex flex-col justify-center gap-1">
          <div className="flex items-center gap-2">
            <h3 className={`font-bold text-sm tracking-tight transition-colors ${isLocked ? 'text-white/40' : 'text-white'}`}>
              {node.title}
            </h3>
            <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
              node.difficulty === 'ADVANCED'
                ? 'bg-rose-500/10 text-rose-400'
                : node.difficulty === 'INTERMEDIATE'
                ? 'bg-amber-500/10 text-amber-400'
                : 'bg-emerald-500/10 text-emerald-400'
            }`}>
              {node.difficulty.toLowerCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/55 font-semibold bg-white/5 border border-white/5 px-2 py-0.5 rounded">
              {node.category}
            </span>
            {isInProgress && (
              <span className="text-[10px] text-[#6C63FF] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] animate-pulse" />
                Continue where you left off
              </span>
            )}
            {isLocked && previousNodeName && (
              <div className="relative group/tooltip flex items-center gap-1 text-[10px] text-white/35">
                <HelpCircle className="w-3.5 h-3.5 cursor-help" />
                <span>Locked</span>
                {/* Tooltip */}
                <div className="absolute left-0 bottom-6 hidden group-hover/tooltip:block bg-black border border-white/10 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-xl z-20">
                  Unlock by completing "{previousNodeName}"
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Badge or Score */}
        <div className="flex items-center gap-3">
          {isCompleted && (
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-xs bg-[#00D4AA]/20 border border-[#00D4AA]/30 text-[#00D4AA] font-bold px-2 py-0.5 rounded">
                {score ?? 92}%
              </span>
              <span className="text-[10px] text-[#00D4AA] font-semibold">Completed</span>
            </div>
          )}

          {isInProgress && (
            <div className="flex items-center gap-2">
              {/* Mini progress inside card */}
              <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden hidden sm:block">
                <div className="h-full bg-[#6C63FF] rounded-full" style={{ width: '40%' }} />
              </div>
              <span className="text-xs font-bold text-[#6C63FF] flex items-center gap-0.5 hover:underline">
                Continue <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          )}

          {isLocked && (
            <Lock className="w-4 h-4 text-white/20" />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function RoadmapTree() {
  const roadmap = useAppStore((s) => s.activeRoadmap);
  const nodes = useAppStore((s) => s.nodes) || [];
  const selectedNode = useAppStore((s) => s.selectedNode);
  const setSelectedNode = useAppStore((s) => s.setSelectedNode);
  const activeCategory = useAppStore((s) => s.activeCategory);

  // Parse overall node status sequence (robust progression builder)
  const parsedNodes = nodes.map((node, idx) => {
    let status: 'COMPLETED' | 'IN_PROGRESS' | 'LOCKED' = 'LOCKED';
    if (node.progress?.[0]?.status) {
      status = node.progress[0].status;
    } else {
      // Automatic sequential state mapping
      if (idx === 0) {
        status = 'IN_PROGRESS';
      } else {
        const prevNode = nodes[idx - 1];
        const isPrevDone = prevNode?.progress?.[0]?.status === 'COMPLETED';
        status = isPrevDone ? 'IN_PROGRESS' : 'LOCKED';
      }
    }

    const previousNodeName = idx > 0 ? nodes[idx - 1].title : null;

    return {
      node,
      status,
      previousNodeName,
    };
  });

  // Filter nodes based on category selector
  const isCategoryMatch = (nodeCat: string, filter: string) => {
    if (filter === 'ALL') return true;
    const f = filter.toUpperCase();
    const n = nodeCat.toUpperCase();
    if (f === 'APTITUDE') return n === 'QUANT' || n === 'APTITUDE';
    if (f === 'COMM') return n === 'CN' || n === 'OOP' || n === 'COMMUNICATION' || n === 'COMM';
    return n === f;
  };

  const filteredItems = parsedNodes.filter(({ node }) =>
    isCategoryMatch(node.category, activeCategory)
  );

  // Group by category sections preserving roadmap ordering
  const sections: { category: string; items: typeof parsedNodes }[] = [];
  filteredItems.forEach((item) => {
    const cat = item.node.category || 'Other';
    let sect = sections.find((s) => s.category === cat);
    if (!sect) {
      sect = { category: cat, items: [] };
      sections.push(sect);
    }
    sect.items.push(item);
  });

  if (nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-card/10 rounded-2xl border border-white/5 text-center text-white/50">
        <Lock className="w-12 h-12 mb-2 text-white/20 animate-pulse" />
        <p className="text-sm font-semibold">No topics loaded for this target yet.</p>
        <p className="text-xs text-white/40 mt-1">Select another career or company targets above.</p>
      </div>
    );
  }

  return (
    <section className="space-y-8 pb-8">
      {sections.map(({ category, items }) => {
        // Calculate progress percentage inside this category section
        const categoryTotal = items.length;
        const categoryCompleted = items.filter((it) => it.status === 'COMPLETED').length;
        const categoryProgress = categoryTotal ? Math.round((categoryCompleted / categoryTotal) * 100) : 0;

        return (
          <div key={category} className="space-y-4 bg-card/20 border border-white/5 p-5 rounded-2xl shadow-inner relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-primary/25 border border-primary/35 text-white text-xs font-extrabold rounded-lg tracking-wider uppercase">
                  {category}
                </span>
                <span className="text-xs font-semibold text-white/60">
                  {categoryTotal} {categoryTotal === 1 ? 'topic' : 'topics'}
                </span>
              </div>

              {/* Progress bar inside section */}
              <div className="flex items-center gap-2.5 w-full sm:w-44">
                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-700"
                    style={{ width: `${categoryProgress}%` }}
                  />
                </div>
                <span className="text-[10px] text-white/60 font-bold whitespace-nowrap min-w-[28px]">
                  {categoryProgress}% done
                </span>
              </div>
            </div>

            {/* List of topic cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              className="space-y-2 mt-4"
            >
              {items.map(({ node, status, previousNodeName }, idx) => (
                <NodeCard
                  key={node.id}
                  node={node}
                  index={idx}
                  totalInGroup={items.length}
                  previousNodeName={previousNodeName}
                  status={status}
                  isSelected={selectedNode?.id === node.id}
                  onSelect={setSelectedNode}
                />
              ))}
            </motion.div>
          </div>
        );
      })}
    </section>
  );
}
