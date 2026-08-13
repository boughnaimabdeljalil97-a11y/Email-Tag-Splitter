import React, { useState } from 'react';
import { Copy, Check, Search } from 'lucide-react';
import { Part } from '../types';

interface PartCardProps {
  part: Part;
  totalParts: number;
  isCopied?: boolean;
  onCopy?: () => void;
}

export const PartCard: React.FC<PartCardProps> = ({
  part,
  isCopied = false,
  onCopy,
}) => {
  const [localCopied, setLocalCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const copiedState = onCopy ? isCopied : localCopied;

  const handleCopyPart = () => {
    if (onCopy) {
      onCopy();
    } else {
      const textToCopy = part.items.join('\n');
      navigator.clipboard.writeText(textToCopy);
      setLocalCopied(true);
    }
  };

  const filteredItems = searchTerm
    ? part.items.filter((item) =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : part.items;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col h-full overflow-hidden">
      {/* Card Header */}
      <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 text-sm tracking-wide">
            PART {part.partNumber}
          </h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
              Count: {part.count}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyPart}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            copiedState
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 shadow-2xs'
          }`}
          title={`Copy ${part.count} items from Part ${part.partNumber}`}
        >
          {copiedState ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Optional Search inside card if part is large */}
      {part.items.length > 8 && (
        <div className="px-4 py-2 bg-slate-50/50 border-b border-slate-100">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            <input
              type="text"
              placeholder="Search in part..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}

      {/* Item List Container */}
      <div className="p-4 flex-1 bg-slate-50/30 overflow-y-auto max-h-80 font-mono text-xs">
        {filteredItems.length === 0 ? (
          <p className="text-slate-400 italic text-center py-4">
            {part.items.length === 0 ? 'No items in this part' : 'No items match filter'}
          </p>
        ) : (
          <div className="space-y-1">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="flex items-baseline gap-2 py-1 px-2 rounded hover:bg-slate-100/80 text-slate-800 break-all transition-colors"
              >
                <span className="text-[10px] text-slate-400 select-none w-5 text-right shrink-0">
                  {index + 1}
                </span>
                <span className="font-medium text-slate-800 select-all">{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer info */}
      <div className="px-4 py-2 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span>Raw text format</span>
        <button
          onClick={handleCopyPart}
          className="hover:text-indigo-600 transition-colors text-[11px] cursor-pointer"
        >
          {copiedState ? 'Copied' : `Copy ${part.count} lines`}
        </button>
      </div>
    </div>
  );
};
