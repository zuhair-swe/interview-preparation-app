// Seed data for the Interview Prep App - FULL question bank
// 300 questions: 10 categories x 30 questions each
// Each category: 10 Easy + 10 Medium + 10 Hard
// Each answer is short and simple, written the way you would say it in an interview.
//
// How to use: copy this file into SERVER/ (replace the old
// questions-seed-data.js), then run: npm run seed   (from SERVER/)

const questions = [
  // ---------- Batch 1 (already in the app) ----------
  // JavaScript: 10 questions (5 Easy, 5 Medium)
  // React: 10 questions (6 Easy, 4 Medium)
  {
    question: "What is the difference between var, let and const?",
    answer: "var is the old way to declare a variable. It has function scope and it can be re-declared and re-assigned, which causes bugs. let and const have block scope, which means they only exist inside the { } block where they are written. let can be re-assigned but not re-declared in the same scope. const cannot be re-assigned at all, so we use it for values that should not change. In modern code we mostly use const, and let only when the value really needs to change.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["variables", "scope"]
  },
  {
    question: "What is a closure in JavaScript?",
    answer: "A closure is when a function remembers the variables from the place where it was created, even after that outer function has finished running. For example, if an outer function has a variable called count and returns an inner function that uses count, the inner function still has access to count. This is useful for keeping private data, like a counter that only one function can change. Closures are used a lot in React too, for example inside event handlers and useEffect.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["functions", "scope"]
  },
  {
    question: "What is hoisting in JavaScript?",
    answer: "Hoisting means that JavaScript moves declarations to the top of their scope before the code runs. So a function declared with the function keyword can be called before the line where it is written. Variables declared with var are also hoisted, but only the declaration, not the value, so they are undefined until the line runs. Variables declared with let and const are hoisted too, but they cannot be used before their line — that period is called the temporal dead zone. In practice, we just declare variables at the top and avoid the confusion.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["variables", "basics"]
  },
  {
    question: "What is the difference between == and === in JavaScript?",
    answer: "Both compare two values, but == does type conversion first and === does not. For example, 5 == '5' is true because == converts the string '5' to the number 5 before comparing. But 5 === '5' is false because a number and a string are different types. Because == can give surprising results, we almost always use === in real code. It is stricter and easier to predict.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["operators", "basics"]
  },
  {
    question: "What is the event loop in JavaScript?",
    answer: "JavaScript runs on a single thread, which means it does one thing at a time. The event loop is the system that lets it handle slow work, like timers or fetching data, without freezing the page. When we call setTimeout or fetch, that work goes to the browser in the background, and when it finishes, its callback goes into a queue. The event loop keeps checking: if the main call stack is empty, it takes the next callback from the queue and runs it. That is why the page stays responsive while data is loading.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["async", "event loop"]
  },
  {
    question: "What is a Promise in JavaScript?",
    answer: "A Promise is an object that represents a value that is not ready yet, like data coming from an API. A Promise can be pending, fulfilled with a value, or rejected with an error. We handle the result with .then() for success and .catch() for errors. The newer and cleaner way is async/await: we mark a function as async, then use await to wait for the Promise, and try/catch to handle errors. In my projects I use async/await with axios to call APIs.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["async", "promises"]
  },
  {
    question: "What is the difference between map() and forEach()?",
    answer: "Both loop over every item in an array, but map() returns a new array with the changed items, while forEach() returns nothing. So we use map() when we want to transform data, for example turning a list of users into a list of names. We use forEach() only when we want to do something with each item, like logging it, and do not need a new array. In React, map() is the one we use to render lists of components.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["arrays", "methods"]
  },
  {
    question: "What does 'this' mean in JavaScript?",
    answer: "The word 'this' refers to the object that is running the current code, and its value depends on how the function is called. In a normal object method, 'this' is the object itself. In a plain function, 'this' is undefined in strict mode, or the global object otherwise. Arrow functions are different: they do not have their own 'this', they use the 'this' from the place where they were written. That is why arrow functions are handy inside React components and callbacks.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["functions", "basics"]
  },
  {
    question: "What is destructuring in JavaScript?",
    answer: "Destructuring is a short way to take values out of an object or an array and put them into variables. For example, instead of writing const name = user.name, we can write const { name } = user. It works for arrays too: const [first, second] = list. It makes the code shorter and easier to read. In React we use it all the time, for example const { useState } = React, or function Card({ title }) to take props straight from the function arguments.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["syntax", "basics"]
  },
  {
    question: "What is the difference between the spread operator and the rest operator?",
    answer: "They both use three dots (...), but they do opposite jobs. The spread operator spreads items out: [...oldList, newItem] copies an array and adds an item, and {...user, age: 25} copies an object and changes one field. The rest operator gathers items together: in function sum(...numbers), it collects all the arguments into one array. In React we use spread a lot to update state without changing the old object, which is important because React state should never be changed directly.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["syntax", "arrays", "objects"]
  }
,
  {
    question: "What is React and why do developers use it?",
    answer: "React is a JavaScript library for building user interfaces, made by Meta. It lets us build a page from small reusable pieces called components, like a Navbar, a Card, or a Button. When data changes, React updates only the part of the page that needs it, instead of reloading the whole page, which makes apps fast. It also has a big community, so there are many ready-made tools and answers available. I use React for my portfolio, my LMS project, and this interview prep app.",
    category: "React",
    difficulty: "Easy",
    tags: ["basics", "components"]
  },
  {
    question: "What is the difference between functional components and class components?",
    answer: "Both are ways to write a React component, but functional components are simple JavaScript functions that return JSX, while class components are classes that extend React.Component. Class components were the old way, and they used lifecycle methods like componentDidMount and this.setState. Functional components with Hooks, like useState and useEffect, can now do everything class components can do, with less code. Today almost all new React code uses functional components, and that is what I use in my projects.",
    category: "React",
    difficulty: "Easy",
    tags: ["components", "hooks"]
  },
  {
    question: "What are props in React?",
    answer: "Props are how a parent component passes data down to a child component. They work like function arguments: the parent writes <Card title='My Project' />, and the child reads props.title. Props are read-only, which means the child should never change them — if the child needs to change something, the parent passes a function as a prop instead. Props make components reusable, because the same Card component can show different data every time it is used.",
    category: "React",
    difficulty: "Easy",
    tags: ["components", "props"]
  },
  {
    question: "What is state in React, and how does useState work?",
    answer: "State is data that belongs to a component and can change over time, like the text in an input field or whether a menu is open. When state changes, React re-renders the component with the new value. The useState Hook gives us two things: the current value and a function to update it, for example const [count, setCount] = useState(0). We must always update state with the setter function, never by changing the variable directly, because only the setter tells React to re-render.",
    category: "React",
    difficulty: "Easy",
    tags: ["hooks", "state"]
  },
  {
    question: "What is useEffect and when do you use it?",
    answer: "useEffect is a Hook that runs side effects — work that happens outside the normal rendering, like fetching data from an API, setting a timer, or saving to localStorage. It takes a function and a dependency array. With an empty array [], it runs only once when the component first shows, which is how we load data on page open. With values in the array, like [userId], it runs again whenever one of those values changes. The function can also return a cleanup function, which React runs when the component is removed, for example to clear a timer.",
    category: "React",
    difficulty: "Medium",
    tags: ["hooks", "effects"]
  },
  {
    question: "What is the virtual DOM in React?",
    answer: "The virtual DOM is a lightweight copy of the real page that React keeps in memory. When state changes, React first updates this copy, then compares it with the previous copy to find exactly what changed. After that it updates only those small parts in the real browser page, instead of rebuilding everything. This process is called reconciliation, and it is why React apps feel fast even with a lot of data on screen. We do not work with the virtual DOM directly — React handles it for us.",
    category: "React",
    difficulty: "Medium",
    tags: ["basics", "rendering"]
  },
  {
    question: "What is the difference between controlled and uncontrolled components?",
    answer: "A controlled component is a form input whose value is stored in React state. We set value={name} and update it with onChange, so React always knows what the user typed. An uncontrolled component keeps its own value in the DOM, and we read it only when needed, usually with a ref. Controlled components are the normal choice because they let us validate the input as the user types and reset the form easily. In my portfolio contact form I use controlled inputs for name, email and message.",
    category: "React",
    difficulty: "Medium",
    tags: ["forms", "state"]
  },
  {
    question: "Why do we need keys when rendering lists in React?",
    answer: "When we render a list with map(), React needs a key on each item so it can tell the items apart. The key should be a stable and unique value, like a database id, not the array index. If the list changes — an item is added, removed, or reordered — React uses the keys to update only the items that actually changed, instead of re-rendering the whole list. Using the index as a key can cause bugs, because the index of an item changes when items before it are removed.",
    category: "React",
    difficulty: "Easy",
    tags: ["lists", "rendering"]
  },
  {
    question: "What is prop drilling, and how do you avoid it?",
    answer: "Prop drilling is when data has to be passed through many components that do not need it, just to reach a deep child component. For example, the App passes a user to Header, Header passes it to Navbar, and Navbar passes it to Avatar. It makes the code messy and hard to change. The clean fix is React Context: we create a context at the top, and any component below can read the value directly without the middle components passing it along. Context is best for data many components need, like the logged-in user or the theme. For small cases, passing props is still fine.",
    category: "React",
    difficulty: "Medium",
    tags: ["props", "context", "state"]
  },
  {
    question: "What is conditional rendering in React?",
    answer: "Conditional rendering means showing different parts of the page depending on a condition. The simplest way is the && operator: {isLoggedIn && <Dashboard />} shows the dashboard only when the user is logged in. For two options we use a ternary: {isAdmin ? <AdminPanel /> : <UserPage />}. We also use it for loading states, like showing 'Loading...' while data is fetched and the real content after it arrives. It keeps the code short and the page only shows what the user should see.",
    category: "React",
    difficulty: "Easy",
    tags: ["rendering", "basics"]
  }
,
  // ---------- JavaScript (new) ----------
  // 20 new questions (5 Easy, 5 Medium, 10 Hard)
  {
    question: "What are the data types in JavaScript?",
    answer: "JavaScript has eight main data types. The primitive types are string, number, bigint, boolean, undefined, symbol, and null. The eighth type is object, which includes arrays, functions, and plain objects. You can check a value's type with the typeof operator. For example, typeof 'hello' gives 'string' and typeof 42 gives 'number'.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["basics", "types"]
  },
  {
    question: "What is the difference between null and undefined?",
    answer: "Undefined means a variable has been declared but no value has been given to it yet. Null means a variable has been deliberately set to an empty value. For example, let name; gives undefined, while let name = null; means we chose to leave it empty on purpose. Both are falsy values, but they mean different things. In practice I use null when I want to show that something is intentionally empty.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["basics", "null", "undefined"]
  },
  {
    question: "What are template literals and why are they useful?",
    answer: "Template literals are strings written with backticks instead of normal quotes. They let you put variables and expressions directly inside a string using ${}. For example, `Hello ${name}` is much easier to read than 'Hello ' + name. They also support multi-line strings without using \\n. I use them a lot for building messages, URLs, and JSX text.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["strings", "es6"]
  },
  {
    question: "What are truthy and falsy values in JavaScript?",
    answer: "In JavaScript every value is either truthy or falsy when it is used in a condition. The falsy values are false, 0, an empty string, null, undefined, and NaN. Everything else is truthy, including non-empty strings, non-zero numbers, empty arrays, and empty objects. This is useful for short checks like if (user) before using a value. But it can be tricky because an empty array is truthy even though it has no items.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["basics", "conditions"]
  },
  {
    question: "What is short-circuit evaluation with && and ||?",
    answer: "Short-circuiting means JavaScript stops evaluating && or || as soon as the result is already decided. With &&, if the first value is falsy, the second value is never checked. With ||, if the first value is truthy, the second value is skipped. A common use is const name = userInput || 'Guest', which gives a default value when the input is empty. Another common use is user && user.name, which safely reads a property only when user exists.",
    category: "JavaScript",
    difficulty: "Easy",
    tags: ["operators", "logic"]
  },
  {
    question: "What are arrow functions and how are they different from regular functions?",
    answer: "Arrow functions are a shorter way to write functions, like const add = (a, b) => a + b. The biggest difference is that they do not have their own this value and instead use the this from the surrounding code. This makes them very useful inside callbacks like map and setTimeout. They also do not have their own arguments object. I mostly use arrow functions for short callbacks and regular functions for methods and constructors.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["functions", "es6", "this"]
  },
  {
    question: "What does the filter method do?",
    answer: "The filter method creates a new array containing only the items that pass a test. You give it a callback function that returns true or false for each item. For example, numbers.filter(n => n > 10) keeps only the numbers bigger than 10. The original array is not changed. I use filter a lot for searching, showing only active users, or removing an item from a list.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["arrays", "methods"]
  },
  {
    question: "What does the reduce method do?",
    answer: "The reduce method turns an array into a single value by going through each item one by one. You give it a callback with an accumulator and the current item, plus a starting value. For example, prices.reduce((total, price) => total + price, 0) adds up all the prices. It is useful for sums, totals, averages, and grouping items. It looks tricky at first, but once you understand the accumulator it becomes very handy.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["arrays", "methods"]
  },
  {
    question: "What does the find method do?",
    answer: "The find method returns the first item in an array that matches a condition. You pass a callback that returns true or false, and find stops as soon as it finds a match. For example, users.find(user => user.id === 5) returns the user with id 5. If no item matches, it returns undefined. I use it when I need one specific item, like looking up a product or a user by id.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["arrays", "methods"]
  },
  {
    question: "What is JSON and how do JSON.parse and JSON.stringify work?",
    answer: "JSON is a text format for storing and sharing data, and it looks like a JavaScript object. JSON.stringify turns a JavaScript object into a JSON string so it can be sent to a server or saved in localStorage. JSON.parse turns a JSON string back into a JavaScript object so we can use it in our code. One thing to remember is that JSON does not support functions, undefined, or dates as real dates. I use these two methods in almost every project when I work with APIs.",
    category: "JavaScript",
    difficulty: "Medium",
    tags: ["json", "data"]
  },
  {
    question: "What is a callback and what is callback hell?",
    answer: "A callback is a function that you pass into another function so it can be called later, usually when some work finishes. For example, you pass a callback to setTimeout or to an API call, and it runs after the waiting is done. Callback hell happens when many callbacks are nested inside each other and the code becomes hard to read. It often looks like a pyramid of indented functions. Today I avoid callback hell by using Promises and async/await, which keep the code flat and readable.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["async", "callbacks"]
  },
  {
    question: "What is async/await and how does it work?",
    answer: "Async/await is a cleaner way to write asynchronous code in JavaScript. When you mark a function with async, it always returns a Promise. Inside it, you can use await to pause the function until a Promise finishes, like waiting for data from an API. The code then looks like normal step-by-step code instead of nested callbacks. Under the hood it still uses Promises, and the event loop runs other work while we wait. I use async/await for almost all API calls and database work.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["async", "promises"]
  },
  {
    question: "How do you handle errors with try/catch in async code?",
    answer: "You handle errors in async code with try and catch blocks around the await calls. If an awaited Promise rejects, the code jumps straight to the catch block. In the catch block I usually log the error and show a friendly message to the user, like 'Something went wrong, please try again'. I also use a finally block when I need to stop a loading spinner whether the request worked or failed. It is important to always handle rejections, because an unhandled rejection can crash the app or leave the user staring at a spinner.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["async", "errors"]
  },
  {
    question: "How do you fetch data from an API using fetch?",
    answer: "To fetch data from an API I use the fetch function with the URL, which returns a Promise. I await the response and then call response.json() to turn the body into a JavaScript object. I always check response.ok first, because fetch only rejects on network errors and not on HTTP errors like 404. Then I wrap the whole thing in try/catch so network failures are handled. In a React app I usually do this inside a useEffect and store the result in state. Axios is a popular library that does the same job with a simpler API, but fetch is built into the browser so I use it by default.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["api", "fetch", "async"]
  },
  {
    question: "What is localStorage and when would you use it?",
    answer: "LocalStorage is a small storage built into the browser that lets you save data as strings. It is useful for things like a login token, a theme choice, or a shopping cart that should stay after the page is refreshed. You save data with localStorage.setItem and read it back with localStorage.getItem. The data stays until you delete it, unlike sessionStorage, which is cleared when the tab closes. One thing to remember is that it only stores strings, so I use JSON.stringify and JSON.parse for objects. I would never store passwords or sensitive data there because any script on the page can read it.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["browser", "storage"]
  },
  {
    question: "What is the prototype chain in JavaScript?",
    answer: "Every object in JavaScript has a hidden link to another object called its prototype. When you read a property and the object does not have it, JavaScript looks at its prototype, then at that prototype's prototype, and so on. This chain of lookups is called the prototype chain. It is how inheritance works in JavaScript: many objects share the same methods through their prototype instead of each one having its own copy. For example, all arrays share methods like map and filter through Array.prototype. The chain ends at Object.prototype, and after that the lookup returns undefined.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["prototypes", "objects"]
  },
  {
    question: "What are classes in JavaScript?",
    answer: "Classes are a cleaner syntax for creating objects that share the same shape and behaviour. You define a class with a constructor that sets up the object's properties, and methods that all instances share through the prototype. For example, a User class can have a constructor that sets name and email, plus a greet method. You create an instance with the new keyword, like new User('Ali', 'ali@mail.com'). Classes also support extends for inheritance, so a child class can reuse and add to a parent class. One thing to watch is that methods lose their this value when they are passed as callbacks, so I sometimes use bind or an arrow function to fix it.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["classes", "oop"]
  },
  {
    question: "What are ES modules and how do import and export work?",
    answer: "ES modules let you split your code into separate files and share code between them. You export functions, variables, or classes from one file using the export keyword. Then you import them in another file with import, like import { add } from './math.js'. A file can also have one default export, which you can import with any name you like. Modules run in strict mode by default, so common mistakes like using an undeclared variable throw errors early. This keeps large projects organised, because each file has one clear job and only shares what it needs to.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["modules", "es6"]
  },
  {
    question: "What is the difference between a shallow copy and a deep copy?",
    answer: "A shallow copy copies only the top level of an object, while the nested objects are still shared by reference. For example, with the spread operator the copy looks separate, but changing a nested object inside the copy also changes the original. A deep copy copies everything, including all nested objects, so the two objects are fully independent. I make a deep copy with structuredClone, or with JSON.parse(JSON.stringify(obj)) for simple plain data. In React I mostly use shallow copies with spread for updating state, because it is fast and simple. A deep copy is safer when I need to change nested data without touching the original, and once nothing references the old object it can be garbage collected.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["objects", "copy"]
  },
  {
    question: "What are debounce and throttle?",
    answer: "Debounce and throttle are techniques for controlling how often a function runs. Debounce waits until the user stops doing something, like typing, and then runs the function once after a short delay. It is perfect for search inputs, because we only call the API after the user finishes typing. Throttle is different: it runs the function at most once in a fixed time period, no matter how often the event fires. It is useful for scroll and resize events that can fire hundreds of times per second. Both techniques make the app faster and reduce unnecessary work, and I usually write them as small helper functions or use a library version.",
    category: "JavaScript",
    difficulty: "Hard",
    tags: ["performance", "functions"]
  }
,
  // ---------- React (new) ----------
  // 20 new questions (4 Easy, 6 Medium, 10 Hard)
  {
    question: "What is JSX?",
    answer: "JSX is a syntax that lets you write HTML-like code inside JavaScript. It looks like HTML, but you can put JavaScript expressions inside curly braces, like {name}. Under the hood, Babel turns JSX into React.createElement calls that create React elements. JSX makes components easy to read because the structure and the logic live in the same file. One rule is that JSX must return a single root element, so I often wrap things in a div or a fragment.",
    category: "React",
    difficulty: "Easy",
    tags: ["jsx", "basics"]
  },
  {
    question: "What is the children prop in React?",
    answer: "The children prop is a special prop that holds whatever you put between a component's opening and closing tags. For example, in <Card> Hello </Card>, the text Hello becomes props.children inside Card. This lets me build reusable wrapper components like cards, modals, and layouts that can hold any content. I often use children together with component composition to keep components small and flexible. It is one of the simplest ways to make a component reusable.",
    category: "React",
    difficulty: "Easy",
    tags: ["props", "composition"]
  },
  {
    question: "What are fragments in React?",
    answer: "A fragment is a way to group multiple elements without adding an extra div to the page. You write it as <></> or <React.Fragment>. It is useful when a component needs to return two or more elements side by side, because JSX needs a single parent. Fragments keep the HTML clean and avoid breaking layouts that do not expect an extra wrapper div. If I need to add a key to a group of elements, I use the full <React.Fragment key={id}> form, because the short form does not accept keys.",
    category: "React",
    difficulty: "Easy",
    tags: ["jsx", "fragments"]
  },
  {
    question: "What does lifting state up mean in React?",
    answer: "Lifting state up means moving state from a child component into their closest common parent. The parent then owns the state and passes it down to the children as props, along with a function to update it. This is useful when two or more components need to share the same data, like a search input and a list that filters by it. It keeps the data in one place so the components always stay in sync. If the state has to travel through many levels, I consider using context instead.",
    category: "React",
    difficulty: "Easy",
    tags: ["state", "props"]
  },
  {
    question: "What is useRef and when would you use it?",
    answer: "useRef gives you a mutable object with a .current property that stays the same across renders. It is mainly used to access a DOM element directly, for example to focus an input with inputRef.current.focus(). It is also useful for storing a value that should not cause a re-render when it changes, like a timer id. Changing a ref does not re-render the component, which is the big difference from state. I use refs for DOM access, timers, and keeping the previous value of something.",
    category: "React",
    difficulty: "Medium",
    tags: ["hooks", "refs"]
  },
  {
    question: "What is the difference between refs and state in React?",
    answer: "State is for data that should be shown on the screen, because changing state re-renders the component. Refs are for values that do not need to be shown, because changing a ref does not cause a re-render. For example, I keep a form input value in state so the screen updates as the user types, but I keep a timer id in a ref because the screen does not need to know about it. Another difference is that refs can be read and changed during an event or effect without triggering extra renders. A simple rule I follow is: if the UI needs to react to the change, use state; if not, use a ref.",
    category: "React",
    difficulty: "Medium",
    tags: ["hooks", "state", "refs"]
  },
  {
    question: "How do you handle forms in React?",
    answer: "In React I usually handle forms with controlled inputs, where the input value comes from state and every change updates that state through onChange. This gives me full control, so I can validate the input as the user types and disable the submit button when the form is not valid. On submit I prevent the default page refresh with event.preventDefault() and then send the data to the API. React wraps browser events in synthetic events, which work the same way in every browser, so onChange and onSubmit behave consistently. For very long forms, an uncontrolled form with refs can be simpler, but controlled inputs are my default choice.",
    category: "React",
    difficulty: "Medium",
    tags: ["forms", "state"]
  },
  {
    question: "What is the standard pattern for fetching data in React?",
    answer: "The standard pattern for fetching data in React is to use useEffect with an empty dependency array so the request runs once after the component mounts. Inside the effect I call an async function that fetches the data, and I store the result in state with useState. I also keep loading and error states so I can show a spinner while waiting and a message if the request fails. It is good practice to cancel or ignore the request if the component unmounts before the data arrives. For bigger apps I would use a library like React Query, but this useEffect pattern is enough for most small projects.",
    category: "React",
    difficulty: "Medium",
    tags: ["data-fetching", "hooks"]
  },
  {
    question: "What are the basics of React Router?",
    answer: "React Router is the standard library for adding multiple pages to a React app. You wrap the app in a BrowserRouter, define routes with Routes and Route, and link between pages with the Link component. Each route maps a URL path to a component, like <Route path='/about' element={<About />} />. Links change the URL without reloading the whole page, which keeps the app fast. I also use useParams to read values from the URL, like a product id, and useNavigate to move the user to another page after an action like login.",
    category: "React",
    difficulty: "Medium",
    tags: ["routing", "navigation"]
  },
  {
    question: "What is useContext and when would you use it?",
    answer: "useContext lets a component read a value from React context without passing props through every level. First you create a context and wrap part of the app in its Provider with a value, like the current user or the theme. Then any child component can read that value with useContext(MyContext). It is best for data that many components need, such as auth state, theme, or language. For data that only one or two components need, plain props are simpler and clearer. I avoid putting fast-changing values in context, because every consumer re-renders when the value changes.",
    category: "React",
    difficulty: "Medium",
    tags: ["hooks", "context"]
  },
  {
    question: "What is useMemo and when should you use it?",
    answer: "useMemo is a hook that caches the result of an expensive calculation and only recalculates it when its dependencies change. For example, if I filter a huge list, I can wrap that work in useMemo so it does not run again on every render. It takes a function and a dependency array, just like useEffect. But it is not magic: for cheap calculations, useMemo adds more work than it saves, so I only use it where I can see a real slowdown. This kind of caching is called memoization, and the same idea is used in plain JavaScript to remember the results of slow functions.",
    category: "React",
    difficulty: "Hard",
    tags: ["hooks", "performance"]
  },
  {
    question: "What is useCallback and how is it different from useMemo?",
    answer: "useCallback is a hook that caches a function itself so the same function reference is kept between renders. It is useful when I pass a callback to a child component wrapped in React.memo, because a new function reference on every render would break the memoization. It looks a lot like useMemo, but the difference is simple: useMemo caches a value, while useCallback caches a function. I do not wrap every function in useCallback, because it adds extra code for no benefit in most cases. I only use it when a child re-renders too often or when the function is a dependency of a useEffect.",
    category: "React",
    difficulty: "Hard",
    tags: ["hooks", "performance"]
  },
  {
    question: "What is useReducer and when is it better than useState?",
    answer: "useReducer is a hook for managing state that has complex updates or many related values. Instead of many useState calls, you keep all the state in one object and update it through a reducer function that handles actions like { type: 'add', item }. The reducer takes the current state and an action, and returns the new state without changing the old one. This pattern is the same idea behind Redux, and it makes the update logic easy to test. I use useReducer for forms with many fields, shopping carts, or anything where one action changes several pieces of state at once. For simple state like a toggle or a text input, useState is still the better choice.",
    category: "React",
    difficulty: "Hard",
    tags: ["hooks", "state"]
  },
  {
    question: "What are custom hooks in React?",
    answer: "A custom hook is a function that starts with 'use' and reuses stateful logic between components. For example, I can write a useFetch hook that handles loading, data, and error states, and then use it in any component that needs to load data. Inside a custom hook I can use other hooks like useState and useEffect, but I cannot call hooks inside loops or conditions. Custom hooks are now the preferred way to share logic in React, and they have mostly replaced older patterns like higher-order components and render props. They keep components small because the logic lives in one place and the component only uses the result.",
    category: "React",
    difficulty: "Hard",
    tags: ["hooks", "reuse"]
  },
  {
    question: "What are portals in React?",
    answer: "A portal lets you render a component's output into a different part of the DOM than its parent component. You use ReactDOM.createPortal(children, document.getElementById('modal-root')) to place it somewhere else on the page. This is very useful for modals, dropdowns, and tooltips that need to sit above everything else and escape a parent with overflow hidden. Even though the output is placed elsewhere in the DOM, the component still behaves like a normal child for events and context. I use portals whenever a modal or popup is getting clipped or hidden by its parent container.",
    category: "React",
    difficulty: "Hard",
    tags: ["portals", "dom"]
  },
  {
    question: "What are error boundaries in React?",
    answer: "An error boundary is a class component that catches JavaScript errors in its child components during rendering. When an error happens, it shows a fallback UI like 'Something went wrong' instead of crashing the whole app. You write it with the static getDerivedStateFromError method and componentDidCatch for logging the error. Error boundaries only catch errors during rendering, in lifecycle methods, and in constructors, not in event handlers or async code. I wrap risky parts of the app, like a new feature section, in an error boundary so one broken part does not take down the entire page.",
    category: "React",
    difficulty: "Hard",
    tags: ["errors", "class-components"]
  },
  {
    question: "How does lazy loading with React.lazy and Suspense work?",
    answer: "Lazy loading means loading a component only when it is actually needed, instead of including it in the first bundle. With React.lazy, I import a component dynamically, like const Profile = lazy(() => import('./Profile')). Then I wrap it in a Suspense component with a fallback, like a loading spinner, that shows while the code is downloading. This makes the first page load faster because the browser downloads less JavaScript at the start. It is best for large pages or routes the user may never visit, like an admin panel. I use it on routes first, because that usually gives the biggest speed improvement.",
    category: "React",
    difficulty: "Hard",
    tags: ["performance", "lazy-loading"]
  },
  {
    question: "What is React.memo and how does it help performance?",
    answer: "React.memo is a higher-order component that skips re-rendering a component when its props have not changed. It compares the old props with the new props, and if they are the same it reuses the last rendered output. This helps when a parent re-renders often but the child does not need to update. It works best with simple props like strings and numbers, because objects and functions get a new reference on every render. That is why I often combine it with useCallback for function props. I do not wrap every component in memo, because the comparison itself costs time and most components are cheap to render.",
    category: "React",
    difficulty: "Hard",
    tags: ["performance", "memo"]
  },
  {
    question: "What is the difference between useEffect and useLayoutEffect?",
    answer: "Both hooks run after React updates the DOM, but useEffect runs after the browser has painted the screen, while useLayoutEffect runs before the paint. That makes useLayoutEffect useful when I need to measure an element or change the layout before the user sees it, so there is no visible flicker. For most work, like fetching data or setting up a subscription, useEffect is the right choice. React's StrictMode can run effects twice in development to help find bugs, which is why effects should be safe to run more than once. A simple rule I follow is: use useEffect by default, and only switch to useLayoutEffect when I can see a flicker problem.",
    category: "React",
    difficulty: "Hard",
    tags: ["hooks", "effects"]
  },
  {
    question: "What is reconciliation and how does React update the DOM?",
    answer: "Reconciliation is the process React uses to figure out what changed between two renders. React keeps a virtual DOM, which is a lightweight copy of the real DOM, and compares the new version with the old one. It then updates only the parts of the real DOM that actually changed, instead of rebuilding the whole page. To make this comparison fast, React assumes that elements of different types are completely different, and it uses keys to match list items between renders. React also batches state updates together, so several setState calls in one event handler cause only one re-render. Understanding this helps me write faster components, because I know that cheap renders are fine and that keys and stable props really matter.",
    category: "React",
    difficulty: "Hard",
    tags: ["rendering", "internals"]
  }
,
  // ---------- Node.js (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "How would you explain Node.js to someone who has never used it?",
    answer: "Node.js is a runtime that lets you run JavaScript outside the browser, on the server. It is built on the V8 engine, which is the same engine Chrome uses. With Node.js, I can build APIs, connect to a database, and handle requests from the frontend. The best part is that I can use one language, JavaScript, for both frontend and backend. That makes full-stack development much simpler for me.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["node", "runtime", "basics"]
  },
  {
    question: "What is the purpose of npm and how do you use it in a project?",
    answer: "npm is the package manager for Node.js, and it lets me install libraries that other developers have already written. For example, I can install Express for routing or Mongoose for MongoDB with one command. It also keeps a record of every package in package.json, so anyone can install the same versions later. I use npm install to add packages and npm run to run scripts I define. It saves a lot of time because I do not have to build everything from scratch.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["npm", "packages"]
  },
  {
    question: "What information does package.json keep about a project?",
    answer: "package.json is the main configuration file of a Node.js project. It stores the project name, version, and description, and it lists all the dependencies the project needs. It also has a scripts section where I can define shortcuts like start or dev. When someone clones the project, they run npm install and it reads package.json to install everything. It also records the exact versions in package-lock.json so the project behaves the same everywhere.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["package.json", "npm"]
  },
  {
    question: "How do you create a simple route in Express that returns data?",
    answer: "In Express, I use app.get with a path and a callback function that has request and response objects. Inside the callback, I use res.json to send data back to the client as JSON. For example, a GET route on /users can return a list of users from the database. Express makes routing very simple because each route is just a method, a path, and a handler. I can also add POST, PUT, and DELETE routes the same way for different actions.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["express", "routing"]
  },
  {
    question: "What is the difference between a route parameter and a query string?",
    answer: "A route parameter is part of the URL path itself, like /users/123, where 123 is the user id. A query string comes after a question mark, like /users?role=admin, and it is used for optional filters or search. I read route parameters from req.params and query values from req.query. Route parameters are best when the value identifies one specific resource. Query strings are best for filtering, sorting, or searching a list.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["express", "routing"]
  },
  {
    question: "How does Express know how to read JSON data sent in a request body?",
    answer: "Express does not read JSON bodies by default, so I add the express.json() middleware to my app. This middleware parses the incoming JSON and puts the result on req.body. After that, my route handlers can read fields like req.body.email directly. If the client sends invalid JSON, the middleware will return an error. This is one of the first things I set up in any Express project.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["express", "middleware"]
  },
  {
    question: "What does the response object do in an Express route?",
    answer: "The response object, usually called res, is how the server sends data back to the client. I can use res.json to send JSON, res.send to send text or HTML, and res.status to set the HTTP status code. I can also set headers or cookies on the response before sending it. Every request must get exactly one response, otherwise the client keeps waiting. It is a simple but very important part of every route handler.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["express", "response"]
  },
  {
    question: "How do you send the correct HTTP status code from an API?",
    answer: "I use res.status with the right code before sending the response, like res.status(201).json for a newly created resource. Common codes are 200 for success, 201 for created, 400 for bad input, 401 for unauthorized, 404 for not found, and 500 for server errors. Using the right status code helps the frontend understand what happened without reading the message. I always pair the code with a clear JSON message so the client knows what went wrong or right.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["api", "status-codes"]
  },
  {
    question: "What is the role of the .env file in a Node project?",
    answer: "The .env file stores secret values like database URLs, JWT secrets, and API keys outside the code. I read these values in my code using process.env, so the code itself never contains the real secrets. This keeps sensitive data safe and lets the same code run in different environments with different values. I never push the .env file to GitHub, and I share an example file instead so others know which values are needed.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["env", "config"]
  },
  {
    question: "How do you serve static files like images from an Express server?",
    answer: "I use the built-in express.static middleware and point it to a folder, like app.use(express.static('public')). Any file inside that folder, such as an image or CSS file, becomes available through a URL. For example, public/logo.png can be opened at /logo.png in the browser. This is useful for serving uploaded images or a simple frontend. For a full React app in production, I can serve the built files the same way.",
    category: "Node.js",
    difficulty: "Easy",
    tags: ["express", "static-files"]
  },
  {
    question: "How do you write a custom middleware function in Express?",
    answer: "A middleware function has three parameters: req, res, and next. It runs before the route handler, and it can read or change the request, log something, or check a condition. If everything is fine, it calls next() to pass control to the next middleware or the route. If there is a problem, it can send a response directly, like a 401 error for an unauthenticated user. I register middleware with app.use so it runs for the routes I choose.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["express", "middleware"]
  },
  {
    question: "How does error-handling middleware work in Express?",
    answer: "Error-handling middleware is a special function with four parameters: err, req, res, and next. Express calls it automatically when an error is passed to next(err) or thrown in a route. I place it after all my routes so it catches errors from anywhere in the app. Inside it, I log the error and send a clean JSON response with the right status code. This keeps the server from crashing and gives the client a clear error message instead of a broken page.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["express", "error-handling"]
  },
  {
    question: "How do you protect a route with JWT authentication?",
    answer: "First, the user logs in and the server checks their email and password. If the credentials are correct, the server creates a JWT token with the jsonwebtoken library and sends it back. The frontend stores the token and sends it in the Authorization header on every protected request. A middleware on the server verifies the token, and if it is valid, it lets the request continue to the route. If the token is missing or expired, the middleware returns a 401 error.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["jwt", "auth"]
  },
  {
    question: "Why do we hash passwords with bcrypt instead of storing them directly?",
    answer: "If passwords are stored as plain text, anyone who gets access to the database can read every password. bcrypt converts a password into a long random-looking hash that cannot be turned back into the original password. When a user logs in, bcrypt hashes the password they typed and compares it with the stored hash. bcrypt also adds a salt, which is random data mixed into the hash, so two users with the same password get different hashes. This is a basic but very important security practice.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["bcrypt", "security"]
  },
  {
    question: "What problem does CORS solve and how do you enable it in Express?",
    answer: "Browsers block requests from one origin to another by default, and this is called the same-origin policy. For example, a React app on localhost:5173 cannot call an API on localhost:5000 unless the API allows it. CORS is a way for the server to say which origins are allowed to make requests. In Express, I use the cors package as middleware and set the allowed origin to my frontend URL. This keeps the API safe while still letting my own frontend use it.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["cors", "security"]
  },
  {
    question: "How do you connect a Node app to MongoDB using Mongoose?",
    answer: "I install Mongoose and call mongoose.connect with my MongoDB connection string, which I keep in the .env file. Mongoose then manages the connection and lets me define schemas and models for my data. A schema describes the shape of a document, like a user with name, email, and password fields. A model is built from the schema and gives me methods like find, create, and update. I also listen for connection errors so the app can report a problem instead of failing silently.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["mongoose", "mongodb"]
  },
  {
    question: "How do streams help when working with large files in Node?",
    answer: "A stream reads or writes data in small chunks instead of loading the whole file into memory at once. This matters for large files, like a video or a big CSV, because loading everything could use too much memory. I can use fs.createReadStream to read a file piece by piece and pipe it to a response. The data flows through as it is read, so the server stays fast and responsive. Streams are one of the reasons Node.js handles large data efficiently.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["streams", "filesystem"]
  },
  {
    question: "What is the EventEmitter and when would you use it?",
    answer: "EventEmitter is a built-in Node.js class that lets different parts of code communicate through events. One part emits an event with a name, and another part listens for that name and runs a function when it happens. For example, I could emit a userRegistered event after signup, and a listener could send a welcome email. This keeps the code loosely connected because the signup code does not need to know about the email code. It is a simple pattern that Node.js itself uses in many places.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["events", "eventemitter"]
  },
  {
    question: "How do you validate user input before saving it to the database?",
    answer: "I validate input on the server before I trust it, because the client can send anything. I check that required fields exist, that the email has a valid format, and that values like age are in a sensible range. I can do this with a library like express-validator or with simple checks in the route. If the input is invalid, I return a 400 response with a clear message about what is wrong. Validation also happens in the Mongoose schema as a second layer of protection.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["validation", "api"]
  },
  {
    question: "How do you send an email from a Node app using Nodemailer?",
    answer: "Nodemailer is a library that lets a Node.js app send emails through an SMTP service like Gmail. I create a transporter with the service settings, including the host, port, and login details from my .env file. Then I call sendMail with the sender, receiver, subject, and message body. This is useful for welcome emails, password resets, or contact form replies. I always keep the email password in environment variables and never write it in the code.",
    category: "Node.js",
    difficulty: "Medium",
    tags: ["nodemailer", "email"]
  },
  {
    question: "How does the event loop let Node handle many requests at once?",
    answer: "Node.js runs JavaScript on a single thread, but it uses the event loop to avoid waiting for slow tasks. When a request needs something slow, like a database query or reading a file, Node starts that task and moves on to the next request. When the slow task finishes, its callback is placed in a queue and the event loop runs it. This way the server never sits idle waiting for one request. That is why Node.js is good for APIs that handle many small requests at the same time.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["event-loop", "async"]
  },
  {
    question: "What is the difference between CommonJS and ES modules in Node?",
    answer: "CommonJS is the older module system in Node, and it uses require to load a module and module.exports to share code. ES modules are the newer standard, and they use import and export statements. ES modules are loaded asynchronously and work the same way in the browser and in Node. CommonJS loads modules synchronously, which is fine for a server but less flexible. In a new project, I prefer ES modules because they are the modern standard, but I need to know both because older code uses CommonJS.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["modules", "commonjs", "esm"]
  },
  {
    question: "What is libuv and what does it do inside Node.js?",
    answer: "libuv is the C library that Node.js uses to handle work that JavaScript cannot do alone. It provides the event loop and a thread pool for tasks like reading files or doing DNS lookups. When JavaScript asks for a slow task, libuv runs it in the background and tells the event loop when it is done. This is how Node stays non-blocking even though JavaScript itself runs on one thread. As a developer, I do not use libuv directly, but understanding it helps me explain why Node is fast for I/O work.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["libuv", "event-loop"]
  },
  {
    question: "How does clustering improve a Node server?",
    answer: "A normal Node.js app runs on one CPU core because JavaScript is single-threaded. Clustering lets me start one worker process per CPU core, and they all share the same server port. Incoming requests are spread across the workers, so the server can handle more traffic. If one worker crashes, the others keep running and the master process can start a replacement. I would use the built-in cluster module for this, and it is a simple way to use all the power of a multi-core machine.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["clustering", "performance"]
  },
  {
    question: "How do you handle errors in async Express routes so the server does not crash?",
    answer: "An async route returns a promise, and if that promise rejects without a catch, Express will not handle it by default. I wrap my async code in a try-catch block and pass any error to next(err) so the error middleware can handle it. A cleaner way is to write a small wrapper function that catches errors from async handlers automatically. Either way, the error ends up in one central error middleware that sends a proper response. This pattern keeps the server stable and the error handling consistent across all routes.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["express", "error-handling", "async"]
  },
  {
    question: "What are buffers and why does Node need them?",
    answer: "A buffer is a chunk of raw binary data stored in memory, and Node uses it for data that is not plain text. When Node reads a file or receives data from a network, the data arrives as bytes, and a buffer holds those bytes. I can convert a buffer to a string with toString, or create one from a string with Buffer.from. Buffers are important for working with images, videos, and file uploads, where the data is binary. Most of the time streams use buffers behind the scenes, so I rarely work with them directly.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["buffers", "binary"]
  },
  {
    question: "How do you upload files safely with Multer?",
    answer: "Multer is a middleware that handles multipart form data, which is how browsers send files. I configure it with a storage location, a file size limit, and a file filter that only accepts safe types like images. The uploaded file is saved to a folder, and its details are available on req.file in my route. I never trust the original filename directly, so I generate a unique name to avoid overwriting files. I also store only the file path in the database, not the file itself.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["multer", "uploads"]
  },
  {
    question: "How would you add rate limiting to an API?",
    answer: "Rate limiting controls how many requests one client can make in a certain time, like 100 requests per 15 minutes. I use the express-rate-limit package as middleware on my routes, especially login and signup routes. If a client sends too many requests, the middleware returns a 429 status code instead of running the route. This protects the API from abuse and from brute force login attempts. I can set different limits for different routes depending on how sensitive they are.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["security", "rate-limiting"]
  },
  {
    question: "How do you run a scheduled task with a cron job in Node?",
    answer: "I use the node-cron package to run code on a schedule, like every day at midnight or every hour. I write a cron expression that describes when the task should run, and pass a function that does the work. A common use is sending reminder emails, cleaning up old data, or generating a daily report. The job runs inside the Node process, so the server must stay running for it to work. For important tasks, I log the result so I can check whether the job ran successfully.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["cron", "scheduling"]
  },
  {
    question: "When would you use a child process in Node?",
    answer: "A child process lets Node run another program or a heavy task outside the main JavaScript thread. I would use it for work that blocks the event loop, like processing a large image or running a shell command. The child_process module has methods like exec for short commands and spawn for long-running tasks with streaming output. The main process keeps handling requests while the child process works in the background. This is useful, but I would not use it for normal database or API work, which is already non-blocking.",
    category: "Node.js",
    difficulty: "Hard",
    tags: ["child-process", "performance"]
  }
