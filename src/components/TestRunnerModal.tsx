import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, ShieldCheck, Play, ArrowRight } from 'lucide-react';
import { runSelfTestCases } from '../utils/splitter';
import { TestScenarioResult } from '../types';

interface TestRunnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TestRunnerModal: React.FC<TestRunnerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [testResults, setTestResults] = useState<TestScenarioResult[]>([]);
  const [hasRun, setHasRun] = useState(false);

  if (!isOpen) return null;

  const handleRunTests = () => {
    const results = runSelfTestCases();
    setTestResults(results);
    setHasRun(true);
  };

  const allPassed = testResults.length > 0 && testResults.every((t) => t.passed);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              Algorithm Verification Suite (10 Edge Cases)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <p className="text-xs text-slate-600">
            This test suite verifies the splitting algorithm against the 10 requirement scenarios, validating that <strong className="text-slate-900">Input Items = Sum of Output Part Items</strong> and <strong className="text-slate-900">exact original order</strong> is preserved without duplicates or lost items.
          </p>

          <div className="flex items-center justify-between bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            <div>
              <p className="text-xs font-semibold text-indigo-900">
                Run Automated Tests
              </p>
              <p className="text-[11px] text-indigo-700 mt-0.5">
                Executes all 10 edge case scenarios instantly.
              </p>
            </div>
            <button
              onClick={handleRunTests}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Run 10 Tests</span>
            </button>
          </div>

          {hasRun && (
            <div className="space-y-3">
              <div
                className={`p-3 rounded-xl text-xs font-semibold flex items-center justify-between ${
                  allPassed
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                <span>
                  {allPassed
                    ? '🎉 ALL 10 TESTS PASSED PERFECTLY!'
                    : 'Some tests failed'}
                </span>
                <span>
                  {testResults.filter((t) => t.passed).length} / {testResults.length} Passed
                </span>
              </div>

              <div className="space-y-2">
                {testResults.map((test) => (
                  <div
                    key={test.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <div className="flex items-center space-x-2">
                        {test.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                        )}
                        <span className="text-slate-800">
                          {test.id}. {test.name}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          test.passed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {test.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-600 pl-6 space-y-0.5">
                      <p>
                        <strong>Input:</strong> {test.inputDescription}
                      </p>
                      <p>
                        <strong>Expected Counts:</strong> [{test.expectedDistribution}]
                      </p>
                      <p>
                        <strong>Actual Counts:</strong> [{test.actualDistribution}]
                      </p>
                      {test.notes && (
                        <p className="text-slate-500 italic mt-0.5">{test.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
