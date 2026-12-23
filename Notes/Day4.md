Reflection: how is the React render cycle different from the Sitecore request pipeline
Success Criteria: Uses state and explains how it triggers a re-render, Explains trigger render and commit, Updates objects and arrays in state correctly, Uses useEffect only to sync with external systems, Writes Effects with correct dependencies and cleanup, Removes an unnecessary Effect, Handles loading and error states when fetching


Component created by Claude uses Enum to manage loading , error and success states. Hence using it to conditionally render on the basis of status.
I used three different variables to set the states of loading , error and success on the basis of Api result and  used inline if checks for rendering loading, error or success scenario.
React Lifecycle works in 3 steps:-
    a. Trigger a render on the basis of any interaction
	b. React renders the component
	c. React commits the changes to the DOM.
		
Sitecore Request lifecycle, works in combination with next js and sitecore processesors:-
		a. First the request comes to the next js page and app router
		b. The request is resolved against the sites available in site. Json
		c. After site resolution, a middleware create the context object and calls GQL service to get the Layout info for the page and returns the component binded on the page.
		d. On the basis of layout info the cms data is passed and mapped to the component file in next js and then render of the component and commit of changes to DOM occour.
