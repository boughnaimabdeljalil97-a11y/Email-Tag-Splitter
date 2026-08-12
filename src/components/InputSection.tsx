import React, { useMemo, useState } from 'react';
import {
  Tag,
  Mail,
  RotateCcw,
  Scissors,
  Copy,
  Check,
  AlertTriangle,
  ListOrdered,
} from 'lucide-react';
import { InputType } from '../types';
import {
  parseInputItems,
  calculateDistribution,
  splitItems,
} from '../utils/splitter';

interface InputSectionProps {
  inputType: InputType;
  setInputType: (type: InputType) => void;
  rawInput: string;
  setRawInput: (value: string) => void;
  numPartsInput: string;
  setNumPartsInput: (value: string) => void;
  onSplit: () => void;
  onReset: () => void;
  onCopyAll: () => void;
  copyAllSuccess: boolean;
  validationError?: string;
  warningMessage?: string;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputType,
  setInputType,
  rawInput,
  setRawInput,
  numPartsInput,
  setNumPartsInput,
  onSplit,
  onReset,
  onCopyAll,
  copyAllSuccess,
  validationError,
  warningMessage,
}) => {
  const [copiedPartNumber, setCopiedPartNumber] = useState<number | null>(null);
  const [copyNotification, setCopyNotification] = useState<string | null>(null);
  const [clipboardError, setClipboardError] = useState<string | null>(null);

  // Parsed items counter
  const parsedItems = useMemo(() => parseInputItems(rawInput), [rawInput]);
  const itemCount = parsedItems.length;

  const partsNumber = parseInt(numPartsInput, 10);
  const isValidPartsNum =
    !isNaN(partsNumber) && partsNumber > 0 && Number.isInteger(partsNumber);

  // Live distribution preview summary
  const distribution = useMemo(() => {
    if (itemCount === 0 || !isValidPartsNum) return [];
    return calculateDistribution(itemCount, partsNumber);
  }, [itemCount, partsNumber, isValidPartsNum]);

  // Exact split parts computed from existing algorithm for instant click-to-copy
  const fullPartsData = useMemo(() => {
    if (itemCount === 0 || !isValidPartsNum) return [];
    return splitItems(parsedItems, partsNumber).parts;
  }, [parsedItems, itemCount, partsNumber, isValidPartsNum]);

  // Click handler to copy a specific Part from the distribution preview
  const handleCopyPartFromPreview = (partNum: number) => {
    setClipboardError(null);
    const targetPart = fullPartsData.find((p) => p.partNumber === partNum);
    if (!targetPart || targetPart.items.length === 0) return;

    const textToCopy = targetPart.items.join('\n');

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setCopiedPartNumber(partNum);
        setCopyNotification(`✓ Part ${partNum} copied — ${targetPart.count} items`);
        setTimeout(() => {
          setCopiedPartNumber(null);
          setCopyNotification(null);
        }, 1800);
      })
      .catch((err) => {
        console.error('Clipboard copy failed:', err);
        setClipboardError('Failed to copy to clipboard. Please allow clipboard permissions.');
      });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
      {/* 1. Input Type Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Input Type
          </label>
          <span className="text-xs text-slate-400 font-medium font-mono">
            Mode: [{inputType === 'emails' ? 'EMAILS' : 'TAGS'}]
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setInputType('emails')}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
              inputType === 'emails'
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>[ EMAILS ]</span>
          </button>

          <button
            type="button"
            onClick={() => setInputType('tags')}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
              inputType === 'tags'
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>[ TAGS ]</span>
          </button>
        </div>
      </div>

      {/* 2. Textarea */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="items-textarea" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Paste Your Data
          </label>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${
                itemCount > 0
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              Total Items: <span className="font-bold">{itemCount}</span>
            </span>
          </div>
        </div>

        <div className="relative">
          <textarea
            id="items-textarea"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            rows={8}
            placeholder="Paste your emails or tags here..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-mono text-slate-800 placeholder-slate-400 resize-y transition-all bg-slate-50/50 focus:bg-white"
          />
          {rawInput && (
            <button
              type="button"
              onClick={() => setRawInput('')}
              className="absolute top-3 right-3 text-xs text-slate-400 hover:text-slate-600 bg-white/80 border border-slate-200 rounded px-2 py-1 transition-colors cursor-pointer"
            >
              Clear Text
            </button>
          )}
        </div>
      </div>

      {/* 3. Number of Parts (Manual input only) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="num-parts-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Number of Parts
          </label>
        </div>

        <div className="space-y-1.5">
          <input
            id="num-parts-input"
            type="number"
            min="1"
            step="1"
            value={numPartsInput}
            onChange={(e) => setNumPartsInput(e.target.value)}
            placeholder="10"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-semibold text-slate-900 bg-white"
          />
          <p className="text-xs text-slate-500">Enter positive integer</p>
        </div>
      </div>

      {/* 4. Distribution Preview (Clickable Part Chips) */}
      {distribution.length > 0 && (
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
            <span className="font-semibold text-slate-800">Distribution Preview</span>
            <span className="font-mono text-slate-500">
              {itemCount} items → {partsNumber} parts
            </span>
          </div>

          <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto pt-1">
            {distribution.map((item) => {
              const isCopied = copiedPartNumber === item.partNumber;
              return (
                <button
                  key={item.partNumber}
                  type="button"
                  onClick={() => handleCopyPartFromPreview(item.partNumber)}
                  title={`Click to copy ${item.count} items from Part ${item.partNumber}`}
                  className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 cursor-pointer border shadow-2xs active:scale-95 hover:shadow-xs ${
                    isCopied
                      ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                      : 'bg-white hover:bg-indigo-50/80 text-slate-700 hover:text-indigo-900 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {isCopied ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </span>
                  ) : (
                    <span>
                      Part {item.partNumber} → <strong className="ml-1 text-indigo-700">{item.count}</strong>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Copy Notification Toast */}
          {copyNotification && (
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {copyNotification}
              </span>
            </div>
          )}

          {clipboardError && (
            <p className="text-xs text-red-600 mt-1 font-semibold">{clipboardError}</p>
          )}
        </div>
      )}

      {/* Validation or Warning Error Messages */}
      {validationError && (
        <div className="p-4 bg-red-50 rounded-xl border border-red-200 flex items-start gap-3 text-red-800 text-sm">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{validationError}</p>
          </div>
        </div>
      )}

      {warningMessage && !validationError && (
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3 text-amber-900 text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{warningMessage}</p>
          </div>
        </div>
      )}

      {/* 5. Control Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onSplit}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-200 transition-all cursor-pointer active:scale-[0.98]"
          >
            <Scissors className="w-4 h-4" />
            <span>SPLIT</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl border border-slate-200 transition-colors cursor-pointer"
            title="Clear input and reset all results"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESET</span>
          </button>
        </div>

        {itemCount > 0 && (
          <button
            type="button"
            onClick={onCopyAll}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl border border-slate-300 transition-colors cursor-pointer"
          >
            {copyAllSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">All Items Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-500" />
                <span>COPY ALL</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