,
  // ---------- HTML (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What is semantic HTML and why is it used?",
    answer: "Semantic HTML means using tags that describe the meaning of the content, like header, nav, main, article, section, and footer. It makes the page easier to read for developers and easier to understand for search engines and screen readers. It also helps with accessibility because assistive tools can find the main content and navigation quickly. I use semantic tags instead of using div tags for everything.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["semantic", "html5", "accessibility"]
  },
  {
    question: "What is the difference between block and inline elements?",
    answer: "A block element starts on a new line and takes the full width available, like div, p, h1, and section. An inline element stays in the same line and only takes as much width as its content needs, like span, a, strong, and img. Block elements can contain other block and inline elements, while inline elements usually contain only text or other inline elements. I choose the right type based on how the content should flow on the page.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["block", "inline", "elements"]
  },
  {
    question: "What is the difference between div and span?",
    answer: "A div is a block-level container that is used to group larger sections of content and layout parts of a page. A span is an inline container that is used to group a small piece of text or content inside a line. I use div for layout sections and span when I want to style or target a few words inside a paragraph. Both have no meaning on their own, so I use them mainly for styling and structure.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["div", "span", "elements"]
  },
  {
    question: "What is the doctype in HTML?",
    answer: "The doctype is the first line in an HTML document and it tells the browser which version of HTML the page uses. In HTML5 it is written as a simple doctype declaration for HTML. Without it, the browser may switch to quirks mode and render the page in an old and unpredictable way. I always add it at the top of every HTML file.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["doctype", "html5", "basics"]
  },
  {
    question: "What are heading tags and how should they be used?",
    answer: "Heading tags go from h1 to h6, with h1 being the most important and h6 the least important. I use only one h1 per page for the main title, then use h2 for main sections and h3 for subsections in order. Headings should follow a logical order and should not be skipped just for styling. They help users scan the page and help search engines understand the page structure.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["headings", "structure", "seo"]
  },
  {
    question: "What is the difference between ordered and unordered lists?",
    answer: "An unordered list uses the ul tag and shows bullet points, so it is used when the order of items does not matter. An ordered list uses the ol tag and shows numbers, so it is used when the order matters, like steps in a process. Both use li tags for each list item. I also use lists for navigation menus because they give a clear structure to a group of links.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["lists", "ul", "ol"]
  },
  {
    question: "How do you create a link in HTML?",
    answer: "I create a link with the anchor tag and the href attribute, which holds the address the link should open. The text between the opening and closing anchor tags is the clickable text the user sees. I use a relative path for pages inside the same website and a full URL for external websites. I also add the title attribute when extra information about the link is helpful.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["links", "anchor", "href"]
  },
  {
    question: "What is the alt attribute in an image tag and why is it important?",
    answer: "The alt attribute provides alternative text that describes an image. It is shown when the image fails to load and it is read by screen readers for users who cannot see the image. It also helps search engines understand what the image is about. I always write short and clear alt text, and I leave it empty only for purely decorative images.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["images", "alt", "accessibility"]
  },
  {
    question: "What are forms and inputs in HTML?",
    answer: "A form is used to collect information from a user, like a name, email, or password, and send it to a server. Inside a form I use input tags with different types, such as text, email, password, number, checkbox, and radio. Each input should have a name attribute so its value can be identified when the form is submitted. I also use the required attribute and the right input type so the browser can do basic validation.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["forms", "inputs", "basics"]
  },
  {
    question: "What are meta tags used for?",
    answer: "Meta tags sit inside the head section and provide information about the page that is not shown directly to the user. I use the charset meta tag to set the character encoding and the viewport meta tag to make the page responsive on mobile devices. I also use the description meta tag to give search engines a short summary of the page. These tags help with rendering, responsiveness, and search results.",
    category: "HTML",
    difficulty: "Easy",
    tags: ["meta", "head", "seo"]
  },
  {
    question: "What is a label in HTML and why should inputs have one?",
    answer: "A label describes what an input field is for, like Name or Email, and I connect it to the input using the for attribute and the input id. This helps all users understand the form, and clicking the label also focuses the related input. Labels are very important for accessibility because screen readers announce the label when the user reaches the field. I always use a label instead of relying only on placeholder text.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["forms", "label", "accessibility"]
  },
  {
    question: "What is the difference between an HTML element and an HTML attribute?",
    answer: "An element is a complete part of the page made from an opening tag, content, and a closing tag, like a paragraph or a heading. An attribute gives extra information about an element and is written inside the opening tag as a name and value pair, like class, id, src, or href. For example, in an image element, src and alt are attributes that tell the browser which image to load and how to describe it. Elements define the structure, while attributes change how an element behaves or looks.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["elements", "attributes", "basics"]
  },
  {
    question: "When should you use a table in HTML?",
    answer: "I use a table only for real tabular data, like a list of students with names, marks, and grades. I use the table tag with thead for the header, tbody for the main rows, and th for header cells so the data is clear and accessible. I do not use tables for page layout because that makes the code hard to maintain and bad for screen readers. For layout I use CSS Flexbox or Grid instead.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["tables", "data", "structure"]
  },
  {
    question: "What is the difference between a button and an input of type submit?",
    answer: "Both can submit a form, but a button element is more flexible because it can contain text, icons, or other HTML inside it. An input of type submit only shows plain text from its value attribute and cannot contain other elements. I usually use the button element because it is easier to style and read. I also set its type clearly, like submit, button, or reset, so it does not submit a form by accident.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["button", "forms", "submit"]
  },
  {
    question: "What are select and textarea elements used for?",
    answer: "A select element creates a dropdown list, and each choice inside it is an option element. It is useful when the user must choose one value from a fixed list, like a country or a course. A textarea creates a larger multi-line text box for longer answers, like a message or comment. I use input for short single-line answers and textarea when the user needs more space to write.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["forms", "select", "textarea"]
  },
  {
    question: "What is the difference between the head and body sections in HTML?",
    answer: "The head section contains information about the page that is not displayed directly, like the title, meta tags, links to CSS files, and script files. The body section contains everything the user actually sees, like headings, text, images, forms, and buttons. I keep settings and links in the head and all visible content in the body. This separation keeps the page organised and easier to maintain.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["head", "body", "structure"]
  },
  {
    question: "What are HTML entities and when do you use them?",
    answer: "HTML entities are special codes that let me show characters that have a special meaning in HTML or are hard to type on a keyboard. For example, I use entities to show the less-than sign, greater-than sign, ampersand, and copyright symbol without the browser treating them as code. They are also useful for showing symbols and non-breaking spaces. I use them when I need to display reserved characters as normal text.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["entities", "characters", "basics"]
  },
  {
    question: "What are HTML comments and why are they useful?",
    answer: "An HTML comment is a note inside the code that the browser ignores and does not show on the page. I use comments to explain a section of code, mark where a part starts and ends, or leave a reminder for myself or other developers. They help make the code easier to read and maintain, especially in larger files. I keep comments short and I do not put sensitive information in them because anyone can see them in the page source.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["comments", "readability", "basics"]
  },
  {
    question: "What are the nesting rules in HTML?",
    answer: "Nesting means placing one element inside another, and the inner element must be closed before the outer element is closed. Block elements can usually contain inline elements and other block elements, but inline elements should not contain block elements. Some elements, like p, cannot contain other block elements, and some elements, like img and input, have no closing tag. I follow these rules so the browser renders the page correctly and the HTML stays valid.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["nesting", "structure", "validation"]
  },
  {
    question: "What are fieldset and legend used for in a form?",
    answer: "A fieldset groups related inputs together inside a form, like personal details or address details. A legend gives that group a title, so the user can see what the grouped fields are about. This makes long forms easier to read and also helps screen reader users understand the form structure. I use fieldset and legend when a form has several clear groups of fields.",
    category: "HTML",
    difficulty: "Medium",
    tags: ["forms", "fieldset", "legend"]
  },
  {
    question: "What is an iframe and when should you use it?",
    answer: "An iframe embeds another web page inside the current page, like a map, a video, or another website. I use it when I need to show external content without leaving my page. I always set a title on the iframe for accessibility and I use the sandbox attribute when I want to limit what the embedded page can do. I avoid using iframes for main content because they can hurt performance, SEO, and accessibility if overused.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["iframe", "embed", "security"]
  },
  {
    question: "How do video and audio elements work in HTML5?",
    answer: "The video and audio elements let me play media directly in the browser without a plugin. I use the src attribute or source elements to provide the media file, and I can offer more than one format so the browser can pick one it supports. The controls attribute shows the play, pause, and volume controls, and I can add autoplay, loop, and muted when needed. I also add fallback text and captions or transcripts so the content is accessible to more users.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["video", "audio", "html5"]
  },
  {
    question: "What is ARIA and how does it help accessibility?",
    answer: "ARIA stands for Accessible Rich Internet Applications, and it adds extra information to HTML so screen readers can understand interactive elements better. I use ARIA roles and attributes like aria-label, aria-expanded, and aria-hidden when plain HTML alone does not explain what an element does. For example, I can label a button that only has an icon so a screen reader user knows its purpose. I use native HTML first and add ARIA only when it is really needed, because wrong ARIA can make accessibility worse.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["aria", "accessibility", "html5"]
  },
  {
    question: "What are the basic SEO practices in HTML?",
    answer: "For basic SEO I use one clear h1, logical headings, and a useful title tag that describes the page. I write a short meta description, use descriptive alt text for images, and use clean and meaningful URLs. I also set the lang attribute on the html tag so search engines and screen readers know the page language. Semantic HTML helps too, because it makes the page structure clear to search engines.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["seo", "meta", "semantic"]
  },
  {
    question: "What new elements did HTML5 introduce?",
    answer: "HTML5 added semantic elements like header, footer, nav, main, article, section, and aside, which describe the structure of a page more clearly. It also added form inputs like email, date, and number, plus media elements like video and audio, and the canvas element for drawing with JavaScript. These new elements reduce the need for extra divs and plugins. I use them to write cleaner and more meaningful HTML.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["html5", "semantic", "elements"]
  },
  {
    question: "What are data attributes in HTML?",
    answer: "Data attributes let me store extra custom information on an HTML element using names that start with data, like data-user-id or data-price. I can read and update them easily with JavaScript through the dataset property. They are useful for keeping small values close to the element they belong to, instead of hiding them in the code. I use them only for data the page needs, not for styling, because classes and CSS are better for that.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["data-attributes", "javascript", "html5"]
  },
  {
    question: "Why is HTML validation important and how do you check it?",
    answer: "HTML validation checks whether my code follows the HTML rules, like closing tags correctly and using elements in the right places. Valid HTML helps browsers render the page the same way and makes it easier for screen readers and search engines to understand it. I check my pages with the W3C validator and fix the errors it reports. I also keep my code clean and consistent so validation errors are less likely.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["validation", "standards", "quality"]
  },
  {
    question: "What is progressive enhancement in web development?",
    answer: "Progressive enhancement means building a basic version of a page that works for everyone first, then adding better styling and features for browsers that support them. I start with clean HTML that works without CSS or JavaScript, then add CSS for design and JavaScript for interactivity. This way the main content is still usable even if a feature fails or an older browser is used. It makes the website more reliable and accessible for all users.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["progressive-enhancement", "accessibility", "basics"]
  },
  {
    question: "What is the difference between web storage and cookies?",
    answer: "Web storage, like localStorage and sessionStorage, stores data in the browser using JavaScript and can hold more data than cookies. LocalStorage keeps data until it is cleared, while sessionStorage keeps data only until the browser tab is closed. Cookies are small pieces of data that are sent to the server with every request, which is useful for login sessions but adds extra traffic. I use web storage for client-side data and cookies when the server needs to read the data.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["web-storage", "cookies", "browser"]
  },
  {
    question: "What is the difference between canvas and SVG?",
    answer: "Canvas is an HTML element that lets JavaScript draw pixels on a bitmap, which is good for games, charts, and animations with many moving parts. SVG is a vector format based on XML, so its shapes stay sharp at any size and each shape is a separate element in the page. I use canvas when I need fast drawing and frequent updates, and SVG when I need crisp icons, diagrams, or shapes I can style and interact with. SVG is also easier for accessibility because its elements can have titles and descriptions.",
    category: "HTML",
    difficulty: "Hard",
    tags: ["canvas", "svg", "graphics"]
  }
