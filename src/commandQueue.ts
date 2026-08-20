export type Route = { from: string; to: string };

export type Command = {
  operatorId: string;
  robotId: string;
  route: Route;
  submittedAt: number;
  priority?: 'standard' | 'supervisor';
};

export type QueueResult =
  | { status: 'queued'; robotId: string; queueDepth: number; estimatedWaitMs: number }
  | { status: 'duplicate_rejected'; robotId: string; reason: string }
  | { status: 'conflict_rejected'; robotId: string; reason: string };

const DEDUPE_WINDOW_MS = 10_000;

export class CommandQueueService {
  private queue: Command[] = [];
  private recent = new Map<string, number>();

  submit(command: Command): QueueResult {
    const key = this.key(command);
    const lastSubmitted = this.recent.get(key);

    if (lastSubmitted !== undefined && command.submittedAt - lastSubmitted < DEDUPE_WINDOW_MS) {
      return {
        status: 'duplicate_rejected',
        robotId: command.robotId,
        reason: 'Duplicate route command from same operator + robot was rejected within 10 seconds.'
      };
    }

    const conflict = this.queue.find(existing =>
      existing.robotId === command.robotId &&
      (existing.route.from !== command.route.from || existing.route.to !== command.route.to)
    );

    if (conflict && command.priority !== 'supervisor') {
      return {
        status: 'conflict_rejected',
        robotId: command.robotId,
        reason: `Conflicts with pending command from ${conflict.operatorId}; human/supervisor review required.`
      };
    }

    if (command.priority === 'supervisor') {
      this.queue.unshift(command);
    } else {
      this.queue.push(command);
    }

    this.recent.set(key, command.submittedAt);

    return {
      status: 'queued',
      robotId: command.robotId,
      queueDepth: this.depth(command.robotId),
      estimatedWaitMs: this.depth(command.robotId) * 500
    };
  }

  /** Returns all queued commands for a given robot (queue visibility). */
  peek(robotId: string): Command[] {
    return this.queue.filter(c => c.robotId === robotId);
  }

  /**
   * Removes and returns the next command for a robot (simulates processing).
   * Returns undefined if no commands are queued for the robot.
   */
  dequeue(robotId: string): Command | undefined {
    const idx = this.queue.findIndex(c => c.robotId === robotId);
    if (idx === -1) return undefined;
    const [command] = this.queue.splice(idx, 1);
    return command;
  }

  depth(robotId: string): number {
    return this.queue.filter(c => c.robotId === robotId).length;
  }

  private key(command: Command): string {
    return `${command.operatorId}:${command.robotId}:${command.route.from}:${command.route.to}`;
  }
}
