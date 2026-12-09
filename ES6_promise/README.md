<div align="center"><img src="https://github.com/ksyv/holbertonschool-web_front_end/blob/main/baniere_holberton.png"></div>

# ES6 Promises

## Table of Contents :

  - [0. Keep every promise you make and only make promises you can keep](#subparagraph0)
  - [1. Don't make a promise...if you know you can't keep it](#subparagraph1)
  - [2. Catch me if you can!](#subparagraph2)
  - [3. Handle multiple successful promises](#subparagraph3)
  - [4. Simple promise](#subparagraph4)
  - [5. Reject the promises](#subparagraph5)
  - [6. Handle multiple promises](#subparagraph6)
  - [7. Load balancer](#subparagraph7)
  - [8. Throw an error](#subparagraph8)
  - [9. Throw error / try catch](#subparagraph9)
  - [10. Await / Async](#subparagraph10)
## Resources

**Read or watch**:

- [Promise](/rltoken/aNukpnQLStWa6kqBScmZuA)
- [JavaScript Promise: An introduction](/rltoken/oE70cO9HPu1lOGuPFzYXXw)
- [Await](/rltoken/7IuGsWrFjpvdJkNJ2nVhNg)
- [Async](/rltoken/dA3jsQCVsvT1tslyo_8HJQ)
- [Throw / Try](/rltoken/J7MhpGC9WLbQXe4Jc5hb8Q)

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](/rltoken/r6SRFxG2oYMlRkvuL9HSmw), __without the help of Google__:

- Promises (how, why, and what)
- How to use the `then`, `resolve`, `catch` methods
- How to use every method of the Promise object
- Throw / Try
- The await operator
- How to use an `async` function

## Requirements
- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using `node 20.x.x` and `npm 9.x.x`
- Allowed editors: `vi`, `vim`, `emacs`, `Visual Studio Code`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should use the `js` extension
- Your code will be tested using `Jest` and the command `npm run test`
- Your code will be verified against lint using ESLint
- All of your functions must be exported

## Setup
### Install NodeJS 20.x.x
(in your home directory): 

```
curl -sL https://deb.nodesource.com/setup_20.x -o nodesource_setup.sh
sudo bash nodesource_setup.sh
sudo apt install nodejs -y
```

```
$ nodejs -v
v20.15.1
$ npm -v
10.7.0
```

### Install Jest, Babel, and ESLint
in your project directory: 

- Install Jest using: `npm install --save-dev jest`
- Install Babel using: `npm install --save-dev babel-jest @babel/core @babel/preset-env @babel/cli`
- Install ESLint using: `npm install --save-dev eslint`

## Files
### `package.json`

<details>
<summary>
Click to show/hide file contents</summary>
<pre>
<code>
{
  "scripts": {
    "lint": "./node_modules/.bin/eslint",
    "check-lint": "lint [0-9]*.js",
    "dev": "npx babel-node",
    "test": "jest",
    "full-test": "./node_modules/.bin/eslint [0-9]*.js && jest"
  },
  "devDependencies": {
    "@babel/core": "^7.6.0",
    "@babel/node": "^7.8.0",
    "@babel/preset-env": "^7.6.0",
    "eslint": "^6.8.0",
    "eslint-config-airbnb-base": "^14.0.0",
    "eslint-plugin-import": "^2.18.2",
    "eslint-plugin-jest": "^22.17.0",
    "jest": "^24.9.0"
  }
}
</code>
</pre>
</details>


### `babel.config.js`

<details>
<summary>
Click to show/hide file contents
</summary>
<pre>
<code>
module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: 'current',
        },
      },
    ],
  ],
};
</code>
</pre>
</details>

### `utils.js` 

Use when you get to tasks requiring `uploadPhoto` and `createUser`.
<details>
<summary>
Click to show/hide file contents
</summary>
<pre>
<code>
export function uploadPhoto() {
  return Promise.resolve({
    status: 200,
    body: 'photo-profile-1',
  });
}

export function createUser() {
  return Promise.resolve({
    firstName: 'Guillaume',
    lastName: 'Salva',
  });
}
</code>
</pre>
</details>

### `.eslintrc.js`

<details>
<summary>Click to show/hide file contents</summary>
<pre>
<code>
module.exports = {
  env: {
    browser: false,
    es6: true,
    jest: true,
  },
  extends: [
    'airbnb-base',
    'plugin:jest/all',
  ],
  globals: {
    Atomics: 'readonly',
    SharedArrayBuffer: 'readonly',
  },
  parserOptions: {
    ecmaVersion: 2018,
    sourceType: 'module',
  },
  plugins: ['jest'],
  rules: {
    'no-console': 'off',
    'no-shadow': 'off',
    'no-restricted-syntax': [
      'error',
      'LabeledStatement',
      'WithStatement',
    ],
  },
  overrides:[
    {
      files: ['*.js'],
      excludedFiles: 'babel.config.js',
    }
  ]
};
</code>
</pre>
</details>


### and... 

Don't forget to run `$ npm install` when you have the `package.json`



## Response Data Format

`uploadPhoto` returns a response with the format

```
{
  status: 200,
  body: 'photo-profile-1',
}
```

`createUser` returns a response with the format

```
{
  firstName: 'Guillaume',
  lastName: 'Salva',
}
```


## Task
### 0. Keep every promise you make and only make promises you can keep <a name='subparagraph0'></a>

Return a Promise using this prototype `function getResponseFromAPI()`

```ruby
bob@dylan:~$ cat 0-main.js
import getResponseFromAPI from "./0-promise.js";

const response = getResponseFromAPI();
console.log(response instanceof Promise);

bob@dylan:~$ 
bob@dylan:~$ npm run dev 0-main.js 
true
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `0-promise.js`

---

### 1. Don't make a promise...if you know you can't keep it <a name='subparagraph1'></a>

Using the prototype below, return a `promise`. The parameter is a `boolean`.

```scss
getFullResponseFromAPI(success)
```

When the argument is:

* `true`
resolve the promise by passing an object with 2 attributes:
`status`: `200`
`body`: `'Success'`
* `false`
reject the promise with an error object with the message `The fake API is not working currently`

Try testing it out for yourself

```ruby
bob@dylan:~$ cat 1-main.js
import getFullResponseFromAPI from './1-promise';

console.log(getFullResponseFromAPI(true));
console.log(getFullResponseFromAPI(false));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 1-main.js 
Promise { { status: 200, body: 'Success' } }
Promise {
  <rejected> Error: The fake API is not working currently
    ...
    ...
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `1-promise.js`

---

### 2. Catch me if you can! <a name='subparagraph2'></a>

Using the function prototype below

```javascript
function handleResponseFromAPI(promise)
```

Append three handlers to the function:

* When the Promise resolves, return an object with the following attributes
`status`: `200`
`body`: `success`
* When the Promise rejects, return an empty `Error` object
* For every resolution, log `Got a response from the API` to the console

```ruby
bob@dylan:~$ cat 2-main.js
import handleResponseFromAPI from "./2-then";

const promise = Promise.resolve();
handleResponseFromAPI(promise);

bob@dylan:~$ 
bob@dylan:~$ npm run dev 2-main.js 
Got a response from the API
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `2-then.js`

---

### 3. Handle multiple successful promises <a name='subparagraph3'></a>

In this file, import `uploadPhoto` and `createUser` from `utils.js`

Knowing that the functions in `utils.js` return promises, use the prototype below to collectively resolve all promises and log `body firstName lastName` to the console.

```javascript
function handleProfileSignup()
```

In the event of an error, log `Signup system offline` to the console

```ruby
bob@dylan:~$ cat 3-main.js
import handleProfileSignup from "./3-all";

handleProfileSignup();

bob@dylan:~$ 
bob@dylan:~$ npm run dev 3-main.js 
photo-profile-1 Guillaume Salva
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `3-all.js`

---

### 4. Simple promise <a name='subparagraph4'></a>

Using the following prototype

```javascript
function signUpUser(firstName, lastName) {
}
```

That returns a resolved promise with this object:

```yaml
{
  firstName: value,
  lastName: value,
}
```

```ruby
bob@dylan:~$ cat 4-main.js
import signUpUser from "./4-user-promise";

console.log(signUpUser("Bob", "Dylan"));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 4-main.js 
Promise { { firstName: 'Bob', lastName: 'Dylan' } }
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `4-user-promise.js`

---

### 5. Reject the promises <a name='subparagraph5'></a>

Write and export a function named `uploadPhoto`. It should accept one argument `fileName` (string).

The function should return a Promise rejecting with an Error and the string `$fileName cannot be processed`

```javascript
export default function uploadPhoto(filename) {

}
```

```ruby
bob@dylan:~$ cat 5-main.js
import uploadPhoto from './5-photo-reject';

console.log(uploadPhoto('guillaume.jpg'));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 5-main.js 
Promise {
  <rejected> Error: guillaume.jpg cannot be processed
  ..
    ..
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `5-photo-reject.js`

---

### 6. Handle multiple promises <a name='subparagraph6'></a>

Import `signUpUser` from `4-user-promise.js` and `uploadPhoto` from `5-photo-reject.js`.

Write and export a function named `handleProfileSignup`. It should accept three arguments `firstName` (string), `lastName` (string), and `fileName` (string). The function should call the two other functions. When the promises are all settled it should return an array with the following structure:

```lua
[
    {
      status: status_of_the_promise,
      value: value or error returned by the Promise
    },
    ...
  ]
```

```ruby
bob@dylan:~$ cat 6-main.js
import handleProfileSignup from './6-final-user';

console.log(handleProfileSignup("Bob", "Dylan", "bob_dylan.jpg"));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 6-main.js 
Promise { <pending> }
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `6-final-user.js`

---

### 7. Load balancer <a name='subparagraph7'></a>

Write and export a function named `loadBalancer`. It should accept two arguments `chinaDownload` (Promise) and `USDownload` (Promise).

The function should return the value returned by the promise that resolved the first.

```javascript
export default function loadBalancer(chinaDownload, USDownload) {

}
```

```typescript
bob@dylan:~$ cat 7-main.js
import loadBalancer from "./7-load_balancer";

const ukSuccess = 'Downloading from UK is faster';
const frSuccess = 'Downloading from FR is faster';

const promiseUK = new Promise(function(resolve, reject) {
    setTimeout(resolve, 100, ukSuccess);
});

const promiseUKSlow = new Promise(function(resolve, reject) {
    setTimeout(resolve, 400, ukSuccess);
});

const promiseFR = new Promise(function(resolve, reject) {
    setTimeout(resolve, 200, frSuccess);
});

const test = async () => {
    console.log(await loadBalancer(promiseUK, promiseFR));
    console.log(await loadBalancer(promiseUKSlow, promiseFR));
}

test();

bob@dylan:~$ 
bob@dylan:~$ npm run dev 7-main.js 
Downloading from UK is faster
Downloading from FR is faster
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `7-load_balancer.js`

---

### 8. Throw an error <a name='subparagraph8'></a>

Write a function named `divideFunction` that will accept two arguments: `numerator` (Number) and `denominator` (Number).

When the `denominator` argument is equal to 0, the function should throw a new error with the message `cannot divide by 0`. Otherwise it should return the numerator divided by the denominator.

```javascript
export default function divideFunction(numerator, denominator) {

}
```

```ruby
bob@dylan:~$ cat 8-main.js
import divideFunction from './8-try';

console.log(divideFunction(10, 2));
console.log(divideFunction(10, 0));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 8-main.js 
5
..../8-try.js:15
  throw Error('cannot divide by 0');
  ^
.....

bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `8-try.js`

---

### 9. Throw error / try catch <a name='subparagraph9'></a>

Write a function named `guardrail` that will accept one argument `mathFunction` (Function).

This function should create and return an array named `queue`.

When the `mathFunction` function is executed, the value returned by the function should be appended to the queue. If this function throws an error, the error message should be appended to the queue. In every case, the message `Guardrail was processed` should be added to the queue.

Example:

```bash
[
  1000,
  'Guardrail was processed',
]
```

```ruby
bob@dylan:~$ cat 9-main.js
import guardrail from './9-try';
import divideFunction from './8-try';

console.log(guardrail(() => { return divideFunction(10, 2)}));
console.log(guardrail(() => { return divideFunction(10, 0)}));

bob@dylan:~$ 
bob@dylan:~$ npm run dev 9-main.js 
[ 5, 'Guardrail was processed' ]
[ 'Error: cannot divide by 0', 'Guardrail was processed' ]
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `9-try.js`

---

### 10. Await / Async <a name='subparagraph10'></a>

Import `uploadPhoto` and `createUser` from `utils.js`

Write an async function named `asyncUploadUser` that will call these two functions and return an object with the following format:

```yaml
{
  photo: response_from_uploadPhoto_function,
  user: response_from_createUser_function,
}
```

If one of the async function fails, return an empty object. Example:

```yaml
{
  photo: null,
  user: null,
}
```

```ruby
bob@dylan:~$ cat 100-main.js
import asyncUploadUser from "./100-await";

const test = async () => {
    const value = await asyncUploadUser();
    console.log(value);
};

test();

bob@dylan:~$ 
bob@dylan:~$ npm run dev 100-main.js 
{
  photo: { status: 200, body: 'photo-profile-1' },
  user: { firstName: 'Guillaume', lastName: 'Salva' }
}
bob@dylan:~$
```

**Repo:**

* GitHub repository: `holbertonschool-web_back_end`
* Directory: `ES6_promise`
* File: `100-await.js`

---


## Authors
Ksyv - [GitHub Profile](https://github.com/ksyv)
