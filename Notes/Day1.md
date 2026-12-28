# Which XP practice will be most different from how I have worked so far?

## Success criteria

- Understand Incubyte's pod model and values in action.
- Explain the core XP practices.
- Explain the four DORA metrics.
- Have Claude Code with BEE and Learn installed and used once.
- Have a COE repository with a first commit.
- Understand the write-first-then-compare approach to AI in this COE.

## Reflection

Test-Driven Development will be the most different practice for me. It reverses
the order of work: the test comes first and shapes the design, instead of
checking code that is already written.

The hardest parts will be taking one small step at a time and not skipping the
refactor step once the test passes.

## Core XP practices

- **Test-Driven Development:** write a failing test, make it pass, then
  refactor.
- **Pair programming:** two people work on the same code and review it as they
  go.
- **Continuous integration:** merge small changes often, with automated tests
  run on each one.
- **Refactoring:** improve the design without changing the behaviour.
- **Simple design:** build only what is needed now.
- **Small releases:** deliver in small steps to get feedback early.
- **Collective code ownership:** anyone on the team can improve any part of the
  code.

## Four DORA metrics

1. **Deployment frequency:** how often we deploy to production.
2. **Lead time for changes:** how long a commit takes to reach production.
3. **Change failure rate:** the percentage of deployments that cause a failure
   in production.
4. **Time to restore service:** how long it takes to recover from a failure.

The first two measure speed and the last two measure stability.

## Write first, then compare

I write my own solution first, then ask AI for its version and compare the two.
This way I do the thinking myself and use AI to find what I missed.