,
  // ---------- CSS (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What is the CSS box model?",
    answer: "The box model describes how every element is made of four parts: content, padding, border, and margin. Content is the actual text or image, padding is the space inside the border, border is the edge around the padding, and margin is the space outside the border. By default the width I set only applies to the content, so padding and border make the element bigger. I often use box-sizing border-box so the width includes padding and border, which makes layout easier to control.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["box-model", "layout", "basics"]
  },
  {
    question: "What is the difference between display block, inline, inline-block, and none?",
    answer: "Display block makes an element start on a new line, take full width, and accept width, height, and margins on all sides. Display inline keeps the element in the same line and does not accept width, height, or vertical margins. Display inline-block keeps the element in the same line like inline, but it does accept width, height, and margins like a block element. Display none hides the element completely and removes it from the layout, so it takes no space.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["display", "layout", "basics"]
  },
  {
    question: "What are CSS selectors and what are the common types?",
    answer: "A selector tells the browser which HTML elements a CSS rule should apply to. The common types are element selectors like p, class selectors like dot-card, id selectors like hash-header, and universal selectors like star. I can also combine selectors, use descendant selectors, and target elements by attribute. I mostly use class selectors because they are reusable and easy to maintain.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["selectors", "basics", "styling"]
  },
  {
    question: "What is Flexbox and when do you use it?",
    answer: "Flexbox is a CSS layout method for arranging items in a row or a column inside a flexible container. I make an element a flex container with display flex, then I can control the direction, spacing, and alignment of its items. It is very useful for navigation bars, cards in a row, and centering content. I use Flexbox when I need a simple one-dimensional layout, and Grid when I need rows and columns together.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["flexbox", "layout", "css"]
  },
  {
    question: "What is CSS Grid and when do you use it?",
    answer: "CSS Grid is a layout system that lets me arrange items in rows and columns at the same time. I make an element a grid container with display grid and define the columns and rows with grid-template-columns and grid-template-rows. It is very useful for full page layouts, dashboards, and photo galleries. I use Grid when I need a two-dimensional layout, and Flexbox when I only need one row or one column.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["grid", "layout", "css"]
  },
  {
    question: "What are media queries in CSS?",
    answer: "A media query lets me apply different CSS rules based on the device or screen size, like a phone, tablet, or desktop. I usually write a rule that checks the screen width, for example when the width is less than 768 pixels, and then I change the layout inside that block. This is the main tool for responsive design because the same page can look good on different devices. I test my media queries by resizing the browser and checking the layout at each size.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["media-queries", "responsive", "css"]
  },
  {
    question: "What is the difference between px, em, rem, percent, vh, and vw units?",
    answer: "Px is a fixed pixel size that does not change with the parent or screen. Em is relative to the font size of the parent element, while rem is relative to the font size of the root html element. Percent is relative to the parent element size, vh is relative to the viewport height, and vw is relative to the viewport width. I use rem for font sizes, percent for flexible widths, and vh or vw when I need a size based on the screen.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["units", "responsive", "basics"]
  },
  {
    question: "What is the difference between margin and padding?",
    answer: "Padding is the space inside an element, between its content and its border. Margin is the space outside an element, between its border and other elements. I use padding when I want more space inside a button or card, and margin when I want space between two separate elements. Both help me control spacing, but they affect the layout in different ways.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["margin", "padding", "box-model"]
  },
  {
    question: "How do you center an element in CSS?",
    answer: "For text I use text-align center on the parent, and for a block element I set a width and use margin auto on the left and right. For both horizontal and vertical centering I often use Flexbox by setting display flex, justify-content center, and align-items center on the parent. With Grid I can use place-items center on the parent. I choose the method based on the layout, but Flexbox is the one I use most often.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["centering", "flexbox", "layout"]
  },
  {
    question: "What are pseudo-classes in CSS?",
    answer: "A pseudo-class is a keyword that targets an element in a special state, and it is written with a single colon. Common examples are hover for when the mouse is over an element, focus for when an input is selected, and first-child for the first child of a parent. I use them to add hover effects, style form fields, and target specific items without adding extra classes. They help me write cleaner CSS because I do not need JavaScript for simple state changes.",
    category: "CSS",
    difficulty: "Easy",
    tags: ["pseudo-classes", "selectors", "css"]
  },
  {
    question: "What is the difference between position relative, absolute, fixed, and sticky?",
    answer: "Relative positions an element relative to its normal place, and it still takes up space in the layout. Absolute removes the element from the normal flow and positions it relative to its nearest positioned ancestor. Fixed also removes the element from the flow, but it stays in the same place on the screen even when the page scrolls. Sticky acts like relative until the user scrolls to a point, then it sticks in place like fixed, which is useful for headers.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["position", "layout", "css"]
  },
  {
    question: "What is CSS specificity?",
    answer: "Specificity is the rule the browser uses to decide which CSS style wins when two rules target the same element. Inline styles have the highest priority, then id selectors, then class selectors, and then element selectors have the lowest priority. If two rules have the same specificity, the one written later in the CSS wins. I try to keep specificity low by using classes, so my styles are easier to override and maintain.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["specificity", "cascade", "css"]
  },
  {
    question: "What is the CSS cascade?",
    answer: "The cascade is the set of rules the browser follows to decide which style applies when several rules target the same element. It looks at the origin of the styles, the specificity of each selector, and the order the rules appear in the file. Important declarations can override normal ones, but I avoid using them because they make the code hard to debug. I keep my CSS organised and use simple selectors so the cascade stays predictable.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["cascade", "specificity", "css"]
  },
  {
    question: "What are pseudo-elements in CSS?",
    answer: "A pseudo-element targets a specific part of an element, and it is written with two colons. Common examples are before and after, which let me add content before or after an element without changing the HTML. I also use first-letter to style the first letter of a paragraph and placeholder to style placeholder text in inputs. Pseudo-elements help me add small design details while keeping the HTML clean.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["pseudo-elements", "selectors", "css"]
  },
  {
    question: "What is margin collapsing in CSS?",
    answer: "Margin collapsing happens when the vertical margins of two elements touch each other and combine into one margin instead of adding together. The browser uses the larger of the two margins, not the sum. This often happens between a parent and its first child or between two stacked block elements. I handle it by using padding on the parent, adding a border, or using Flexbox or Grid, which do not collapse margins in the same way.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["margin", "collapsing", "layout"]
  },
  {
    question: "What is z-index and how does it work?",
    answer: "Z-index controls the stacking order of elements that overlap each other, so a higher z-index appears on top of a lower one. It only works on positioned elements, which means elements with position relative, absolute, fixed, or sticky. I use z-index for dropdown menus, modals, and tooltips that must appear above other content. I keep z-index values small and organised, because very large or random values make the stacking order hard to debug.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["z-index", "stacking", "position"]
  },
  {
    question: "What is the overflow property in CSS?",
    answer: "Overflow controls what happens when content is bigger than its container. With visible the extra content shows outside the box, with hidden it is cut off, with scroll it always shows scrollbars, and with auto it shows scrollbars only when needed. I use overflow hidden to clip extra content and overflow auto for scrollable areas like a long list. I check the result carefully because hidden content can be hard for users to reach.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["overflow", "layout", "css"]
  },
  {
    question: "What is responsive design?",
    answer: "Responsive design means a website adapts its layout to different screen sizes, so it looks good on a phone, tablet, and desktop. I build it with flexible layouts like Flexbox and Grid, relative units like percent and rem, flexible images, and media queries. I test the design at several screen widths and fix any layout that breaks or overflows. The goal is one website that works well on every device without a separate mobile version.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["responsive", "media-queries", "layout"]
  },
  {
    question: "What is mobile-first design in CSS?",
    answer: "Mobile-first means I write the base CSS for small mobile screens first, then I add media queries for larger screens. This keeps the mobile layout simple and fast, and I only add extra columns or spacing when there is more screen space. It also helps me focus on the most important content first. I use min-width media queries for this approach, so the design grows step by step from mobile to desktop.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["mobile-first", "responsive", "css"]
  },
  {
    question: "What are CSS variables, also called custom properties?",
    answer: "CSS variables let me store a value once and reuse it in many places, like a main colour or a font size. I define them with two dashes, like dash-dash-main-color, usually on the root element, and I use them with the var function. If I change the value in one place, it updates everywhere it is used. This makes theming and maintenance much easier, and I can even change them with JavaScript for features like dark mode.",
    category: "CSS",
    difficulty: "Medium",
    tags: ["variables", "custom-properties", "theming"]
  },
  {
    question: "How do you calculate CSS specificity?",
    answer: "I calculate specificity by counting the selectors in four groups: inline styles, ids, classes and attributes, and elements. An inline style beats everything, one id beats any number of classes, and classes beat element selectors. For example, one id plus one class is stronger than two classes alone. If two rules have the same specificity, the later rule in the stylesheet wins, so I keep my selectors simple to avoid unexpected results.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["specificity", "cascade", "css"]
  },
  {
    question: "What is a stacking context in CSS?",
    answer: "A stacking context is a group of elements that are stacked together, and elements inside one context cannot be compared directly with elements in another context. A new stacking context is created by properties like position with z-index, opacity less than one, and transform. This is why a child with a very high z-index can still appear below an element in a different stacking context. I debug stacking problems by checking which parent creates a new context, not just the z-index values.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["stacking", "z-index", "position"]
  },
  {
    question: "What is a containing block in CSS?",
    answer: "A containing block is the box that an element uses as a reference for its position and percentage sizes. For most elements it is the content box of the nearest block-level parent, and for an absolutely positioned element it is the nearest positioned ancestor. If no ancestor is positioned, the initial containing block is used, which is usually the viewport. I set position relative on a parent when I want an absolute child to be placed inside that parent.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["containing-block", "position", "layout"]
  },
  {
    question: "How does Grid auto-placement work?",
    answer: "Grid auto-placement is how the browser places items that I have not given an exact row or column. By default it fills the grid row by row, putting each item in the next free cell. I can change this with grid-auto-flow, for example to fill by column instead of by row, and I can control the size of automatic rows and columns with grid-auto-rows and grid-auto-columns. I use auto-placement for galleries and cards where I do not need to place every item by hand.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["grid", "auto-placement", "layout"]
  },
  {
    question: "How does Flexbox alignment work inside a flex container?",
    answer: "In Flexbox the main axis is the direction items flow in, and the cross axis is the other direction. I use justify-content to align items along the main axis and align-items to align them along the cross axis. Each item can also grow or shrink with flex-grow, flex-shrink, and flex-basis, which control how free space is shared. I use align-self when one item needs different alignment from the rest, and I test with different content sizes to make sure the layout stays stable.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["flexbox", "alignment", "layout"]
  },
  {
    question: "What is the difference between transitions, animations, and transforms in CSS?",
    answer: "A transition changes a property smoothly from one value to another when a state changes, like a colour change on hover. An animation uses keyframes to run a series of steps, and it can loop or run on its own without a state change. A transform changes the shape or position of an element, like rotating, scaling, or moving it, and it is often combined with a transition or animation. I use transitions for simple hover effects and animations when I need more control over the motion.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["transitions", "animations", "transform"]
  },
  {
    question: "When should you use Flexbox and when should you use Grid?",
    answer: "I use Flexbox when the layout is one-dimensional, like a row of buttons, a navigation bar, or a list of cards in a single line. I use Grid when the layout is two-dimensional, like a page layout with rows and columns or a gallery with a fixed grid. Flexbox is better when the content size should decide the layout, while Grid is better when I want strict control over both rows and columns. In real projects I often use both together, with Grid for the page structure and Flexbox inside the smaller parts.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["flexbox", "grid", "layout"]
  },
  {
    question: "What are clamp, min and max width, aspect-ratio, and object-fit used for?",
    answer: "Clamp lets me set a value that stays between a minimum and a maximum, which is useful for fluid font sizes that grow with the screen but never get too small or too big. Min-width and max-width set limits so an element does not shrink or grow too much. Aspect-ratio keeps an element at a fixed width-to-height ratio, like 16 by 9 for a video. Object-fit controls how an image fills its box, so cover fills the box by cropping and contain shows the whole image without cropping.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["clamp", "aspect-ratio", "object-fit"]
  },
  {
    question: "What are Bootstrap, Tailwind, BEM, and CSS-in-JS in simple terms?",
    answer: "Bootstrap is a CSS framework with ready-made components and classes, like buttons and navbars, so I can build a page quickly. Tailwind is a utility-first framework where I style elements with small classes directly in the HTML, like padding and text colour classes. BEM is a naming method for classes that keeps CSS organised, using block, element, and modifier names. CSS-in-JS means writing CSS inside JavaScript files, which is common in React projects where styles are tied to components.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["bootstrap", "tailwind", "bem"]
  },
  {
    question: "How do you implement dark mode and print styles in CSS?",
    answer: "For dark mode I define colour variables for light and dark themes, then I switch them with a class on the page or with the prefers-color-scheme media query that follows the user system setting. I keep the same layout and only change colours, so the switch is simple and consistent. For print styles I use a print media query to hide navigation and buttons, use black text on white, and make the content fit the page width. I test both by switching the theme and using the browser print preview.",
    category: "CSS",
    difficulty: "Hard",
    tags: ["dark-mode", "print", "theming"]
  }
