import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultsSection } from './components/ResultsSection';
import { TestRunnerModal } from './components/TestRunnerModal';
import { InputType, SplitResult } from './types';
import { parseInputItems, splitItems } from './utils/splitter';

export default function App() {
  const [inputType, setInputType] = useState<InputType>('emails');
  const [rawInput, setRawInput] = useState<string>('');
  const [numPartsInput, setNumPartsInput] = useState<string>('10');

  const [splitResult, setSplitResult] = useState<SplitResult>({
    totalItems: 0,
    requestedParts: 10,
    actualPartsCount: 0,
    parts: [],
    isSplit: false,
  });

  const [validationError, setValidationError] = useState<string | undefined>(undefined);
  const [warningMessage, setWarningMessage] = useState<string | undefined>(undefined);
  const [copyAllSuccess, setCopyAllSuccess] = useState<boolean>(false);
  const [isTestModalOpen, setIsTestModalOpen] = useState<boolean>(false);
  const [copiedPartNumbers, setCopiedPartNumbers] = useState<Set<number>>(new Set());

  // Handlers for input updates that immediately clear copied states
  const handleSetNumPartsInput = (value: string) => {
    setNumPartsInput(value);
    setCopiedPartNumbers(new Set());
  };

  const handleSetRawInput = (value: string) => {
    setRawInput(value);
    setCopiedPartNumbers(new Set());
  };

  // Switch input mode without modifying raw user input
  const handleSetInputType = (type: InputType) => {
    setInputType(type);
  };

  // Perform split action
  const handleSplit = () => {
    setValidationError(undefined);
    setWarningMessage(undefined);
    setCopiedPartNumbers(new Set());

    const parsedItems = parseInputItems(rawInput);
    const partsNumFloat = Number(numPartsInput);
    const partsNum = parseInt(numPartsInput, 10);

    if (parsedItems.length === 0) {
      setValidationError('Please enter some items.');
      setSplitResult({
        totalItems: 0,
        requestedParts: partsNum || 0,
        actualPartsCount: 0,
        parts: [],
        isSplit: false,
      });
      return;
    }

    if (
      isNaN(partsNumFloat) ||
      partsNum <= 0 ||
      !Number.isInteger(partsNumFloat) ||
      numPartsInput.trim() === ''
    ) {
      setValidationError('Please enter a valid positive integer.');
      setSplitResult({
        totalItems: parsedItems.length,
        requestedParts: partsNum || 0,
        actualPartsCount: 0,
        parts: [],
        isSplit: false,
      });
      return;
    }

    const res = splitItems(parsedItems, partsNum);
    setSplitResult(res);

    if (res.warning) {
      setWarningMessage(res.warning);
    }
  };

  // Perform Reset
  const handleReset = () => {
    setRawInput('');
    setNumPartsInput('');
    setValidationError(undefined);
    setWarningMessage(undefined);
    setCopiedPartNumbers(new Set());
    setSplitResult({
      totalItems: 0,
      requestedParts: 0,
      actualPartsCount: 0,
      parts: [],
      isSplit: false,
    });
  };

  // Handle individual Part copying with permanent state during current split session
  const handleCopyPart = (partNum: number, items: string[]) => {
    const textToCopy = items.join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopiedPartNumbers((prev) => new Set(prev).add(partNum));
  };

  // Copy All raw items in original order
  const handleCopyAll = () => {
    const parsedItems = parseInputItems(rawInput);
    if (parsedItems.length === 0) return;

    const textToCopy = parsedItems.join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopyAllSuccess(true);
    setTimeout(() => {
      setCopyAllSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation / Header */}
      <Header onOpenTestModal={() => setIsTestModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Intro Hero Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tags & Emails Equal Splitter
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Paste your list of emails or tags, enter the number of parts, and instantly divide your data into equal parts with zero loss or reordering.
            </p>
          </div>
          {/* Subtle background glow */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Input & Config Card */}
        <InputSection
          inputType={inputType}
          setInputType={handleSetInputType}
          rawInput={rawInput}
          setRawInput={handleSetRawInput}
          numPartsInput={numPartsInput}
          setNumPartsInput={handleSetNumPartsInput}
          onSplit={handleSplit}
          onReset={handleReset}
          onCopyAll={handleCopyAll}
          copyAllSuccess={copyAllSuccess}
          validationError={validationError}
          warningMessage={warningMessage}
          copiedPartNumbers={copiedPartNumbers}
          onCopyPart={handleCopyPart}
        />

        {/* Results Output Section */}
        {splitResult.isSplit && (
          <ResultsSection
            result={splitResult}
            inputType={inputType}
            onCopyAll={handleCopyAll}
            copyAllSuccess={copyAllSuccess}
            copiedPartNumbers={copiedPartNumbers}
            onCopyPart={handleCopyPart}
          />
        )}
      </main>

      {/* Verification Suite Modal */}
      <TestRunnerModal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-medium text-slate-700">
            Tags & Emails Equal Splitter — 100% Client-Side & Precise Data Preservation
          </p>
          <p className="mt-1 text-slate-400">
            No items are ever lost, duplicated, or reordered.
          </p>
        </div>
      </footer>
    </div>
  );
}
