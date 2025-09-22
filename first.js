{/**
    Next Js:
    Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for 
    additional features and optimizations. It also automatically configures lower-level tools like bundlers and compilers. You can instead focus 
    on building your product and shipping quickly.

    It is the fullstack framework. We can write frontend and backend in one folder uing the next.js. The next.js is the framework which is build over
    the React to build the websites. Here library allow to do one task, i.e library is eqaul to the tool set and framework is eqaul to the full structure.
    The Next js will provide us built-in optimisation. Next Js is integrated with App Router and React Suspense, i.e it will stream UI from the server
    instantly. It will support both server and client side rendering. It will provide built in routing (i.e file based routing). It will also provide
    built-in SEO. It will also supports the Api routes.

    Here when we install the Next js in our folder, then in our folder we will get 4 folders and 9 files. At first we will get ".next folder", the cache
    data will be stored in this folder, i.e cached version of Next js will be stored in this ".next" folder. And next we see "app folder", we will write
    the complete code in this "app" folder only. Next is "node modules" folder which contains the all dependencies code. Next is "public" folder, this
    contains the all "svg's, icons, logos, etc...". And the next file is ".gitignore", we will store the items which we won't push into github in this
    ".gitignore" file. Next is "eslint.config.mjs" file, this contains the all information about the eslinting. And next is "next-env.d.ts" file, we 
    will store the environment variables in this file. And next is "next.config.ts" this file contains the inbuilt images of next Js and we can configure
    our Next Js file according to us using this file. Next is "package.json" and "package-lock.json". Here in "package.json" we didn't have the tailwind
    becoz the Next Js will support the latest tailwind css (tailwind V5) and it will imported in "globals.css" just by writing " @import "tailwindcss" ".
    This feature is implemented by the Tailwind Css to make the life of developers easy. And we have the "postcss.config.mjs" & "README.md" & "tsconfig.json"
    files. Here we will just focus on the app folder becoz we will write the complete code there only. Here enter "rafce" to set up the intaiting code
    in the page.tsx . And here if we enter the page in url which is not exist, then Next js will show the "404 | This page could not be found" in th Ui
    automatically. 

    Here if we want to redirect to another page when we write "/about" in url, then simply create a folder named about & create a file named "page.tsx"
    like- about\page.tsx in the app folder. Here in url we just see the "/about" but actually "/about/page.tsx" will be rendered. Here we are creating
    the route segment very easily. Here we can also create the components, for this we have go out of app folder and create the new folder named "components"
    and in that folder create file like- about.tsx and start writing code, and we can bring this about component in the app folder by entering the 
    <aboutcomponent/><aboutcomponent/> . And here we will use "@/" instead of "./ or ../" to import anything.

    Validating import alias means when we use something instead of something then we will call it as alias, Here we are using "@/" instead of "./ or ../".

    Prisma:
    Prisma is a object relational mapper (omr) for node.js and ts. It will act like bridge between the database and our code. Prisma will provide
    type safety, auto compilation, and also supports multiple databases.

    Here for adding authentication in Next js we have multiple approaches like - betterAuth, NextAuth, etc... And here we also have the services like
    clerk, here we will use this "clerk" service for authentication. So to install it first go to clerk.com and then click on new application and give
    name to it and implement the stpes shown bt it.

    In Next Js we have the "layout" and "page" , in this rootlevel layout only all the pages will come like- about page, contact page, dashboard page etc...
    just like placeholder, for the react components the children is the placeholder, this children will act as a layout.

    Here in app we created the folder "(auth)" becoz this will provide us the dynamic routing i.e we can enter any name in the url while searching and
    it will return the the params and we destructure that params also like- " const Dynamicusernamepage = async({params}:{params:promise<{username:string}>}) =>{} "
    here the NextJs will return the params as a promise and in NextJs all the components will be server components and NextJs will support the file based routing.
    ex: import React from 'react
        const Dynamicusernamepage = async({params}:{params:promise<{username:string}>}) =>{ // Here this is writtten in /[username]/page.tsx so that 
        // if we enter any name also in url it will take it and we destructered that like "const {username} = await params;"" by this we can bring the 
        // data of the user also from db.
            const {username} = await params;
            return(
            <div>Dynamicusernameage: {username}</div>
            )
        }
        export default Dynamicusernamepage 
    
    But if we want to go more nested like three or four nested routes, then this [] will not work, in this case we can use the [...username] by this
    we can do the nested routing like- /username/ram/sports/games...etc, this is the benefit using [...username] and [...username] is known as the 
    "cache all dynamic segment". Here the if we use the [...username] then we have to give atleast one dynamic route (like: /username), if we don't 
    give atleast one dynamic route then it will show the 404 error if the page.tsx is not present outside(i.e outside the [...username] block), if
    outside the [...username] block have page.tsx then that page.tsx will be displayed, so to avoid this problem we will use the "optional cache all dynamic 
    segment [[...username]]" this will display the page.tsx inside the [...username] if we don't give the atleast one dynamic route also, for example
    app/shop/[[...slug]]/page.tsx will also match /shop and /shop/cloths and also /shop/cloths/tops/t-shirts , this is the benefit of using the [[...]].
    but the [...slug] won't match the /shop it only matches /shop/cloths and also /shop/cloths/tops/t-shirts. Here clerk also provides the redirecting
    urls for that also this "optional cache all dynamic segment" will be used. In the same manner [[...sign-in]] and [[...sign-up]] will work.

    for sign-in and sign-up use the clerk and for darkmode lightmode use the shadcn.com

    typescript remote procedural call (trpc): Here generally we will write the api structure for request and response, but the trpc will have the 
    functions. These functions will do the query's on the database and brings the data. These functions are called as the "remote procedural call (rpc)"
    In same way the NextJs will support the "server actions", using this we can talk with the db. Here instead of creating the api route to fetch the 
    data we will call the function by using the trpc.

    client component and server component:
    Here in NextJs we have two types of components, i.e server component & client component. Here by default all the components will be server components.
    Here we will use the server components when we have to do the directly db query & when we don't need to do any interaction & to get any data or 
    to fetch any data directly then we will use this server components. And here server components won't have the access of window object. And when we
    want to do the event calling or to do interactions or to use the hooks we will use the client components. Here the client components won't call the 
    db directly.

    avatar-placeholder.iran.liara.run ---> this is a site where we can get the avatars i.e images with no background.

    Here whenever we want to see the db then we have to enter the "npx prisma studio" in the terminal this will give us a link which takes us to the
    db, this is provided by the prisma. In our project we used Neon database. By logging into the neon website also we can see our db. 

    */}