,
  // ---------- TypeScript (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "How would you explain TypeScript to a JavaScript developer?",
    answer: "TypeScript is JavaScript with types added on top, and it was created by Microsoft. I write normal JavaScript code and add type annotations to say what kind of value a variable or function expects. The TypeScript compiler checks my code and shows errors before I run it, which catches many small mistakes early. When the code is compiled, the types are removed and the result is plain JavaScript. It helps me write safer code, especially in larger projects, without changing how JavaScript works.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "basics"]
  },
  {
    question: "What are the basic types in TypeScript?",
    answer: "The basic types in TypeScript are string for text, number for all numbers, and boolean for true or false. There are also array types, like string[], and object types that describe the shape of an object. TypeScript has special types too, like null, undefined, and void for functions that return nothing. I write them after a colon, for example let name: string = 'Ali'. These types help the compiler check that I am using values correctly.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "types"]
  },
  {
    question: "How do you type an array and an object in TypeScript?",
    answer: "For an array, I write the type followed by square brackets, like string[] for an array of strings, or number[] for numbers. For an object, I describe its shape with curly braces, like { name: string; age: number }. I can also define the shape once as an interface or type and reuse it in many places. This way, if I try to add a wrong value to the object, TypeScript shows an error. It makes the data structure clear to anyone reading the code.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "types"]
  },
  {
    question: "What is the difference between any and unknown?",
    answer: "The any type turns off type checking for a value, so I can do anything with it and TypeScript will not complain. The unknown type is safer because TypeScript forces me to check what the value is before I use it. For example, I must use a type guard or a type check before calling a method on an unknown value. I use unknown when I get data from an API and I am not sure of its shape. I try to avoid any because it removes the safety that TypeScript gives me.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "any", "unknown"]
  },
  {
    question: "What does the question mark mean in an optional property?",
    answer: "A question mark after a property name means that property is optional and may not exist on the object. For example, in { name: string; age?: number }, the age field can be left out. TypeScript will warn me if I try to use it without checking that it exists. Optional properties are useful for forms or API data where some fields are not always present. They make the type honest about what data may or may not be there.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "optional"]
  },
  {
    question: "How do you type a function, including its parameters and return value?",
    answer: "I add types to each parameter and to the return value after the parameter list. For example, function add(a: number, b: number): number means the function takes two numbers and returns a number. If the function returns nothing, I use void as the return type. TypeScript will show an error if I call the function with the wrong type of argument. This makes functions much clearer because anyone reading the code can see exactly what goes in and what comes out.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "functions"]
  },
  {
    question: "What is a tuple and when is it useful?",
    answer: "A tuple is an array with a fixed number of elements, where each position has its own type. For example, [string, number] could hold a name and an age, in that exact order. If I try to put a number in the first position, TypeScript will show an error. Tuples are useful when a function needs to return two related values, like a value and an error. They are also used in React for the useState hook, which returns a value and a setter function.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "tuples"]
  },
  {
    question: "What is the readonly keyword used for?",
    answer: "The readonly keyword means a property cannot be changed after the object is created. For example, in an interface with readonly id: string, I can read the id but I cannot assign a new value to it. If I try to change it, TypeScript will show an error at compile time. This is useful for values like database ids that should never change. It helps prevent bugs where a value is accidentally changed somewhere in the code.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "readonly"]
  },
  {
    question: "How does TypeScript infer types without you writing them?",
    answer: "Type inference means TypeScript can guess the type of a variable from the value I assign to it. If I write let age = 25, TypeScript knows age is a number without me writing the type. It also infers the return type of a function from the value it returns. I still write types in important places, like function parameters, because those cannot be inferred. Inference keeps the code shorter while still giving me type safety.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "inference"]
  },
  {
    question: "What is strict mode in TypeScript?",
    answer: "Strict mode is a setting in tsconfig.json that turns on a group of strong type checks. The most important one is strictNullChecks, which stops me from using null or undefined values without checking them first. Strict mode also warns me about implicit any types and about using a variable before it is assigned. It makes the code safer, but it can feel strict at first when migrating old JavaScript. I keep it on for new projects because it catches many bugs early.",
    category: "TypeScript",
    difficulty: "Easy",
    tags: ["typescript", "strict-mode"]
  },
  {
    question: "What is the difference between an interface and a type alias?",
    answer: "An interface and a type alias both describe the shape of an object, and in most cases they work the same. The main difference is that an interface can be extended and merged, while a type alias is better for unions and complex types. I use interfaces for object shapes, like a User or a Product, because they are easy to extend. I use type aliases when I need a union type, like string | number, or a tuple. For simple object shapes, either one is fine and the team can pick one style.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "interfaces", "types"]
  },
  {
    question: "How do generics make a function reusable for different types?",
    answer: "Generics let me write one function that works with many types instead of writing the same function again and again. I use a type parameter, usually called T, like function getFirst<T>(arr: T[]): T. When I call the function with an array of strings, T becomes string, and with numbers it becomes number. The return type stays connected to the input type, so TypeScript still checks everything. Generics are very common in libraries and in React hooks, and they keep code both flexible and type-safe.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "generics"]
  },
  {
    question: "What is a union type and how do you use it?",
    answer: "A union type means a value can be one of several types, written with a pipe symbol, like string | number. For example, a function that accepts string | number can be called with either a text or a number. TypeScript will only let me use methods that work on both types until I narrow it down. To use a value safely, I check its type first, for example with typeof, and then TypeScript knows which type it is. Union types are useful for values that can come in more than one form.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "union-types"]
  },
  {
    question: "What is the difference between a union type and an intersection type?",
    answer: "A union type, written with a pipe, means a value can be one type or another, like string | number. An intersection type, written with an ampersand, means a value must have all the types at once, like User & Admin. For example, if User has a name and Admin has permissions, then User & Admin has both. Unions give me a choice between types, while intersections combine them into one. I use unions for flexible values and intersections for combining object shapes.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "union-types", "intersection"]
  },
  {
    question: "What is a type guard and why is it useful?",
    answer: "A type guard is a check that narrows a value from a general type to a more specific one. For example, if a value is string | number, I can use typeof value === 'string' to check it, and inside that block TypeScript knows it is a string. I can also write a custom type guard function that returns a type predicate, like value is string. Type guards are useful because they let me safely use methods that only exist on one type. They turn a runtime check into compile-time safety.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "type-guards"]
  },
  {
    question: "How do Partial, Pick, and Omit help you reuse types?",
    answer: "Partial, Pick, and Omit are utility types that create a new type from an existing one. Partial makes all properties optional, which is useful for an update function where the user may change only one field. Pick selects only the properties I name, like Pick<User, 'name' | 'email'>. Omit does the opposite and removes the properties I name, like Omit<User, 'password'>. These utilities save me from writing almost the same type many times, and they stay in sync when the original type changes.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "utility-types"]
  },
  {
    question: "What does the as keyword do in TypeScript?",
    answer: "The as keyword is a type assertion, which means I tell TypeScript to treat a value as a specific type. For example, if I get data from an API typed as unknown, I can write data as User to use it as a User. TypeScript trusts me, but it does not change the value at runtime, so if I am wrong, the code can still break. I use assertions only when I am sure about the type, like when reading from the DOM. I avoid using as to hide real type errors.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "casting"]
  },
  {
    question: "How do enums work and when should you use them?",
    answer: "An enum is a named group of related constant values, like enum Role { Admin, User, Guest }. Instead of writing the string 'admin' in many places, I use Role.Admin, which is clearer and less likely to have a typo. TypeScript checks that I only use one of the defined values. Enums are useful for fixed choices like user roles, order status, or directions. For simple cases, a union of string literals like 'admin' | 'user' can work too, and some teams prefer that style.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "enums"]
  },
  {
    question: "How do you write a class in TypeScript with typed properties and methods?",
    answer: "I write a class the same way as in JavaScript, but I add types to the properties and methods. For example, I declare name: string as a property and give the constructor a typed parameter. Methods also have typed parameters and return types, so TypeScript checks how the class is used. I can use access modifiers like public, private, and protected to control which parts can be used outside the class. TypeScript classes are useful when I need to group data and behaviour together in an object-oriented way.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "classes"]
  },
  {
    question: "What is optional chaining and how does it prevent errors?",
    answer: "Optional chaining, written as ?., lets me safely read a property that might be null or undefined. For example, user?.address?.city returns undefined instead of crashing if user or address is missing. Without it, I would need to write several if checks before reading a nested value. It is very useful when working with API data, where some fields may not always exist. It keeps the code shorter and stops the common error of reading a property of undefined.",
    category: "TypeScript",
    difficulty: "Medium",
    tags: ["typescript", "optional-chaining"]
  },
  {
    question: "What is the never type and where would you use it?",
    answer: "The never type means a value can never happen, and it is used for code that never returns. For example, a function that always throws an error has a return type of never. It is also useful in exhaustive checks, where I want TypeScript to warn me if I missed a case in a switch statement. If I assign a value to a never variable, it means my logic has a gap. Most of the time I do not write never directly, but understanding it helps me read advanced TypeScript code.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "never"]
  },
  {
    question: "What is a discriminated union and how does it help with type safety?",
    answer: "A discriminated union is a union of object types that share one common property, called the discriminant, with a different literal value in each type. For example, a success result has status: 'ok' and a data field, while an error result has status: 'error' and a message field. When I check the status value, TypeScript narrows the type and only shows the fields that belong to that case. This stops me from reading the wrong field by mistake. It is a clean way to model API responses or state that can be in different shapes.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "unions", "discriminated"]
  },
  {
    question: "How do you move an existing JavaScript project to TypeScript step by step?",
    answer: "I start by installing TypeScript and creating a tsconfig.json with allowJs set to true, so JavaScript files still work. Then I rename files from .js to .ts one at a time, starting with the simplest files, and fix the errors that appear. I add types gradually, beginning with function parameters and return types, and I avoid using any just to silence errors. I run the compiler often so I catch problems in small steps instead of all at once. This slow approach keeps the project working while the migration is in progress.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "migration"]
  },
  {
    question: "What settings in tsconfig.json matter most for a new project?",
    answer: "The tsconfig.json file controls how TypeScript compiles my code. The most important setting is strict, which turns on strong type checking and should be true for new projects. The target setting says which version of JavaScript to output, like ES2020, and module says which module system to use, like commonjs or esnext. I also set outDir to choose where the compiled files go, and include to say which folders TypeScript should check. Getting these settings right at the start saves a lot of confusion later.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "tsconfig"]
  },
  {
    question: "What are declaration files and why do some libraries need them?",
    answer: "A declaration file, with a .d.ts extension, describes the types of a JavaScript library so TypeScript can check my code against it. Some libraries are written in plain JavaScript and have no types built in, so they ship a declaration file or I install one from the DefinitelyTyped project. Without it, TypeScript treats the library as any and I lose type safety. Many modern libraries now include their own types, so I only need separate declaration files for older ones. If a library has no types at all, I can write a small declaration file myself.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "declarations"]
  },
  {
    question: "Why should you avoid using any in your code?",
    answer: "Using any turns off type checking for that value, which removes the main benefit of TypeScript. The compiler will not warn me if I call a method that does not exist or pass the wrong type to a function. This can hide bugs that only show up when the app runs, which is exactly what TypeScript is meant to prevent. It also makes the code harder to understand because other developers cannot see what type a value should be. When I am unsure of a type, I use unknown and narrow it down, or I write a proper type instead.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "any"]
  },
  {
    question: "How do you type a function that returns different shapes based on its input?",
    answer: "I use function overloads, where I write several type signatures for the same function before the real implementation. Each signature describes one input type and the matching return type. When I call the function, TypeScript picks the signature that matches my arguments and knows the exact return type. The implementation itself uses a general type, but callers get precise types. Overloads are useful for functions like a formatter that returns a string for one input and a number for another.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "overloads", "functions"]
  },
  {
    question: "How do mapped types work in TypeScript?",
    answer: "A mapped type creates a new type by transforming every property of an existing type. It uses a loop over the keys, written like { [K in keyof T]: boolean }, which makes a version of T where every property is a boolean. This is how utility types like Partial and Readonly are built under the hood. Mapped types are useful when I need a variation of a type, like making all fields optional or adding a prefix to every key. They keep my types in sync because the new type is generated from the original one.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "mapped-types"]
  },
  {
    question: "How do you handle a value that could be null or undefined safely in strict mode?",
    answer: "In strict mode, TypeScript will not let me use a value that could be null or undefined without checking it first. I check the value with an if statement, and inside that block TypeScript knows it is safe to use. I can also use optional chaining to read a nested property safely, or the nullish coalescing operator ?? to give a default value. If I am sure a value exists, I can use a non-null assertion, but I avoid that because it can hide real bugs. These checks make the code safer and prevent crashes from missing values.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "strict-mode", "null"]
  },
  {
    question: "How do you type an API response so the frontend knows exactly what data to expect?",
    answer: "I define an interface or type that describes the response shape, like an object with a user field and a token field. Then I use that type with my fetch or axios call, for example axios.get<UserResponse>('/api/user'). TypeScript now knows the shape of response.data, and it will warn me if I try to read a field that does not exist. If the API changes, I only update the interface in one place. This makes the frontend much safer because the data shape is checked at compile time instead of failing at runtime.",
    category: "TypeScript",
    difficulty: "Hard",
    tags: ["typescript", "api", "types"]
  }
