import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { validateInput, recordSubmission, displayCard } from './kernel.mjs';

describe('Kernel Functions', () => {
    it('should validate a valid input', () => {
        const result = validateInput('Valid input');
        assert.strictEqual(result.ok, true);
        assert.strictEqual(result.value, 'Valid input');
    });

    it('should validate an invalid input (empty string)', () => {
        const result = validateInput('');
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Input must be a non-empty string.');
    });

    it('should validate an invalid input (null)', () => {
        const result = validateInput(null);
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Input must be a non-empty string.');
    });

    it('should validate an invalid input (number)', () => {
        const result = validateInput(123);
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Input must be a non-empty string.');
    });

    it('should record a valid submission', () => {
        const result = recordSubmission('Valid input');
        assert.strictEqual(result.ok, true);
        assert.strictEqual(result.value, 'Valid input');
    });

    it('should handle a bad input in recordSubmission', () => {
        const result = recordSubmission('');
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Input must be a non-empty string.');
    });

    it('should display a card with a valid submission', () => {
        const card = displayCard('Valid input');
        assert.strictEqual(card.includes('Valid input'), true);
    });
});
