import { Part, SplitResult, DistributionSummary, TestScenarioResult } from '../types';

/**
 * Parse raw text input into clean line items.
 * Removes empty lines, trims whitespace, preserves exact order & content.
 */
export function parseInputItems(rawInput: string): string[] {
  if (!rawInput) return [];
  
  return rawInput
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Calculate distribution preview before splitting.
 */
export function calculateDistribution(
  totalItems: number,
  numParts: number
): DistributionSummary[] {
  if (totalItems <= 0 || numParts <= 0 || !Number.isFinite(numParts)) {
    return [];
  }

  const base = Math.floor(totalItems / numParts);
  const remainder = totalItems % numParts;
  const result: DistributionSummary[] = [];

  for (let i = 0; i < numParts; i++) {
    const count = base + (i < remainder ? 1 : 0);
    result.push({
      partNumber: i + 1,
      count,
    });
  }

  return result;
}

/**
 * Splits items into N equal parts.
 * Guarantees no lost items, no duplicates, and exact original order preservation.
 */
export function splitItems(items: string[], numParts: number): SplitResult {
  if (!items || items.length === 0) {
    return {
      totalItems: 0,
      requestedParts: numParts || 0,
      actualPartsCount: 0,
      parts: [],
      warning: 'Please enter some items.',
      isSplit: false,
    };
  }

  if (!numParts || numParts <= 0 || !Number.isInteger(numParts) || isNaN(numParts)) {
    return {
      totalItems: items.length,
      requestedParts: numParts || 0,
      actualPartsCount: 0,
      parts: [],
      warning: 'Please enter a valid number of parts.',
      isSplit: false,
    };
  }

  let warning: string | undefined = undefined;
  if (numParts > items.length) {
    warning = `Requested ${numParts} parts, but only ${items.length} items are available. Distributing 1 item per part for the first ${items.length} parts.`;
  }

  const parts: Part[] = [];
  const base = Math.floor(items.length / numParts);
  const remainder = items.length % numParts;
  let currentIndex = 0;

  for (let i = 0; i < numParts; i++) {
    const partSize = base + (i < remainder ? 1 : 0);
    const partItems = items.slice(currentIndex, currentIndex + partSize);
    currentIndex += partSize;

    parts.push({
      id: i + 1,
      partNumber: i + 1,
      count: partItems.length,
      items: partItems,
    });
  }

  return {
    totalItems: items.length,
    requestedParts: numParts,
    actualPartsCount: parts.length,
    parts,
    warning,
    isSplit: true,
  };
}

export const SAMPLE_TAGS = `[4E537C2CF7AECE39]
[E43F016B84C24EA2]
[6F517C227FD02B67]
[62F951B2A1C24BF9]
[399AB43988E1DACD]
[7C8427E44B70800C]
[52D51F4444193E6E]
[E00A2CE3BBB3C066]
[1D9A83F20A0B1234]
[90B238471FA2E890]
[B3C4D5E6F7A89012]
[FF11223344556677]
[8899AABBCCDDEEFF]
[0011223344556677]
[A1B2C3D4E5F67890]`;

export const SAMPLE_EMAILS = `cameronunderwood889@yahoo.com
camryn577coleman@yahoo.com
carebear0333@yahoo.com
carlbailey413@yahoo.com
catrocarmen@yahoo.com
charlottemason5825evy@yahoo.com
chasityclark@yahoo.com
cheathama1@yahoo.com
chereew444@yahoo.com
david.smith92@gmail.com
emma.watson.tech@outlook.com
frank_miller_dev@proton.me
grace.hopper.science@domain.org
henry.ford.auto@company.com
isabella.clark.design@studio.io`;

/**
 * Runs the mandatory 10 test scenarios specified in requirements #13
 */
export function runSelfTestCases(): TestScenarioResult[] {
  const tests: {
    id: number;
    name: string;
    rawInput: string;
    parts: number;
    expectedCounts: number[];
  }[] = [
    {
      id: 1,
      name: '10 items → 2 parts',
      rawInput: Array.from({ length: 10 }, (_, i) => `item_${i + 1}`).join('\n'),
      parts: 2,
      expectedCounts: [5, 5],
    },
    {
      id: 2,
      name: '10 items → 3 parts',
      rawInput: Array.from({ length: 10 }, (_, i) => `item_${i + 1}`).join('\n'),
      parts: 3,
      expectedCounts: [4, 3, 3],
    },
    {
      id: 3,
      name: '100 items → 10 parts',
      rawInput: Array.from({ length: 100 }, (_, i) => `item_${i + 1}`).join('\n'),
      parts: 10,
      expectedCounts: Array(10).fill(10),
    },
    {
      id: 4,
      name: '100 items → 15 parts',
      rawInput: Array.from({ length: 100 }, (_, i) => `item_${i + 1}`).join('\n'),
      parts: 15,
      // 100 / 15 = 6 remainder 10 -> 10 parts of 7, 5 parts of 6
      expectedCounts: [...Array(10).fill(7), ...Array(5).fill(6)],
    },
    {
      id: 5,
      name: '100 items → 30 parts',
      rawInput: Array.from({ length: 100 }, (_, i) => `item_${i + 1}`).join('\n'),
      parts: 30,
      // 100 / 30 = 3 remainder 10 -> 10 parts of 4, 20 parts of 3
      expectedCounts: [...Array(10).fill(4), ...Array(20).fill(3)],
    },
    {
      id: 6,
      name: '1 item → 1 part',
      rawInput: 'single_item_test',
      parts: 1,
      expectedCounts: [1],
    },
    {
      id: 7,
      name: 'Empty input',
      rawInput: '   \n \n   ',
      parts: 2,
      expectedCounts: [],
    },
    {
      id: 8,
      name: 'Input containing empty lines',
      rawInput: 'line1\n\n  \nline2\n\nline3\n ',
      parts: 2,
      expectedCounts: [2, 1], // 3 items -> 2 parts = [2, 1]
    },
    {
      id: 9,
      name: 'Tags with brackets',
      rawInput: '[4E537C2CF7AECE39]\n[E43F016B84C24EA2]\n[6F517C227FD02B67]\n[62F951B2A1C24BF9]',
      parts: 2,
      expectedCounts: [2, 2],
    },
    {
      id: 10,
      name: 'Email addresses',
      rawInput: 'alpha@yahoo.com\nbeta@yahoo.com\ngamma@yahoo.com\ndelta@yahoo.com\nepsilon@yahoo.com',
      parts: 2,
      expectedCounts: [3, 2],
    },
  ];

  return tests.map((tc) => {
    const parsed = parseInputItems(tc.rawInput);
    const result = splitItems(parsed, tc.parts);

    if (parsed.length === 0) {
      const passed = result.parts.length === 0 && !result.isSplit && result.warning === 'Please enter some items.';
      return {
        id: tc.id,
        name: tc.name,
        passed,
        inputDescription: `Empty or whitespace input`,
        expectedDistribution: 'Warning: Please enter some items.',
        actualDistribution: result.warning || 'No error',
        totalCheck: true,
        orderCheck: true,
        notes: 'Handled empty input gracefully with clear validation message.',
      };
    }

    const actualCounts = result.parts.map((p) => p.count);
    const countsMatch =
      actualCounts.length === tc.expectedCounts.length &&
      actualCounts.every((c, idx) => c === tc.expectedCounts[idx]);

    // Check sum
    const totalOutputItems = result.parts.reduce((sum, p) => sum + p.count, 0);
    const totalCheck = totalOutputItems === parsed.length;

    // Check exact order preservation
    const flattened = result.parts.flatMap((p) => p.items);
    const orderCheck =
      flattened.length === parsed.length &&
      flattened.every((val, idx) => val === parsed[idx]);

    const passed = countsMatch && totalCheck && orderCheck;

    return {
      id: tc.id,
      name: tc.name,
      passed,
      inputDescription: `${parsed.length} parsed items into ${tc.parts} parts`,
      expectedDistribution: tc.expectedCounts.join(', '),
      actualDistribution: actualCounts.join(', '),
      totalCheck,
      orderCheck,
      notes: passed
        ? 'All counts match expected distribution. Input items = Output items. Order strictly preserved.'
        : 'Discrepancy detected in count or ordering.',
    };
  });
}
