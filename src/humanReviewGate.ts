export type ReviewDecision = 'approved' | 'changes_requested' | 'rejected';

export type ReviewGateInput = {
  signalApproved: boolean;
  prdApproved: boolean;
  githubHandoffApproved: boolean;
  reviewer: string;
  decision?: ReviewDecision;
};

export type ReviewGateResult =
  | { allowed: true; reviewer: string; auditNote: string }
  | { allowed: false; reviewer: string; auditNote: string };

export function evaluateHumanReviewGate(input: ReviewGateInput): ReviewGateResult {
  if (!input.reviewer) {
    return { allowed: false, reviewer: '', auditNote: 'Blocked: human reviewer is required.' };
  }

  if (!input.signalApproved) {
    return { allowed: false, reviewer: input.reviewer, auditNote: 'Blocked: Product Signal is not human-approved.' };
  }

  if (!input.prdApproved) {
    return { allowed: false, reviewer: input.reviewer, auditNote: 'Blocked: PRD is not human-approved.' };
  }

  if (!input.githubHandoffApproved) {
    return { allowed: false, reviewer: input.reviewer, auditNote: 'Blocked: GitHub handoff is not human-approved.' };
  }

  if (input.decision !== 'approved') {
    return { allowed: false, reviewer: input.reviewer, auditNote: 'Blocked: reviewer has not approved execution.' };
  }

  return {
    allowed: true,
    reviewer: input.reviewer,
    auditNote: `Allowed: ${input.reviewer} approved sandbox GitHub execution. Merge still requires PR review.`
  };
}
