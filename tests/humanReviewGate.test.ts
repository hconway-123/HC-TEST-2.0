import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateHumanReviewGate } from '../src/humanReviewGate.ts';

test('blocks when Product Signal lacks human approval', () => {
  const result = evaluateHumanReviewGate({
    signalApproved: false,
    prdApproved: true,
    githubHandoffApproved: true,
    reviewer: 'Hazel Conway',
    decision: 'approved'
  });

  assert.equal(result.allowed, false);
  assert.match(result.auditNote, /Product Signal/);
});

test('blocks when PRD lacks human approval', () => {
  const result = evaluateHumanReviewGate({
    signalApproved: true,
    prdApproved: false,
    githubHandoffApproved: true,
    reviewer: 'Hazel Conway',
    decision: 'approved'
  });

  assert.equal(result.allowed, false);
  assert.match(result.auditNote, /PRD/);
});

test('allows sandbox execution only after all human gates pass', () => {
  const result = evaluateHumanReviewGate({
    signalApproved: true,
    prdApproved: true,
    githubHandoffApproved: true,
    reviewer: 'Hazel Conway',
    decision: 'approved'
  });

  assert.equal(result.allowed, true);
  assert.match(result.auditNote, /Merge still requires PR review/);
});
