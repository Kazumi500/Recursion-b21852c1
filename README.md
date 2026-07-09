<div align="center">

# Recursion-b21852c1

</div>
<div align="center">
  <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener">
    <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge&logo=opensourceinitiative" alt="License: MIT" />
  </a>
  <a href="https://github.com/Kazumi500/Recursion-b21852c1/commits" target="_blank" rel="noopener">
    <img src="https://img.shields.io/github/last-commit/Kazumi500/Recursion-b21852c1?style=for-the-badge&logo=github" alt="Last Commit" />
  </a>
  <a href="https://github.com/Kazumi500/Recursion-b21852c1" target="_blank" rel="noopener">
    <img src="https://img.shields.io/github/repo-size/Kazumi500/Recursion-b21852c1?style=for-the-badge&logo=github" alt="Repo Size" />
  </a>
  <a href="https://nodejs.org" target="_blank" rel="noopener">
    <img src="https://img.shields.io/badge/node-%3E%3D20-brightgreen?style=for-the-badge&logo=nodedotjs" alt="Node" />
  </a>
</div>



 ## 🛠️ Tech Stack
 
<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest" />
  <img src="https://img.shields.io/badge/Babel-F9DC3E?style=for-the-badge&logo=babel&logoColor=black" alt="Babel" />
  <img src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm" />
</div>


---

Practice recursive algorithm implementations with Fibonacci and Merge Sort in JavaScript.

## Features

- **`fibs(n)`** — Generate the first n Fibonacci numbers iteratively
- **`fibsRec(n)`** — Generate the first n Fibonacci numbers recursively
- **`mergeSort(arr)`** — Sort an array of numbers using recursive merge sort

## Requirements

- Node.js >= 20
- npm

## Install

Clone the repo and install dependencies:

```bash
git clone git@github.com:Kazumi500/Recursion-b21852c1.git
cd Recursion-b21852c1
npm install
```

## Usage

```js
import { fibs, fibsRec } from './fibonacci.js';
import mergeSort from './mergeSort.js';

fibs(8);      // [0, 1, 1, 2, 3, 5, 8, 13]
fibsRec(8);   // [0, 1, 1, 2, 3, 5, 8, 13]

mergeSort([3, 2, 1, 13, 8, 5, 0, 1]);
// [0, 1, 1, 2, 3, 5, 8, 13]
```

Run tests:

```bash
npm test
```

## API

### `fibs(n)`

Returns an array of the first `n` Fibonacci numbers using iteration.

| Param | Type | Description |
|-------|------|-------------|
| n | `number` | How many Fibonacci numbers to generate |

### `fibsRec(n)`

Returns an array of the first `n` Fibonacci numbers using recursion.

| Param | Type | Description |
|-------|------|-------------|
| n | `number` | How many Fibonacci numbers to generate |

### `mergeSort(arr)`

Returns a new array sorted in ascending order using recursive merge sort.

| Param | Type | Description |
|-------|------|-------------|
| arr | `number[]` | Array of numbers to sort |

## License

MIT
