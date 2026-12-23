# How is the React render cycle different from the Sitecore request pipeline?

## Success criteria

- Use state and explain how it triggers a re-render.
- Explain the trigger, render, and commit phases.
- Update objects and arrays in state correctly.
- Use `useEffect` only to synchronize with external systems.
- Write Effects with correct dependencies and cleanup.
- Remove an unnecessary Effect.
- Handle loading and error states when fetching.

## Component state

Claude's component uses an enum to manage loading, error, and success states,
then renders conditionally based on the status.

I used three separate variables for loading, error, and success based on the API
result, with inline checks to render each state.

## React render cycle

1. An interaction triggers a render.
2. React renders the component.
3. React commits the changes to the DOM.

## Sitecore request lifecycle

The Sitecore request lifecycle works with Next.js and Sitecore processors:

1. The request reaches the Next.js page and App Router.
2. The request is resolved against the available sites in `site.json`.
3. After site resolution, middleware creates the context object and calls the
   GraphQL service to get the page layout information. The response includes
   the components bound to the page.
4. The CMS data is passed to the corresponding Next.js component based on the
   layout information. The component then renders and commits changes to the
   DOM.
