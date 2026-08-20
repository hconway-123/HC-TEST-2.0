import assert from 'node:assert/strict';
import test from 'node:test';
import { CommandQueueService } from '../src/commandQueue.ts';

const command = (overrides = {}) => ({
  operatorId: 'operator-1',
  robotId: 'robot-7',
  route: { from: 'A1', to: 'B2' },
  submittedAt: 1_000,
  priority: 'standard' as const,
  ...overrides
});

test('returns queue visibility for accepted commands', () => {
  const queue = new CommandQueueService();
  const result = queue.submit(command());

  assert.equal(result.status, 'queued');
  assert.equal(result.robotId, 'robot-7');
  assert.equal(result.queueDepth, 1);
  assert.equal(result.estimatedWaitMs, 500);
});

test('rejects duplicate command submissions within 10 seconds', () => {
  const queue = new CommandQueueService();

  queue.submit(command());
  const duplicate = queue.submit(command({ submittedAt: 5_000 }));

  assert.equal(duplicate.status, 'duplicate_rejected');
});

test('blocks conflicting route commands for the same robot', () => {
  const queue = new CommandQueueService();

  queue.submit(command({ operatorId: 'operator-1', route: { from: 'A1', to: 'B2' } }));
  const conflict = queue.submit(command({
    operatorId: 'operator-2',
    route: { from: 'A1', to: 'C3' },
    submittedAt: 2_000
  }));

  assert.equal(conflict.status, 'conflict_rejected');
});

test('allows supervisor priority command to bypass conflict gate', () => {
  const queue = new CommandQueueService();

  queue.submit(command({ operatorId: 'operator-1', route: { from: 'A1', to: 'B2' } }));
  const supervisor = queue.submit(command({
    operatorId: 'supervisor-1',
    priority: 'supervisor',
    route: { from: 'A1', to: 'C3' },
    submittedAt: 2_000
  }));

  assert.equal(supervisor.status, 'queued');
  assert.equal(supervisor.queueDepth, 2);
});

test('peek returns all queued commands for a robot', () => {
  const queue = new CommandQueueService();

  queue.submit(command({ operatorId: 'operator-1', submittedAt: 1_000 }));
  queue.submit(command({
    operatorId: 'operator-2',
    route: { from: 'A1', to: 'B2' },
    submittedAt: 15_000  // outside dedupe window
  }));

  const visible = queue.peek('robot-7');
  assert.equal(visible.length, 2);
});

test('dequeue removes and returns the next command for a robot', () => {
  const queue = new CommandQueueService();

  queue.submit(command({ operatorId: 'operator-1', submittedAt: 1_000 }));
  queue.submit(command({
    operatorId: 'operator-2',
    route: { from: 'A1', to: 'B2' },
    submittedAt: 15_000
  }));

  const next = queue.dequeue('robot-7');
  assert.ok(next);
  assert.equal(next.operatorId, 'operator-1');
  assert.equal(queue.depth('robot-7'), 1);
});

test('dequeue returns undefined when no commands queued for robot', () => {
  const queue = new CommandQueueService();
  const result = queue.dequeue('robot-99');
  assert.equal(result, undefined);
});
