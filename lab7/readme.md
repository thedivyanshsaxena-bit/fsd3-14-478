# Frontend - Backend
1. create project folder(lab7)
2. create frontend and backend folder within the project folder
3. open terminal and split it two
4. open frontend on the left side of the terminal
5.open backend to the right of the terminal
6. In Backend
      a. initialize backend by `npm init -y`
      b. install nodemon by `npm i nodemon`
      c. open package.json from backend, update `type to module` and script
      d. create app.js 
7. in frontend
      a. npm create vite@latest
      b. enter . as project name
      c. select framework as react from arrow key
      d. select variant as javascript from arrow key
      e. select esList for linting from arrow key 
      f. select install and start the frontend

## Components
1. Simple java or simple js functions return html directory.
2. It must starts with capital letter.
3. It should be treated as html tag.
4. It must be closed. 

## NOTES
does not depends on order , if property is not available then it initialise with null any component include styles

external css : create class in index.css and import it into component
internal css : create property as object '''
''' then apply with stle attribute and pass the object in this method we use 2 curly braces {{}} to pass the object into style attribute ,all the css porperty must be single word for eg : text-align => textAlign

APP.JSX should be minimum code.

By default button in HTML is submit Button.

## Add Tailwind to existing react project 
1. open terminal and go to project frontend folder.
2.install tailwind by 
`npm install tailwindcss @tailwindcss/vite`
3. Open vite.config.js 
4. Add `import tailwindcss from '@tailwindcss/vite';` in first line  
5. Add `tailwindcss()` after react().
6. the file should look like 
```import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})```

7. open src/index.css and remove all contents,then add below line 
`@import "tailwindcss";`
