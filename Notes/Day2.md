# Where did TypeScript catch a mistake before the test did?

## Success criteria

- Write typed TypeScript with interfaces and union types.
- Follow red-green-refactor without skipping steps.
- Choose the next test using ZOMBIES.
- Complete a kata test-first with Vitest.
- Show the TDD cycle in commit history.
- Critically compare my solution with an AI-generated solution.

## Notes

Claude introduced a `describe` function to group the tests.

The solution also covered values greater than 1,000 and the boundary case of
1,000 itself. For example, adding 1,000 and 2 returns 1,002.

It added support for multiple delimiters, including `[***]\n1***2***3` and
`//[*][%]\n1*2%3`.

The calculations are split across multiple pure functions, keeping the main
testable function small.
