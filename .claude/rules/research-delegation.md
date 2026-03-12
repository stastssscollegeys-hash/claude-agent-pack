# Research Delegation Rules

## Parallel Tool Call Limit

Never make more than 3 parallel Fetch/WebSearch calls in a single batch.

When 4+ web requests are needed:
- Split into batches of 3
- OR delegate to sub-agents (preferred)

## Research Delegation Pattern

For any research task requiring 4+ web requests, use sub-agents:

```
GOOD: 3 sub-agents each doing 2-3 searches internally
BAD:  6 parallel Fetch/WebSearch calls from main context
```

### Why Sub-agents

- Sub-agents execute tool calls sequentially inside their context
- 1 failure does NOT cascade to other calls
- Results come back as summaries (saves main context tokens)

### Implementation

1. Split the research into 2-3 independent topics
2. Launch each topic as a separate sub-agent
3. Each sub-agent does its own searches internally
4. Main context synthesizes the final report
