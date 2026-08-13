import React, { useState } from 'react';
import { Copy, Download, Check, Layers, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { SplitResult, InputType } from '../types';
import { PartCard } from './PartCard';

interface ResultsSectionProps {
  result: SplitResult;
  inputType: InputType;
  onCopyAll: () => void;
  copyAllSuccess: boolean;
  copiedPartNumbers: Set<number>;
  onCopyPart: (partNum: number, items: string[]) => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  result,
  inputType,
  onCopyAll,
  copyAllSuccess,
  copiedPartNumbers,
  onCopyPart,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!result.isSplit || result.parts.length === 0) {
    return null;
  }

  // Handle Download TXT
  const handleDownloadTxt = () => {
    let content = `=========================================\n`;
    content += `TAGS & EMAILS EQUAL SPLITTER REPORT\n`;
    content += `Input Type: ${inputType.toUpperCase()}\n`;
    content += `Total Items: ${result.totalItems}\n`;
    content += `Total Parts: ${result.parts.length}\n`;
    content += `=========================================\n\n`;

    result.parts.forEach((part) => {
      content += `--- PART ${part.partNumber} (Count: ${part.count}) ---\n`;
      content += part.items.join('\n');
      content += `\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `split_${inputType}_${result.totalItems}items_${result.parts.length}parts.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2000);
  };

  // Handle Download CSV
  const handleDownloadCsv = () => {
    let csvContent = 'Part Number,Item Index,Item Value\n';
    result.parts.forEach((part) => {
      part.items.forEach((item, idx) => {
        csvContent += `"${part.partNumber}","${idx + 1}","${item.replace(/"/g, '""')}"\n`;
      });
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `split_${inputType}_${result.totalItems}items_${result.parts.length}parts.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      {/* Summary Header Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h2 className="text-lg font-bold tracking-tight text-white">
                SPLIT RESULTS
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Data successfully split across {result.parts.length} equal parts
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onCopyAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              {copyAllSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied All</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy All Raw</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors cursor-pointer"
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Downloaded TXT</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD TXT</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              title="Download as CSV spreadsheet"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>CSV</span>
            </button>
          </div>
        </div>

        {/* Global Stats Counter Display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-800">
          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Total Items
            </span>
            <p className="text-xl font-extrabold text-white mt-0.5">
              {result.totalItems}
            </p>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Parts
            </span>
            <p className="text-xl font-extrabold text-indigo-400 mt-0.5">
              {result.parts.length}
            </p>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Max Items/Part
            </span>
            <p className="text-xl font-extrabold text-emerald-400 mt-0.5">
              {Math.max(...result.parts.map((p) => p.count))}
            </p>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Min Items/Part
            </span>
            <p className="text-xl font-extrabold text-emerald-400 mt-0.5">
              {Math.min(...result.parts.map((p) => p.count))}
            </p>
          </div>
        </div>

        {/* Distribution Breakdown Chips */}
        <div className="pt-2">
          <span className="text-xs text-slate-400 font-medium block mb-2">
            Distribution Breakdown:
          </span>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
            {result.parts.map((part) => (
              <span
                key={part.partNumber}
                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700"
              >
                Part {part.partNumber} →{' '}
                <span className="ml-1 font-bold text-indigo-300">{part.count}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Warning message if applicable */}
      {result.warning && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-amber-900 text-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p>{result.warning}</p>
        </div>
      )}

      {/* Grid of Parts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.parts.map((part) => (
          <PartCard
            key={part.id}
            part={part}
            totalParts={result.parts.length}
            isCopied={copiedPartNumbers.has(part.partNumber)}
            onCopy={() => onCopyPart(part.partNumber, part.items)}
          />
        ))}
      </div>
    </section>
  );
};
