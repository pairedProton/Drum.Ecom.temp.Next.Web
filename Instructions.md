Instructions to any AI:
1. Every section must be divided in gsap and markup component as gsap is client side component. Also while creating markup component, use MaxWidth as a main wrapper.
2. If the markup component has any event tag like button then it must be separated so that it won't effect the server side markup component.
3. Assets of every section is kept on assets folder with same section name.
4. For tailwind css value, try to use xs, sm, lg, xl, 2xl, etc. not custom px. Also try to use color value instead of custom color.
5. Follow the proper project folder and name convention pattern.
6. In gsap component, never use useRef. And only use useGsap not useEffect or useLayoutEffect.
7. Whenever adding any id to any tag, name it unique as per section name.
8. Whenever figma design or any screenshot image pasted to generate code, always create exact same as per that 100%.
9. Always create section with responsiveness to desktop, tab and mobile.
10. Always rememeber Header and Footer is already created and don't change anything there.
11. Use Server Components (SSR) by default for all pages and components. Only create Client Components ("use client") when client-side interactivity is required (e.g., event handlers, state management, effects, browser APIs, or hooks like useState, useEffect, etc.). Keep all interactive logic isolated in separate Client Components while the parent and surrounding layout remain Server Components whenever possible.
12. Use breakpoints xl for desktop, md for tab and normally goes for rest small devices.