,
  // ---------- Databases (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What is the difference between SQL and NoSQL databases?",
    answer: "SQL databases store data in tables with rows and columns, and they use a fixed schema. NoSQL databases store data in a more flexible way, like documents, key-value pairs, or graphs. SQL is good when the data is structured and relationships are important. NoSQL is good when the data changes often or needs to scale quickly. For example, MySQL is SQL and MongoDB is NoSQL.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["sql", "nosql", "basics"]
  },
  {
    question: "What is MongoDB?",
    answer: "MongoDB is a NoSQL database that stores data in documents, which look like JSON objects. Data is grouped into collections instead of tables. It is flexible because documents in the same collection can have different fields. It works well with JavaScript and Node.js because the data format is very similar. I used MongoDB in my MERN projects for storing users, products, and other data.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["mongodb", "nosql"]
  },
  {
    question: "What is a document and a collection in MongoDB?",
    answer: "A document is a single record in MongoDB, written like a JSON object with fields and values. A collection is a group of documents, similar to a table in SQL. For example, a users collection can hold many user documents. Each document can have its own fields, but usually they follow a similar shape. Documents have a unique _id field by default.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["mongodb", "documents", "collections"]
  },
  {
    question: "What is Mongoose and why do we use it?",
    answer: "Mongoose is a library for Node.js that helps us work with MongoDB. It lets us define schemas, which describe the shape of our data, like which fields are required. It also gives us models to create, read, update, and delete documents easily. Mongoose adds validation, so bad data is rejected before it is saved. It makes working with MongoDB cleaner and safer.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["mongoose", "mongodb", "models"]
  },
  {
    question: "What is CRUD?",
    answer: "CRUD stands for Create, Read, Update, and Delete, which are the four basic operations on data. Create means adding new data, Read means getting data, Update means changing it, and Delete means removing it. In MongoDB with Mongoose, we use methods like create, find, updateOne, and deleteOne. In REST APIs, CRUD maps to POST, GET, PUT or PATCH, and DELETE. Almost every app I build uses CRUD operations.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["crud", "basics"]
  },
  {
    question: "What is the difference between find and findOne in Mongoose?",
    answer: "find returns an array of all documents that match the filter, even if only one matches. findOne returns only the first matching document as a single object, or null if nothing matches. I use find when I need a list, like all products, and findOne when I need one item, like a user by email. findOne is simpler when I know there should be only one result. Both take a filter object to search by.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["mongoose", "queries"]
  },
  {
    question: "What is a primary key?",
    answer: "A primary key is a field that uniquely identifies each row in a table. No two rows can have the same primary key value, and it cannot be empty. For example, a users table can use user id as the primary key. In MongoDB, the _id field works like a primary key for documents. Primary keys help the database find and link records quickly.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["sql", "keys", "primary-key"]
  },
  {
    question: "What is a foreign key?",
    answer: "A foreign key is a field in one table that refers to the primary key of another table. It creates a link between two tables, like an order having a user id that points to the users table. Foreign keys help keep data consistent so we do not refer to records that do not exist. In MongoDB, we do a similar thing by storing the _id of another document as a reference. This is how we connect related data across tables or collections.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["sql", "keys", "foreign-key"]
  },
  {
    question: "What is a table, row, and column in a SQL database?",
    answer: "A table is a collection of related data, like a users table or a products table. A row is one single record in the table, for example one user. A column is one field of the data, like name, email, or age. Every row has the same columns, which is why SQL is called structured. Together, tables, rows, and columns organize data in a clear grid.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["sql", "tables", "basics"]
  },
  {
    question: "What is MySQL?",
    answer: "MySQL is a popular open-source relational database that stores data in tables. It uses SQL language to query and manage data. It is known for being reliable and widely used in web applications. I have used MySQL basics like creating tables, inserting data, and writing simple SELECT queries. It is a good choice when data is structured and relationships matter.",
    category: "Databases",
    difficulty: "Easy",
    tags: ["mysql", "sql"]
  },
  {
    question: "What is an index in a database?",
    answer: "An index is a data structure that helps the database find rows or documents faster, like an index in a book. Without an index, the database has to scan every record to find a match. With an index on a field like email, it can jump straight to the right record. Indexes make reads faster, but they slow down writes a little and use extra space. So we add indexes only on fields we search often.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["indexes", "performance"]
  },
  {
    question: "What is a JOIN in SQL?",
    answer: "A JOIN combines rows from two or more tables based on a related field. For example, we can join users and orders on user id to see which user placed which order. INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table, even if there is no match on the right. Joins let us query related data in one query instead of many.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["sql", "joins"]
  },
  {
    question: "What is normalization in databases?",
    answer: "Normalization is the process of organizing data to reduce duplication and keep it consistent. We split large tables into smaller tables and link them with keys. For example, instead of repeating a customer address in every order, we store it once in a customers table. This saves space and avoids update problems. But too much normalization can make queries slower because of many joins.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["normalization", "schema-design"]
  },
  {
    question: "What is denormalization and when would you use it?",
    answer: "Denormalization means adding back some duplicate data to make reads faster. It is the opposite of normalization, and we use it when read speed matters more than saving space. For example, we might store a product name inside an order document so we do not need a join. This makes queries simpler and faster, but updates are harder because the same data lives in more than one place. In MongoDB, denormalization is common because it is document based.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["denormalization", "schema-design"]
  },
  {
    question: "What is the difference between embedding and referencing in MongoDB?",
    answer: "Embedding means storing related data inside the same document, like putting address details inside a user document. Referencing means storing only the _id of another document and linking to it, like an order storing a user id. Embedding is good when data is always read together and does not grow too much. Referencing is better when the data is large, shared, or changes often. I choose based on how the data will be read and updated.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["mongodb", "schema-design", "embedding"]
  },
  {
    question: "What is the aggregation pipeline in MongoDB?",
    answer: "The aggregation pipeline is a way to process data through a series of stages. Each stage takes the output of the previous stage and transforms it, like filtering, grouping, or sorting. For example, we can match orders by date, then group them by product to count total sales. Common stages are $match, $group, $sort, and $project. It is more powerful than a simple find query and is useful for reports and analytics.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["mongodb", "aggregation"]
  },
  {
    question: "What is populate in Mongoose?",
    answer: "Populate is a Mongoose feature that replaces a referenced _id with the actual document it points to. For example, if an order stores a user id, populate can fetch the full user details in the same query. It works like a JOIN in SQL but happens in the application code. I use populate when I need related data together, like showing a post with its author. It keeps the code clean because I do not have to write a second query manually.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["mongoose", "populate", "referencing"]
  },
  {
    question: "What is a transaction in a database?",
    answer: "A transaction is a group of database operations that must all succeed or all fail together. For example, when money moves from one account to another, both the debit and the credit must happen. If one step fails, the whole transaction is rolled back so the data stays correct. This keeps the database consistent. MongoDB supports multi-document transactions, and SQL databases support them too.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["transactions", "acid"]
  },
  {
    question: "What is ACID in databases?",
    answer: "ACID stands for Atomicity, Consistency, Isolation, and Durability. Atomicity means a transaction is all or nothing. Consistency means the database moves from one valid state to another. Isolation means running transactions do not disturb each other. Durability means once a transaction is committed, it stays saved even if the system crashes. ACID is important for systems like banking where data must always be correct.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["acid", "transactions"]
  },
  {
    question: "How do you do pagination in a database query?",
    answer: "Pagination means returning results in small pages instead of all at once. In MongoDB, I use skip and limit to get a specific page, like skip 10 and limit 10 for page two. In SQL, I use LIMIT and OFFSET in the same way. Pagination makes the app faster and the response smaller. For large data, cursor-based pagination is better because skip gets slower as the page number grows.",
    category: "Databases",
    difficulty: "Medium",
    tags: ["pagination", "queries"]
  },
  {
    question: "How does index internals work in a database?",
    answer: "Most database indexes are built using a B-tree, which is a balanced tree structure. The tree keeps keys sorted, so the database can search by splitting the range in half again and again instead of scanning everything. This makes lookups very fast even with millions of records. The trade-off is that every insert or update must also update the index, which adds some cost. That is why we index only the fields we search or sort by often.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["indexes", "internals", "performance"]
  },
  {
    question: "What is database replication?",
    answer: "Replication means keeping copies of the same data on more than one server. One server is usually the primary that handles writes, and the others are replicas that copy its data. If the primary fails, a replica can take over, which improves availability. Replicas can also serve read queries to reduce load on the primary. In MongoDB, this is called a replica set, and it gives both safety and higher read capacity.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["replication", "scaling"]
  },
  {
    question: "What is sharding in a database?",
    answer: "Sharding means splitting a large collection across many servers, called shards. Each shard holds only a part of the data, so no single server has to store everything. The database uses a shard key to decide which shard stores each document. A good shard key spreads the data evenly and matches common queries. Sharding helps a database scale when data grows too large for one server.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["sharding", "scaling"]
  },
  {
    question: "What is the CAP theorem?",
    answer: "The CAP theorem says a distributed database can only guarantee two out of three things at the same time: Consistency, Availability, and Partition Tolerance. Consistency means every user sees the same data. Availability means the system always responds. Partition Tolerance means it keeps working even if servers cannot talk to each other. Since network failures can happen, partition tolerance is usually required, so we choose between strong consistency or high availability.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["cap-theorem", "distributed"]
  },
  {
    question: "What is the N+1 query problem?",
    answer: "The N+1 problem happens when we run one query to get N items, then one extra query for each item to get its related data. For example, fetching 10 posts and then running 10 more queries to get each author means 11 queries in total. This is slow because of many round trips to the database. The fix is to fetch the related data in one query, using a JOIN in SQL or populate in Mongoose. I watch for this when I see a query inside a loop.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["n-plus-one", "performance", "queries"]
  },
  {
    question: "How do you choose a shard key in MongoDB?",
    answer: "A shard key is the field MongoDB uses to split data across shards, so choosing it well is important. A good shard key spreads writes evenly, so no single shard gets overloaded. It should also match common queries, so the database can go straight to the right shard instead of checking all of them. A bad key, like a status field with only a few values, creates hot shards and slow queries. Once chosen, a shard key is hard to change, so I think about data growth and query patterns first.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["sharding", "mongodb", "scaling"]
  },
  {
    question: "How does validation work in Mongoose schemas?",
    answer: "Mongoose lets us add validation rules to a schema so bad data is rejected before saving. We can mark fields as required, set minimum and maximum values, or use custom validators. For example, we can require an email field and check that it matches an email pattern. If validation fails, Mongoose throws an error and the document is not saved. This protects the database and gives clear error messages to the user.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["mongoose", "validation", "schemas"]
  },
  {
    question: "What is the difference between eventual consistency and strong consistency?",
    answer: "Strong consistency means every read sees the latest write, no matter which server answers. Eventual consistency means updates take some time to reach all servers, but they will all agree in the end. Strong consistency is simpler to reason about but can be slower and less available during failures. Eventual consistency is faster and more available, which suits systems like social media feeds. I choose based on whether the data must always be exact, like money, or can be briefly out of date.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["consistency", "distributed"]
  },
  {
    question: "What is MongoDB Atlas and how do you connect to it?",
    answer: "MongoDB Atlas is a cloud service that hosts and manages MongoDB databases for us. Instead of running MongoDB on our own server, we create a cluster on Atlas and get a connection string. In the app, we pass that connection string to Mongoose when we connect, usually from an environment variable. Atlas handles backups, scaling, and security settings like IP access lists. It is a simple way to run a production database without managing servers.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["mongodb", "atlas", "cloud"]
  },
  {
    question: "How do you back up a database, and why does it matter?",
    answer: "A database backup is a saved copy of the data that we can restore if something goes wrong. We can take full backups regularly, or use continuous backups that record every change. Backups matter because data can be lost from bugs, bad deletes, or server failures. I also test restores, because a backup is only useful if it actually works when needed. Cloud services like Atlas offer automated backups, which makes this easier.",
    category: "Databases",
    difficulty: "Hard",
    tags: ["backup", "atlas"]
  }
