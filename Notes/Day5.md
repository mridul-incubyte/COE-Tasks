Reflection: what logic in your past Sitecore components would you now pull into a custom hook
Success Criteria: Explains the rules of hooks, Uses the common built-in hooks correctly, Explains what a custom hook is and that it shares logic not state, Writes custom hooks test-first, Tests a hook with renderHook, Refactors components to use custom hooks with tests green


Component created by Claude uses Enum to manage loading , error and success states. Hence using it to conditionally render on the basis of status.
I used three different variables to set the states of loading , error and success on the basis of Api result and  used inline if checks for rendering loading, error or success scenario.
Claude covers more cases for toggle as compared to my code as I stopped after intiial value , toggle on and toggle off case.
I would use the custom hook to make the calls to GraphQl more generic. Passing the objects and getting the results from a single fetch instead of multiple duplicate codes for similar requirement.