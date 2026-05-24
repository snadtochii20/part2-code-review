import test from 'node:test';
import assert from 'node:assert/strict';
import {
    calculateBalance,
    getMonthlyCategorySummary,
    Transaction
} from '../refactored/financeUtils';

const sampleTransactions: Transaction[] = [
    { type: 'income', amount: 1000, category: 'salary', date: '2026-05-10' },
    { type: 'expense', amount: 200, category: 'food', date: '2026-05-11' },
    { type: 'expense', amount: 100, category: 'transport', date: '2026-05-12' },
    { type: 'expense', amount: 50, category: 'food', date: '2026-05-15' },
    { type: 'income', amount: 300, category: 'freelance', date: '2026-06-01' }
];

test('calculateBalance returns 0 for empty array', () => {
    assert.equal(calculateBalance([]), 0);
});

test('calculateBalance returns correct balance for mixed transactions', () => {
    assert.equal(calculateBalance(sampleTransactions), 950);
});

test('calculateBalance returns negative balance for only expenses', () => {
    const data: Transaction[] = [
        { type: 'expense', amount: 100, category: 'food', date: '2026-05-10' },
        { type: 'expense', amount: 50, category: 'transport', date: '2026-05-11' }
    ];

    assert.equal(calculateBalance(data), -150);
});

test('calculateBalance throws error for negative amount', () => {
    const data: Transaction[] = [
        { type: 'income', amount: -100, category: 'salary', date: '2026-05-10' }
    ];

    assert.throws(() => calculateBalance(data), /non-negative number/);
});

test('getMonthlyCategorySummary returns empty object for empty array', () => {
    assert.deepEqual(getMonthlyCategorySummary([], 4), {});
});

test('getMonthlyCategorySummary groups values by category for May', () => {
    assert.deepEqual(getMonthlyCategorySummary(sampleTransactions, 4), {
        salary: 1000,
        food: 250,
        transport: 100
    });
});

test('getMonthlyCategorySummary returns only selected month data', () => {
    assert.deepEqual(getMonthlyCategorySummary(sampleTransactions, 5), {
        freelance: 300
    });
});

test('getMonthlyCategorySummary throws error for invalid month', () => {
    assert.throws(() => getMonthlyCategorySummary(sampleTransactions, 12), /Month must be an integer from 0 to 11/);
});

test('getMonthlyCategorySummary throws error for invalid date', () => {
    const data: Transaction[] = [
        { type: 'income', amount: 100, category: 'salary', date: 'invalid-date' }
    ];

    assert.throws(() => getMonthlyCategorySummary(data, 4), /Invalid date/);
});