,
  // ---------- System Design (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What is the difference between a monolith and microservices?",
    answer: "A monolith is one single application where all features live in the same codebase and run together. Microservices split the app into small, independent services, each handling one job like users or orders. A monolith is simpler to build and deploy, which is good for small teams and fresh projects. Microservices scale better and let teams work separately, but they are harder to manage. I would start with a monolith and split it only when the app grows.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["monolith", "microservices", "architecture"]
  },
  {
    question: "What is client-server architecture?",
    answer: "In client-server architecture, the client is the part the user sees, like a browser or mobile app. The server is the backend that handles requests, talks to the database, and sends back responses. The client asks for data, and the server replies, usually over HTTP. This keeps the user interface and the business logic separate. Most web apps I build follow this pattern, with React on the client and Node.js on the server.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["client-server", "architecture"]
  },
  {
    question: "What is caching and why do we use it?",
    answer: "Caching means storing a copy of data in fast storage so we do not fetch it from the slow source every time. For example, we can cache a popular product page in memory instead of querying the database on every request. This makes the app faster and reduces load on the database. The risk is stale data, so we set an expiry time for cached items. I use caching for data that is read often but changes rarely.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["caching", "performance"]
  },
  {
    question: "What is a load balancer?",
    answer: "A load balancer sits in front of servers and spreads incoming traffic across them. If one server gets too busy or fails, the load balancer sends requests to the healthy ones. This improves both performance and availability. It also lets us add more servers when traffic grows. Without a load balancer, one server would have to handle everything and could crash under load.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["load-balancer", "scaling"]
  },
  {
    question: "What is a CDN?",
    answer: "A CDN, or Content Delivery Network, is a network of servers around the world that stores copies of static files. When a user requests an image or video, the CDN serves it from the nearest server instead of the main server. This makes pages load faster, especially for users far away. It also reduces load on the main server. I would use a CDN for images, CSS, JavaScript, and videos.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["cdn", "performance"]
  },
  {
    question: "What is the difference between horizontal and vertical scaling?",
    answer: "Vertical scaling means making one server stronger by adding more CPU, memory, or storage. Horizontal scaling means adding more servers and sharing the work between them. Vertical scaling is simple but has a limit, because one machine can only grow so much. Horizontal scaling can grow much further, but it needs a load balancer and a design that works across servers. For most web apps, horizontal scaling is the better long-term choice.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["scaling", "horizontal", "vertical"]
  },
  {
    question: "What is the difference between authentication and authorization?",
    answer: "Authentication is checking who a user is, usually by asking for an email and password. Authorization is checking what that user is allowed to do after they are logged in. For example, authentication proves I am Zuhair, and authorization decides whether I can access the admin page. A user can be authenticated but not authorized for some actions. Both are needed to keep an app secure.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["authentication", "authorization", "security"]
  },
  {
    question: "What is latency and throughput?",
    answer: "Latency is the time it takes for one request to get a response, like how long a page takes to load. Throughput is how many requests the system can handle in a given time, like requests per second. Low latency means fast responses, and high throughput means the system can serve many users at once. A system can have low latency but still fail if throughput is too low under heavy traffic. In design, I try to improve both.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["latency", "throughput", "performance"]
  },
  {
    question: "What is a single point of failure?",
    answer: "A single point of failure is one part of the system that, if it breaks, brings the whole system down. For example, if there is only one database server and it crashes, the app stops working. To avoid this, we add redundancy, like backup servers or replicas. The goal is that no single failure should stop the whole system. I always look for single points of failure when designing a system.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["availability", "reliability"]
  },
  {
    question: "What is the difference between polling and websockets?",
    answer: "Polling means the client asks the server again and again, like every few seconds, to check for new data. WebSockets keep one connection open, so the server can push new data to the client as soon as it arrives. Polling is simple but wastes requests when nothing has changed. WebSockets are better for real-time features like chat or live notifications. I would use polling for simple cases and WebSockets when data must update instantly.",
    category: "System Design",
    difficulty: "Easy",
    tags: ["websockets", "polling", "realtime"]
  },
  {
    question: "What is an API gateway?",
    answer: "An API gateway is a single entry point that receives all client requests and routes them to the right service. It can handle tasks like authentication, rate limiting, and logging in one place. This is useful in microservices, where the client would otherwise need to know every service. It also hides the internal structure of the system from clients. The risk is that the gateway itself can become a single point of failure, so it should be reliable.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["api-gateway", "microservices"]
  },
  {
    question: "What is a message queue and when do we use it?",
    answer: "A message queue is a system that stores tasks as messages so they can be processed later, one by one. For example, when a user signs up, we can put a welcome email task in the queue instead of sending it right away. This keeps the main request fast and lets workers handle heavy jobs in the background. If traffic spikes, the queue holds the extra work until workers catch up. It also makes the system more reliable because messages are not lost if a worker restarts.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["message-queue", "async"]
  },
  {
    question: "What is rate limiting?",
    answer: "Rate limiting means controlling how many requests a user or client can make in a given time. For example, we might allow 100 requests per minute per user. It protects the server from abuse and from being overloaded by too many requests. When a user exceeds the limit, we return an error like 429 Too Many Requests. I would add rate limiting to login and public APIs to keep the system stable.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["rate-limiting", "api"]
  },
  {
    question: "What is the difference between JWT and sessions for authentication?",
    answer: "With sessions, the server stores the login state and gives the client a session id in a cookie. With JWT, the server gives the client a signed token, and the client sends it with every request, so the server does not need to store it. JWT is stateless and works well across multiple servers. Sessions are easier to revoke, because the server can just delete the session. I have used JWT in my MERN projects because it is simple and stateless.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["jwt", "sessions", "authentication"]
  },
  {
    question: "What is stateless design and why does it matter?",
    answer: "Stateless design means the server does not store anything about the user between requests. Each request carries all the information it needs, like a JWT token. This matters because any server can handle any request, which makes horizontal scaling easy. If one server fails, another can take over without losing user sessions. Stateful design is harder to scale because a user must keep going back to the same server.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["stateless", "scaling", "jwt"]
  },
  {
    question: "How do you scale a database?",
    answer: "There are a few ways to scale a database. First, we can add indexes and fix slow queries, which is often enough. Then we can scale vertically by giving the database server more CPU and memory. For reads, we can add replicas and send read queries to them. For very large data, we can shard the database across many servers. I would start with the cheapest fixes, like indexes, before adding more servers.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["database", "scaling"]
  },
  {
    question: "What is the difference between REST and GraphQL?",
    answer: "REST is an API style where each resource has its own URL, like /users or /products, and we use HTTP methods like GET and POST. GraphQL is a query language where the client asks for exactly the fields it needs in one request. REST is simple and widely used, but it can return too much or too little data. GraphQL avoids over-fetching but is more complex to set up. For most of my projects, REST is enough.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["rest", "graphql", "api"]
  },
  {
    question: "How do you choose a database for a project?",
    answer: "I choose a database based on the data and how it will be used. If the data is structured with strong relationships, like orders and payments, I choose a SQL database. If the data is flexible or changes often, like user profiles or posts, I choose a document database like MongoDB. I also think about scaling needs, consistency needs, and what the team already knows. There is no single best database, so I match the choice to the problem.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["database", "design"]
  },
  {
    question: "How do you store files like images in a system?",
    answer: "I do not store large files inside the database; I store them in file storage like cloud object storage. The database only keeps the file URL and details like name and size. When a user uploads an image, the server saves it to storage and returns a URL. Then the client loads the image from that URL, often through a CDN for speed. This keeps the database small and makes file delivery fast.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["file-storage", "cdn"]
  },
  {
    question: "Why are logging and monitoring important in a system?",
    answer: "Logging means recording what the system does, like errors, requests, and important events. Monitoring means watching the system health, like CPU usage, response time, and error rates. Together, they help us find bugs quickly and know when something is wrong before users complain. Without them, we are blind when the app breaks in production. I add logs for errors and key actions, and use simple monitoring to track uptime and performance.",
    category: "System Design",
    difficulty: "Medium",
    tags: ["logging", "monitoring"]
  },
  {
    question: "How would you design a URL shortener like bit.ly?",
    answer: "First, the user sends a long URL, and we generate a short code for it, like a random string of 6 characters. We store the code and the long URL in a database, with the code as the key. When someone visits the short link, we look up the code and redirect them to the long URL. We can cache popular links to make redirects fast. For scale, we use a unique code generator and a database that can handle many reads.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["url-shortener", "design"]
  },
  {
    question: "How would you design a simple chat app?",
    answer: "I would use WebSockets so messages arrive in real time without refreshing. The client connects to a chat server, joins a room, and sends messages through that connection. Messages are saved in a database so users can see old chats when they return. For scaling, I would use a message queue and a publish-subscribe system so messages reach all servers. I would also add user authentication and store who sent each message and when.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["chat", "websockets", "design"]
  },
  {
    question: "How would you design a rate limiter?",
    answer: "A rate limiter tracks how many requests each user makes in a time window. I would store a counter in fast memory like Redis, with a key for each user and an expiry time. On each request, I increase the counter, and if it passes the limit, I reject the request with a 429 error. A simple method is a fixed window, like 100 requests per minute, and a smoother method is a sliding window or token bucket. The counter must be fast and shared across servers, so it lives outside the app servers.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["rate-limiting", "design", "redis"]
  },
  {
    question: "What is idempotency in APIs?",
    answer: "Idempotency means making the same request more than once has the same result as making it once. This matters because networks can fail, and a client may retry a request without knowing if it worked. For example, a payment should not be charged twice if the request is sent twice. We can make an operation idempotent by using a unique idempotency key that the server checks before processing. If the key was already used, the server returns the first result instead of doing the work again.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["idempotency", "api"]
  },
  {
    question: "What is a webhook?",
    answer: "A webhook is a way for one system to notify another system when something happens. Instead of the client asking again and again, the server sends an HTTP request to a URL the client gave in advance. For example, a payment service can send a webhook when a payment succeeds. The receiving server then updates its own data. Webhooks are simple and efficient, but the receiver must handle retries and verify the request is real.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["webhooks", "api"]
  },
  {
    question: "What is consistent hashing and why is it used?",
    answer: "Consistent hashing is a way to spread data or requests across servers using a hash ring. Each server and each key gets a position on the ring, and a key is stored on the next server clockwise from its position. When a server is added or removed, only a small part of the data moves, instead of everything being reshuffled. This makes scaling smoother and keeps the system stable. It is used in caches and distributed databases to balance load.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["consistent-hashing", "scaling", "distributed"]
  },
  {
    question: "What is eventual consistency?",
    answer: "Eventual consistency means that after a write, not all servers see the new data right away, but they will all agree after some time. This happens in distributed systems where copying data across servers takes a moment. It allows the system to stay fast and available even during network problems. The trade-off is that a user might briefly see old data. It works well for things like likes or comments, but not for money, where exact data matters.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["eventual-consistency", "distributed"]
  },
  {
    question: "How do you handle high availability in a system design?",
    answer: "High availability means the system keeps working even when parts fail. I remove single points of failure by running more than one server, database replica, and load balancer. If one server goes down, traffic moves to the healthy ones automatically. I also use health checks so the load balancer stops sending traffic to failed servers. Finally, I spread servers across more than one zone so a problem in one place does not stop everything.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["availability", "reliability", "scaling"]
  },
  {
    question: "How does deployment work for a web app?",
    answer: "Deployment means putting the app on a server so users can access it. For a MERN app, I build the React frontend into static files and run the Node.js backend on a hosting service. I set environment variables for secrets like the database URL, instead of hardcoding them. The backend connects to a cloud database like Atlas, and the frontend talks to the backend through an API URL. After deployment, I check the logs and test the live app to make sure everything works.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["deployment", "hosting"]
  },
  {
    question: "What is the difference between availability and consistency in a distributed system?",
    answer: "Availability means the system always gives a response, even if some servers are down. Consistency means every user sees the same, latest data. In a distributed system, we often have to balance the two, especially during network failures. If we choose availability, the system stays up but some users may see old data. If we choose consistency, we may block requests until all servers agree. The right choice depends on the product, like uptime for a feed versus exact data for payments.",
    category: "System Design",
    difficulty: "Hard",
    tags: ["availability", "consistency", "distributed"]
  }
