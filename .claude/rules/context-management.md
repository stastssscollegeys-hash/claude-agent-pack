# Context Management Guidelines

## Tool Usage Efficiency

```
1. Use Glob to find target files first
2. Use Grep to search for patterns
3. Read only the files you need
4. Use offset/limit for large files (>500 lines)
```

## Sub-Agent Best Practices

- 3+ parallel agents: use `run_in_background: true`
- After background agent completes: extract key findings only
- Never make more than 3 parallel WebSearch calls

## Context Low Prevention

- Run `/compact` when responses start getting truncated
- Don't read entire log files — use Grep to filter
- Suppress output for install commands: `npm install > /dev/null 2>&1`

## Large File Handling

| File Size | Approach |
|-----------|----------|
| < 500 lines | Read entire file |
| 500-1000 lines | Read relevant sections only |
| > 1000 lines | Use offset/limit to read in chunks |
