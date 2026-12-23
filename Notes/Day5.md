# What logic in your past Sitecore components would you now pull into a custom hook?

## Success criteria

- Explain the Rules of Hooks.
- Use common built-in hooks correctly.
- Explain that a custom hook shares logic, not state.
- Write custom hooks test-first.
- Test a hook with `renderHook`.
- Refactor components to use custom hooks while keeping tests green.

## Notes

Claude's component uses an enum to manage loading, error, and success states,
then renders conditionally based on the status.

I used three separate variables for loading, error, and success based on the API
result, with inline checks to render each state.

Claude's toggle covers more cases than my implementation, which stopped after
the initial value, toggle-on, and toggle-off cases.

I would use a custom hook to make GraphQL calls more generic: pass in the
required objects and get the results from a single fetch, rather than repeating
similar code for similar requirements.