,
  // ---------- DSA (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What is Big O notation?",
    answer: "Big O notation is a way to describe how fast an algorithm runs as the input gets bigger. It tells us how the time or memory grows, not the exact seconds it takes. For example, checking every item in a list is O(n), while finding an item in a sorted list with binary search is O(log n). I use it in interviews to compare two solutions and pick the better one. It helps me explain why one approach will be slow with large data.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["big-o", "complexity", "basics"]
  },
  {
    question: "What is the difference between time complexity and space complexity?",
    answer: "Time complexity is about how much time an algorithm takes as the input grows. Space complexity is about how much extra memory it uses as the input grows. A fast solution is not always good if it uses too much memory, so I try to balance both. For example, storing results in a hash map can make a solution faster but it uses more memory. In an interview I mention both when I explain my solution.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["complexity", "time", "space"]
  },
  {
    question: "What is an array and when do you use it?",
    answer: "An array is a collection of items stored together in order, and each item has an index starting from zero. I use an array when I need to store a list of similar things, like a list of users or prices. Getting an item by its index is very fast, which is O(1). Adding or removing items in the middle can be slow because the other items have to shift. Arrays are simple, so I use them a lot in everyday code.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["arrays", "data-structures", "basics"]
  },
  {
    question: "What is linear search and when is it useful?",
    answer: "Linear search means checking items one by one from the start until we find what we are looking for. It works on any list, even if the list is not sorted, which is its main advantage. Its time complexity is O(n) because in the worst case we check every item. I use it for small lists or when the data is not sorted. For large sorted data, I would prefer binary search instead.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["searching", "linear-search", "arrays"]
  },
  {
    question: "What is binary search and what does it need to work?",
    answer: "Binary search is a fast way to find an item in a sorted list. It starts in the middle, and if the target is smaller it searches the left half, and if it is bigger it searches the right half. It keeps cutting the search area in half, so its time complexity is O(log n). The most important condition is that the list must be sorted first. I use it when I have sorted data and need a fast search.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["searching", "binary-search", "arrays"]
  },
  {
    question: "What is a stack and where is it used?",
    answer: "A stack is a data structure that works like a pile of plates, where the last item added is the first one removed. This is called Last In First Out, or LIFO. Its main operations are push to add an item and pop to remove the top item. Stacks are used in the undo feature, in browser back buttons, and in function calls. I use a stack when I need to reverse something or track the most recent item first.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["stack", "data-structures", "lifo"]
  },
  {
    question: "What is a queue and where is it used?",
    answer: "A queue is a data structure that works like a line of people waiting, where the first person in line is served first. This is called First In First Out, or FIFO. Its main operations are enqueue to add an item at the back and dequeue to remove an item from the front. Queues are used in print jobs, task scheduling, and handling requests on a server. I use a queue when tasks should be handled in the order they arrived.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["queue", "data-structures", "fifo"]
  },
  {
    question: "What is a linked list and how is it different from an array?",
    answer: "A linked list is a collection of nodes where each node holds a value and a link to the next node. Unlike an array, its items are not stored next to each other in memory. Adding or removing a node in the middle is easy because we only change the links. But finding an item by position is slow because we have to walk through the list from the start. I use a linked list when I need many insertions and deletions and do not need fast random access.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["linked-list", "data-structures", "arrays"]
  },
  {
    question: "What is a hash map and why is it useful?",
    answer: "A hash map stores data as key and value pairs, like a dictionary where you look up a word to find its meaning. It uses a hash function to find where a value is stored, so looking up, adding, and removing items is fast on average, usually O(1). I use a hash map when I need to find something quickly by a key, like a user by their ID. It is also very useful for counting how many times something appears. The main trade-off is that it uses more memory than a simple list.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["hash-map", "data-structures", "lookup"]
  },
  {
    question: "How do you check if a string is a palindrome?",
    answer: "A palindrome is a word or sentence that reads the same forwards and backwards, like madam or level. I can check it with two pointers, one at the start and one at the end, and move them towards the middle while comparing the characters. If any pair does not match, it is not a palindrome. If all pairs match, it is a palindrome. This takes O(n) time and O(1) extra space, which is efficient and easy to explain.",
    category: "DSA",
    difficulty: "Easy",
    tags: ["strings", "palindrome", "two-pointers"]
  },
  {
    question: "How does bubble sort work?",
    answer: "Bubble sort works by comparing neighbouring items again and again and swapping them if they are in the wrong order. After each full pass, the largest unsorted item moves to its correct place at the end, like a bubble rising up. We repeat the passes until no more swaps are needed. Its time complexity is O(n squared) in the worst case, so it is slow for large lists. I would explain it in an interview but use a faster sort like merge sort in real code.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["sorting", "bubble-sort", "algorithms"]
  },
  {
    question: "How does merge sort work and why is it fast?",
    answer: "Merge sort works by dividing the list into smaller halves until each part has only one item, and then merging those parts back together in sorted order. The dividing step is simple, and the merging step compares items and puts them in the right order. Its time complexity is O(n log n) in all cases, which is much faster than bubble sort for large data. The trade-off is that it needs extra memory to hold the merged parts. I use merge sort when I need a reliable and fast sort.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["sorting", "merge-sort", "divide-and-conquer"]
  },
  {
    question: "How does quick sort work?",
    answer: "Quick sort picks one item as a pivot, then moves smaller items to the left of the pivot and larger items to the right. After that, it repeats the same process on the left and right parts until everything is sorted. On average it runs in O(n log n) time, which is why it is used in many libraries. In the worst case it can be O(n squared) if the pivot is always the smallest or largest item. Choosing a good pivot, like a random or middle item, helps avoid that worst case.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["sorting", "quick-sort", "algorithms"]
  },
  {
    question: "What is recursion and when do you use it?",
    answer: "Recursion is when a function calls itself to solve a smaller part of the same problem. Every recursive function needs a base case, which is the simple case where it stops calling itself. Without a base case it would keep calling itself forever and cause a stack overflow. I use recursion for problems that naturally break into smaller similar problems, like tree traversal or factorial. It often makes the code shorter and easier to read, but I always check the base case first.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["recursion", "functions", "basics"]
  },
  {
    question: "What is the difference between recursion and iteration?",
    answer: "Recursion solves a problem by calling a function again and again with smaller inputs, while iteration solves it by repeating a loop. Recursion is often cleaner for problems like trees and graphs, but it uses extra memory on the call stack for each call. Iteration usually uses less memory and is faster for simple repeated tasks. I choose recursion when the problem fits it naturally, and iteration when I want simple and efficient code. In an interview I can explain both and convert one to the other if asked.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["recursion", "iteration", "comparison"]
  },
  {
    question: "What is the two pointers technique?",
    answer: "The two pointers technique uses two index variables that move through a list, usually one from the start and one from the end. It helps solve problems in one pass instead of checking every pair, which saves time. A common example is checking a palindrome or finding two numbers that add up to a target in a sorted list. The pointers move based on a simple condition, like moving the left pointer right when the sum is too small. I use this technique whenever the list is sorted and I need to compare items from both sides.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["two-pointers", "technique", "arrays"]
  },
  {
    question: "How do you reverse an array or a string?",
    answer: "I can reverse an array by using two pointers, one at the start and one at the end, and swapping them while moving towards the middle. This takes O(n) time and O(1) extra space because I change the array in place. For a string in JavaScript, I can split it into an array, reverse it, and join it back, but I would explain the two pointers way in an interview. The two pointers method shows that I understand the logic instead of just using a built-in function. It also works for reversing only part of a list if needed.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["arrays", "strings", "reversing"]
  },
  {
    question: "How do you find duplicates in an array?",
    answer: "The simplest way to find duplicates is to use a hash set and add each item as I go through the array. If I see an item that is already in the set, I know it is a duplicate. This takes O(n) time because I only go through the array once, and it uses O(n) extra space for the set. If I cannot use extra space, I can sort the array first and then check neighbouring items, which takes O(n log n) time. I explain both options in an interview and say which one I would choose and why.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["arrays", "duplicates", "hash-set"]
  },
  {
    question: "What is the difference between a set and a map?",
    answer: "A set stores only unique values, while a map stores key and value pairs. I use a set when I only need to check if something exists or to remove duplicates, like a list of unique emails. I use a map when I need to look up a value by a key, like finding a user by their ID. Both give fast lookups on average, usually O(1). The choice depends on whether I need just the value or a key with its value.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["set", "map", "data-structures"]
  },
  {
    question: "How do you decide which data structure to use?",
    answer: "I first think about what operations I will do most often, like searching, adding, removing, or keeping order. If I need fast lookup by a key, I use a hash map, and if I need items in order I use an array or a list. If I need the smallest or largest item quickly, I think about a heap or a sorted structure. I also think about memory and how simple the code will be to read. In an interview I explain my choice by naming the operations and their Big O, so the interviewer can see my reasoning.",
    category: "DSA",
    difficulty: "Medium",
    tags: ["data-structures", "decision-making", "big-o"]
  },
  {
    question: "What are the three main tree traversals and when do you use each one?",
    answer: "Tree traversal means visiting every node of a tree in a certain order. In inorder traversal I visit the left child, then the node, then the right child, which gives sorted values for a binary search tree. In preorder I visit the node first, then the left and right children, which is useful for copying a tree. In postorder I visit the children first and the node last, which is useful for deleting a tree. All three take O(n) time because each node is visited once. I explain which order I need based on what the problem asks for.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["trees", "traversal", "binary-tree"]
  },
  {
    question: "What is a binary search tree and why is balance important?",
    answer: "A binary search tree is a tree where each node has at most two children, and the left child is smaller than the node while the right child is larger. This order makes searching, adding, and removing fast, usually O(log n) when the tree is balanced. If the tree becomes unbalanced, like a straight line, those operations can become O(n). I use a binary search tree when I need sorted data with fast search and insertion. To keep it balanced, I can use a self-balancing tree or rebuild it when needed.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["trees", "bst", "searching"]
  },
  {
    question: "What is a graph and how do you represent one?",
    answer: "A graph is a set of nodes connected by edges, and it can model things like social networks, maps, and friend connections. Graphs can be directed, where edges go one way, or undirected, where edges go both ways. I can store a graph with an adjacency list, which saves memory for sparse graphs, or an adjacency matrix, which is simple for small dense graphs. Choosing the right representation depends on the size of the graph and the operations I need. In an interview I draw a small example first so the problem is clear.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["graphs", "data-structures", "basics"]
  },
  {
    question: "What is the difference between BFS and DFS?",
    answer: "BFS and DFS are two ways to explore a graph or a tree. BFS uses a queue and visits nodes level by level, starting from the nearest nodes first. DFS uses a stack or recursion and goes as deep as possible down one path before coming back. I use BFS when I need the shortest path in an unweighted graph, like the fewest steps between two people. I use DFS when I need to explore all paths or check if something is connected. Both take O(V plus E) time, where V is nodes and E is edges.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["graphs", "bfs", "dfs"]
  },
  {
    question: "What is dynamic programming in simple words?",
    answer: "Dynamic programming is a technique for solving problems that have overlapping subproblems and an optimal structure. Instead of solving the same small problem again and again, I store its result and reuse it. The classic example is Fibonacci, where the same values are calculated many times without storing them. I first think about the recurrence, which is how a big answer is built from smaller answers, and then I decide between top-down memoization or bottom-up tabulation. It takes practice, so I start with simple examples and build up to harder ones.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["dynamic-programming", "dp", "optimization"]
  },
  {
    question: "What is memoization and when does it help?",
    answer: "Memoization means storing the result of a function call so that if the same input comes again, I return the saved result instead of calculating it again. It is a top-down way of doing dynamic programming, usually with recursion and a cache like a hash map. For example, in Fibonacci, memoization changes the time from exponential to linear because each value is calculated only once. The trade-off is extra memory for the cache. I use it when a recursive solution is easy to write but repeats the same work many times.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["memoization", "dp", "recursion"]
  },
  {
    question: "What is the sliding window technique?",
    answer: "The sliding window technique uses a window of a fixed or changing size that moves across an array or string. Instead of recalculating everything for each position, I add the new item entering the window and remove the item leaving it. This makes many problems run in O(n) time instead of O(n squared). A common example is finding the largest sum of any three numbers in a row. I use it when the problem asks about a continuous part of the data, like a subarray or substring. The key is to update the window carefully as it slides forward.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["sliding-window", "technique", "arrays"]
  },
  {
    question: "What is a greedy algorithm and when does it fail?",
    answer: "A greedy algorithm makes the best local choice at each step and hopes it leads to the best overall answer. It works well for problems like giving change with the fewest coins or picking the most activities that do not overlap. The advantage is that greedy solutions are usually simple and fast. The risk is that a local best choice does not always give a global best answer, so I always check if the greedy choice is safe. In an interview I first test my greedy idea on a few examples before I trust it.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["greedy", "algorithms", "strategy"]
  },
  {
    question: "How do you analyse the time complexity of an algorithm?",
    answer: "To analyse complexity I first count how many times the main operations run as the input size grows. If there is one loop over n items, it is O(n), and if there is a loop inside another loop, it is usually O(n squared). I ignore small constant numbers and keep only the fastest growing term, because that decides the speed for large inputs. I also check the best, average, and worst cases, and I explain which one matters for the problem. Finally, I mention the space used, like extra arrays or recursion depth, so the analysis is complete.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["big-o", "complexity", "analysis"]
  },
  {
    question: "What is the Big O of common operations on arrays, hash maps, trees, and linked lists?",
    answer: "The Big O of common operations depends on the data structure. In an array, getting an item by index is O(1), but inserting in the middle is O(n) because items have to shift. In a hash map, search, insert, and delete are O(1) on average. In a balanced binary search tree, those same operations are O(log n). In a linked list, adding at the start is O(1), but searching for an item is O(n). I remember these by thinking about how each structure stores its data, not by memorising a table blindly.",
    category: "DSA",
    difficulty: "Hard",
    tags: ["big-o", "complexity", "data-structures"]
  }
