Reflection: what is different about building UI in React compared with a Sitecore rendering
Success Criteria: Explains components and the component tree, Writes JSX with expressions in curly braces confidently, Types props with TypeScript interfaces, Uses conditional rendering and lists with keys, Builds components in plain React without an SDK, Breaks a design into a component hierarchy

	1. After comparing my Teaser component with the Claude , I find the approach to implement the component is same as followed by me.
	2. However, I see I missed the empty message conditional rendering in my code which the claude covered properly.
	3.  It also, reused the existing interfaces Props I created for my component reducing duplicate Prop definitions.
	4. The difference between building the same UI with Sitecore instead of React UI is as follows:-
		a. We need to create Sitecore Rendering Item for Teaser.tsx in sitecore.
		b. Need to map the Teaser rendering item and teaser.tsx in components.map.ts.
		c. The content to be displayed will be coming from sitecore fields rather than the datastub that we use.
		d. We will be using Field Helpers to render fields so that the component is editable in Sitecore CMS.
		e. The logic to conditionally render the component would be same.