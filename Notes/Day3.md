# What is different about building UI in React compared with a Sitecore rendering?

## Success criteria

- Explain components and the component tree.
- Write JSX with expressions in curly braces confidently.
- Type props with TypeScript interfaces.
- Use conditional rendering and render lists with keys.
- Build components in plain React without an SDK.
- Break a design into a component hierarchy.

## Comparing my Teaser component with Claude's

1. The approach to implementing the component is the same as mine.
2. I missed the empty-state message, which Claude included using conditional
   rendering.
3. Claude reused the `Props` interface I had created, avoiding duplicate prop
   definitions.

## Building the same UI with Sitecore

1. Create a Sitecore rendering item for `Teaser.tsx`.
2. Map the rendering item to `Teaser.tsx` in `components.map.ts`.
3. Get the displayed content from Sitecore fields instead of a data stub.
4. Use field helpers to render fields so the component is editable in Sitecore
   CMS.
5. Keep the conditional-rendering logic the same.
