# How did writing the test first change the component you built?

## Success criteria

- Explain testing behavior rather than implementation.
- Use role-based queries first.
- Simulate user actions and handle asynchronous updates.
- Avoid common React Testing Library mistakes.
- Build components test-first.
- Test loading and error states.
- Critically assess AI-written tests.

## Reflection

After reviewing the component code and tests built so far, I see that both
components are tested for their behavior rather than their implementation.

Role-based queries are used to test the `TeaserCard` component, including its
image and heading. User actions such as toggling and liking or unliking are
tested as well.

Building the component test-first helped me think through each step and keep the
code minimal while making the tests pass.

Loading and error messages are part of the user experience, not an afterthought.
In `PageList.test.tsx`, I check that users see a loading message and an
accessible alert when something goes wrong. The hook tests also cover successful
and failed fetches.

Test-first React development gives me confidence that the experience works for
users while staying clear, accessible, and resilient to internal code changes.