,
  // ---------- General (new) ----------
  // 30 new questions (10 Easy, 10 Medium, 10 Hard)
  {
    question: "What do git init and git clone do?",
    answer: "Git init creates a new Git repository in a folder so I can start tracking changes in my code. Git clone copies an existing repository from GitHub or another remote place onto my computer. I use init when I start a new project on my own, and clone when I join an existing project or download a repo. After cloning, I get the full project history and all its branches. Both are usually the first Git commands I run on any project.",
    category: "General",
    difficulty: "Easy",
    tags: ["git", "version-control", "basics"]
  },
  {
    question: "What do git add, git commit, and git push do?",
    answer: "Git add moves my changed files into the staging area, which is like preparing the files I want to save. Git commit then saves that staged snapshot into the project history with a short message explaining the change. Git push sends my committed changes from my computer to the remote repository on GitHub. I use this flow every day: add the files, commit with a clear message, and push so my team can see the work. If I forget to push, my work stays only on my computer.",
    category: "General",
    difficulty: "Easy",
    tags: ["git", "commit", "push"]
  },
  {
    question: "What is the difference between Git and GitHub?",
    answer: "Git is a tool that runs on my computer and tracks changes in my code over time. GitHub is a website that hosts Git repositories online so I can store my code, share it, and work with other people. I can use Git without GitHub, but I cannot use GitHub without Git. I push my local Git history to GitHub so my team can pull it and review it. In short, Git is the tool and GitHub is the place where the code lives online.",
    category: "General",
    difficulty: "Easy",
    tags: ["git", "github", "version-control"]
  },
  {
    question: "Tell me about yourself.",
    answer: "I am Zuhair Hussain, a fresh graduate in Software Engineering from the University of Lahore. I completed six months of MERN stack training at Seebiz, where I built a Learning Management System and a Product Management System. My main skills are JavaScript, React, Node.js, Express, and MongoDB, and I enjoy building full-stack web applications. I am now looking for an entry-level role or paid internship where I can learn from a real team and grow as a developer.",
    category: "General",
    difficulty: "Easy",
    tags: ["interview", "introduction", "general"]
  },
  {
    question: "What is your biggest strength?",
    answer: "My biggest strength is that I learn quickly and stay consistent when I am working on a problem. During my training I picked up new tools like MongoDB and JWT by building real projects, not just reading about them. I am also a good team player because I ask questions early and share what I learn with others. I stay calm when something breaks and focus on finding the cause step by step. I believe these strengths help me grow fast in a real work environment.",
    category: "General",
    difficulty: "Easy",
    tags: ["interview", "strengths", "general"]
  },
  {
    question: "What is the software development lifecycle?",
    answer: "The software development lifecycle is the set of steps a team follows to build software, from planning to maintenance. It usually starts with gathering requirements, then design, then coding, then testing, then deployment, and finally maintenance. Each step has a clear purpose, so the team does not skip important work like testing. In my training we followed a similar flow: plan the features, build them, test them, and fix the issues. Knowing the lifecycle helps me understand where my work fits in a bigger project.",
    category: "General",
    difficulty: "Easy",
    tags: ["sdlc", "software-development", "process"]
  },
  {
    question: "What is JSON and where is it used?",
    answer: "JSON stands for JavaScript Object Notation, and it is a simple text format for sending data between a client and a server. It stores data as key and value pairs, like name and age, and also supports arrays and nested objects. I use JSON in APIs because it is easy to read and works with almost every programming language. In JavaScript I use JSON.stringify to turn an object into JSON and JSON.parse to turn JSON back into an object. Most REST APIs I have worked with send and receive JSON.",
    category: "General",
    difficulty: "Easy",
    tags: ["json", "api", "data"]
  },
  {
    question: "What are the main HTTP methods and what does each one do?",
    answer: "HTTP methods tell the server what action I want to do on a resource. GET is used to read data, POST is used to create new data, PUT is used to replace data, PATCH is used to update part of the data, and DELETE is used to remove data. I use GET for fetching a list of users and POST for creating a new user from a form. Using the right method keeps the API clear and predictable for everyone. It also helps other developers understand what each endpoint is supposed to do.",
    category: "General",
    difficulty: "Easy",
    tags: ["http", "rest", "api"]
  },
  {
    question: "What is an API?",
    answer: "An API is a way for two pieces of software to talk to each other using clear rules. For example, my React frontend sends a request to my Node.js backend API to get a list of users, and the backend sends the data back as JSON. I do not need to know how the other side works inside, I just need to know the endpoints and the data format. APIs let teams build the frontend and backend separately and connect them later. Most modern web apps are built around APIs like this.",
    category: "General",
    difficulty: "Easy",
    tags: ["api", "web", "basics"]
  },
  {
    question: "How do you learn a new technology?",
    answer: "When I learn a new technology I start with the official documentation and a small project, not just videos. I build something simple first, like a small app that uses the main features, and I add to it as I understand more. If I get stuck, I search for the error, read Stack Overflow, and try the fix myself before asking someone. I also take short notes so I can remember the important ideas later. This hands-on method helped me learn React and MongoDB during my training.",
    category: "General",
    difficulty: "Easy",
    tags: ["learning", "growth", "general"]
  },
  {
    question: "What are Git branches, merging, and merge conflicts?",
    answer: "A branch is a separate copy of the code where I can work on a feature without changing the main code. I create a branch, make my changes and commits there, and then merge it back into the main branch when the work is done. Merging combines the changes from two branches into one. A merge conflict happens when both branches changed the same lines, and Git cannot decide which change to keep. I fix it by opening the file, choosing the correct lines, and then committing the resolved version.",
    category: "General",
    difficulty: "Medium",
    tags: ["git", "branch", "merge"]
  },
  {
    question: "What is the difference between git pull and git fetch?",
    answer: "Git pull downloads the latest changes from the remote repository and merges them into my current branch. Git fetch only downloads the changes without merging them, so I can look at them first and decide what to do. I use fetch when I want to check what changed before I update my work, and pull when I am ready to bring the changes in. Pull is faster for everyday work, but fetch is safer when I am unsure. Knowing the difference helps me avoid surprise conflicts in my code.",
    category: "General",
    difficulty: "Medium",
    tags: ["git", "pull", "fetch"]
  },
  {
    question: "What is a .gitignore file and why do you use it?",
    answer: "A .gitignore file tells Git which files and folders it should not track, like node_modules, build output, and .env files with secret keys. I add a file to .gitignore so it never gets committed or pushed to GitHub by mistake. This keeps the repository clean and protects sensitive information like passwords and API keys. I always check the .gitignore before my first commit on a new project. If a file was already tracked, I need to remove it from tracking before .gitignore will work for it.",
    category: "General",
    difficulty: "Medium",
    tags: ["git", "gitignore", "best-practices"]
  },
  {
    question: "What is Agile and Scrum?",
    answer: "Agile is a way of building software in small steps, getting feedback often, and improving the product bit by bit. Scrum is one popular Agile method that works in short cycles called sprints, usually one to two weeks long. In Scrum the team has a daily standup to share progress and blockers, and at the end of a sprint they review the work done. I like Agile because problems are found early and the team can change direction if the requirements change. It fits well with web development, where features grow step by step.",
    category: "General",
    difficulty: "Medium",
    tags: ["agile", "scrum", "process"]
  },
  {
    question: "What is your approach to debugging a bug?",
    answer: "When I face a bug I first try to reproduce it so I can see it happen reliably. Then I read the error message carefully and check the console and the network tab to find where the problem is. I narrow it down by testing small parts, adding console logs, and checking the values at each step. Once I find the cause, I fix it and test the same steps again to make sure the bug is really gone. Finally, I check that my fix did not break anything else in the app.",
    category: "General",
    difficulty: "Medium",
    tags: ["debugging", "problem-solving", "testing"]
  },
  {
    question: "What is the difference between unit testing and integration testing?",
    answer: "Unit testing means testing one small part of the code in isolation, like a single function that adds two numbers. Integration testing means testing how different parts work together, like the frontend, the API, and the database. Unit tests are fast and help me find small mistakes early, while integration tests catch problems between parts. I try to write unit tests for important logic first, then add integration tests for the main user flows. Both together give me confidence that the app works as expected.",
    category: "General",
    difficulty: "Medium",
    tags: ["testing", "unit-testing", "integration-testing"]
  },
  {
    question: "What is REST and how does a REST API work?",
    answer: "REST is a set of rules for designing APIs so they are simple and predictable. Each resource, like users or products, has its own URL, and I use HTTP methods like GET, POST, PUT, and DELETE to work with it. REST APIs are usually stateless, which means each request has all the information the server needs. I built REST APIs with Express in my training, with routes for creating, reading, updating, and deleting data. Following REST makes the API easier for frontend developers to understand and use.",
    category: "General",
    difficulty: "Medium",
    tags: ["rest", "api", "backend"]
  },
  {
    question: "What do common HTTP status codes mean?",
    answer: "HTTP status codes tell me the result of a request. A 200 means the request worked, and 201 means something new was created. A 400 means the request was wrong, 401 means the user is not logged in, 403 means they are not allowed, and 404 means the resource was not found. A 500 means something went wrong on the server side. I check these codes first when an API call fails, because they tell me whether the problem is in my request or on the server.",
    category: "General",
    difficulty: "Medium",
    tags: ["http", "status-codes", "api"]
  },
  {
    question: "What are environment variables and why do you use them?",
    answer: "Environment variables are values stored outside the code, like database URLs, API keys, and port numbers. I keep them in a .env file on my computer and read them in Node.js with process.env, so secret values never go into the code or GitHub. This also lets me use different values for development and production without changing the code. For example, my local database URL is different from the live one, but the code stays the same. I always add .env to .gitignore to keep secrets safe.",
    category: "General",
    difficulty: "Medium",
    tags: ["environment-variables", "backend", "security"]
  },
  {
    question: "How do you handle a code review and feedback on your code?",
    answer: "A code review is when another developer reads my code before it is merged, to check for bugs, readability, and best practices. I see it as a chance to learn, not as criticism, so I read the feedback carefully and ask questions if something is unclear. If I disagree, I explain my reason calmly and listen to the other point of view. I also try to review other people's code kindly, pointing out issues clearly and suggesting a fix. Good code reviews make the whole team better and keep the codebase clean.",
    category: "General",
    difficulty: "Medium",
    tags: ["code-review", "feedback", "teamwork"]
  },
  {
    question: "What are git stash and git rebase, and when do you use them?",
    answer: "Git stash saves my uncommitted changes temporarily so I can switch branches or pull new code with a clean working folder. Later I can bring those changes back with git stash pop and continue my work. I use it when I need to quickly fix something on another branch without committing unfinished work. Git rebase moves my commits on top of another branch so the history looks like a straight line instead of many merge commits. I only use rebase on my own local branch, because rebasing a shared branch can confuse my team.",
    category: "General",
    difficulty: "Hard",
    tags: ["git", "stash", "rebase"]
  },
  {
    question: "How does the web work from DNS to response, and what does deployment involve?",
    answer: "When a user types a website address, the browser first asks DNS to turn the domain name into an IP address, like looking up a name in a phone book. Then the browser sends an HTTP request to that server, the server processes it, and sends back a response, usually HTML, CSS, JavaScript, or JSON. The browser then renders the page for the user. For deployment, I push my code to GitHub and deploy the frontend and backend on a hosting service, with environment variables set for the live database. I then test the live site to make sure the frontend can reach the backend and everything works.",
    category: "General",
    difficulty: "Hard",
    tags: ["web", "dns", "deployment"]
  },
  {
    question: "Tell me about a project you built.",
    answer: "One project I built is a Learning Management System during my MERN stack training at Seebiz. It has role-based authentication, so admins, teachers, and students each see different features after logging in. I built the frontend with React, the backend with Node.js and Express, and used MongoDB to store users, courses, and lessons. I used JWT for login and protected the routes so only the right role could access them. The hardest part was managing the different roles cleanly, and it taught me how real full-stack apps are structured.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "projects", "mern"]
  },
  {
    question: "What is your biggest weakness?",
    answer: "One weakness I am working on is that I sometimes spend too long trying to solve a problem alone before asking for help. I realised this during my training, when asking a senior earlier would have saved me hours on a bug. Now I set a time limit for myself: if I am stuck for a while, I write down what I tried and ask for help. I also take notes on the solution so I do not get stuck on the same problem again. I see this as a habit I am actively improving, not something I ignore.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "weakness", "general"]
  },
  {
    question: "Why should we hire you?",
    answer: "You should hire me because I have solid MERN stack skills from my training and real projects to show for them, not just theory. I am a fast learner, I work hard, and I am honest about what I know and what I still need to learn. I am also a good team player who asks questions, takes feedback well, and finishes the work I start. As a fresh graduate I bring fresh energy and I am ready to learn your codebase and processes quickly. I want to grow with your team and contribute from day one.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "hiring", "general"]
  },
  {
    question: "Give an example of working well in a team.",
    answer: "During my training I worked in a small team to build a Learning Management System, and we divided the work by features. I built the authentication and role system while my teammates worked on the course and dashboard parts. We used GitHub to share code, and we reviewed each other's work before merging it. When one teammate was stuck on an API bug, I helped debug it with them instead of just doing my own part. We finished the project on time because we communicated daily and helped each other when needed.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "teamwork", "example"]
  },
  {
    question: "How do you handle a bug when you are close to a deadline?",
    answer: "First I stay calm and try to understand the bug clearly instead of rushing into a fix. I reproduce the bug, check the error, and narrow down the cause as fast as I can. If the bug is small, I fix it and test it right away, and if it is big, I tell my team lead early so we can decide together. I focus on a safe fix that solves the problem without breaking other parts of the app. After the deadline, I go back and check if there is a cleaner long-term solution for the same issue.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "debugging", "deadline"]
  },
  {
    question: "What is the biggest challenge you have faced, and how did you handle it?",
    answer: "My biggest challenge was building role-based authentication in my Learning Management System, because admins, teachers, and students each needed different access. At first I mixed the role checks into every route, which made the code messy and hard to test. I solved it by learning about middleware in Express and writing one check that runs before the route. I also used JWT so the user role came with the login token. It took extra time and reading, but it made the code clean and taught me how to design a feature properly.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "challenge", "problem-solving"]
  },
  {
    question: "Where do you see yourself in five years?",
    answer: "In the next few years I see myself growing into a strong full-stack developer who can own features from start to finish. I want to deepen my skills in React and Node.js, learn more about databases and testing, and understand how larger systems are designed. I also want to learn from senior developers and take on more responsibility as I gain experience. My goal is to become someone the team can rely on for quality work. I am looking for a company where I can learn and grow for the long term.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "career-goals", "general"]
  },
  {
    question: "What questions would you ask the interviewer?",
    answer: "I would ask what the team I am joining works on and what a typical day looks like for a developer in this role. I would also ask how new developers are supported, like mentoring, code reviews, or onboarding. I want to know what success looks like in the first three months so I can focus on the right things. I would ask about the technologies the team uses and how the team handles learning and growth. These questions help me understand if the role is a good fit for me and how I can contribute.",
    category: "General",
    difficulty: "Hard",
    tags: ["interview", "questions", "general"]
  }
];

module.exports = questions;
