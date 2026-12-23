Reflection: how did writing the test first change the component you built
Success Criteria: Explains testing behaviour versus implementation, Uses role-based queries first, Simulates user actions and handles async updates, Avoids common React Testing Library mistakes, Builds components test-first, Tests loading and error states, Judges AI-written tests critically



After reviewing the component code and tests built so far, I see the behavior is tested for both the components rather than the implementation.
Role based queries are being used in testing the TeaserCard component like the img and heading .
User actions like toggling , like unlike button are also tested.
Using the build component test-first approach, it really helped to think through each step of component building, limiting the coding to minimal coding just passing the test cases.
Loading and error messages tests are  parts of the user experience, not as afterthoughts. In `PageList.test.tsx`, I check that users see a loading message and an accessible alert when something goes wrong. The hook tests also cover successful and failed fetches.
Testing React Test-First gives me confidence that the experience works for users, while staying clear, accessible, and resilient to internal code changes.