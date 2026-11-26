# Week 3 Day 2 Assignment: Asynchronous JavaScript

A comprehensive implementation covering Callbacks, Promises, Async/Await refactoring, Promise concurrency methods (`Promise.all`, `Promise.race`, `Promise.allSettled`), Fetch with Exponential Backoff Retries, and a Concurrency-Controlled Rate Limiter.

---

## 📁 Repository Structure

```
week-3-day-2-assignment/
├── callbacks-to-async.js  # Task 1: Callback -> Promise -> Async/Await refactor
├── race.js                # Task 2: API Race & Concurrency (Promise.all, race, allSettled)
├── retry.js               # Task 3: Fetch with Retry & Exponential Backoff
├── rate-limiter.js        # Bonus Challenge: Concurrency-controlled fetch
├── package.json           # Project metadata & npm runner scripts
├── .gitignore             # Standard ignore rules
└── README.md              # Documentation & verified sample output
```

---

## 🚀 Running the Tasks

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended for native `fetch`).

From the `week-3-day-2-assignment` directory:

### Task 1: Callbacks to Promises and Async/Await
```bash
node callbacks-to-async.js
# or
npm run task1
```

### Task 2: API Race & Concurrency
```bash
node race.js
# or
npm run task2
```

### Task 3: Fetch with Retry & Exponential Backoff
```bash
node retry.js
# or
npm run task3
```

### Bonus: Rate Limiter
```bash
node rate-limiter.js
# or
npm run bonus
```

---

## 📋 Task Details & Verified Output

### Task 1: Callback → Promise → Async/Await (`callbacks-to-async.js`)

Refactors 3 callback-based functions (`readFile`, `getUser`, `saveToDb`) to:
1. Return explicit `Promise` objects.
2. Use modern `async` / `await` syntax.
3. Handle both successful results and error states with `try...catch`.

#### Sample Output:
```text
=== readFile ===
Callback: Contents of data.txt
Promise: Contents of data.txt
Async/Await: Contents of data.txt
Error handling: File not found

=== getUser ===
Callback: { id: 1, name: 'Amina', email: 'amina@example.com' }
Promise: { id: 1, name: 'Amina', email: 'amina@example.com' }
Async/Await: { id: 1, name: 'Amina', email: 'amina@example.com' }
Error handling: Invalid user ID

=== saveToDb ===
Callback: { name: 'Amina', email: 'amina@example.com', id: 333, saved: true }
Promise: { name: 'Amina', email: 'amina@example.com', id: 731, saved: true }
Async/Await: { name: 'Amina', email: 'amina@example.com', id: 87, saved: true }
Error handling: Name is required
```

---

### Task 2: API Race (`race.js`)

Simultaneously queries three public endpoints (`/posts/1`, `/users/1`, `/todos/1`):
- `Promise.all()` to fire all requests in parallel and measure total elapsed time.
- `Promise.race()` to identify the fastest responding endpoint and report its latency.
- Individual execution times recorded and printed for each resource.
- `Promise.allSettled()` demonstration showing resilient handling when an endpoint fails (returns status for both fulfilled and rejected requests).

#### Sample Output:
```text
=== Promise.all Results ===
Post: {
  userId: 1,
  id: 1,
  title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
  body: 'quia et suscipit...'
}
User: {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'Sincere@april.biz',
  ...
}
Todo: { userId: 1, id: 1, title: 'delectus aut autem', completed: false }
All completed in: 595ms

=== Promise.race Winner ===
Fastest API: users (178ms)

=== Individual Timings ===
posts: 594ms
users: 545ms
todos: 544ms

=== Promise.allSettled Results (With Potential Failure) ===
- posts: fulfilled (178ms)
- users: fulfilled (541ms)
- todos: fulfilled (538ms)
- missingRoute: rejected (Reason: Failed to fetch missingRoute: HTTP 404)
```

---

### Task 3: Fetch with Retry and Exponential Backoff (`retry.js`)

Implements `fetchWithRetry(url, maxRetries = 3)`:
- Exponential backoff delay calculation: `Math.pow(2, attempt - 1) * 1000` (Attempt 1: 1s, Attempt 2: 2s, Attempt 3: 4s).
- Detailed console logging on each retry attempt.
- Successfully parses JSON on HTTP success (`response.ok`).
- Throws a descriptive error upon reaching `maxRetries` with total elapsed time and HTTP failure cause.

#### Sample Output:
```text
Fetching https://jsonplaceholder.typicode.com/posts/1...
Attempt 1 of 3: Success!
Data: {
  userId: 1,
  id: 1,
  title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
  body: 'quia et suscipit...'
}

------------------------------------------

Fetching https://jsonplaceholder.typicode.com/nonexistent...
Attempt 1 of 3 failed. Retrying in 1000ms...
Attempt 2 of 3 failed. Retrying in 2000ms...
Attempt 3 of 3 failed.
Error: Failed after 3 attempts (3728ms elapsed): HTTP 404
```

---

### Bonus Challenge: Concurrency Rate Limiter (`rate-limiter.js`)

Implements `rateLimitedFetch(urls, maxConcurrent = 3)`:
- Accepts an array of URLs and throttles active network calls to `maxConcurrent`.
- As soon as any in-flight request finishes, pulls the next URL from the pending queue.
- Preserves the exact index order of the original URLs in the returned array.
- Live progress logging (`Fetching 3 of 10 URLs...`, `Completed: 5/10`).

#### Sample Output:
```text
=== Rate Limited Fetch Demo ===
Input: 10 URLs with max concurrency of 3

Fetching 1 of 10 URLs... (Started URL #1)
Fetching 2 of 10 URLs... (Started URL #2)
Fetching 3 of 10 URLs... (Started URL #3)
Completed: 1/10
Fetching 3 of 10 URLs... (Started URL #4)
Completed: 2/10
Fetching 3 of 10 URLs... (Started URL #5)
Completed: 3/10
Fetching 3 of 10 URLs... (Started URL #6)
Completed: 4/10
Fetching 3 of 10 URLs... (Started URL #7)
Completed: 5/10
Fetching 3 of 10 URLs... (Started URL #8)
Completed: 6/10
Fetching 3 of 10 URLs... (Started URL #9)
Completed: 7/10
Fetching 3 of 10 URLs... (Started URL #10)
Completed: 8/10
Completed: 9/10
Completed: 10/10

=== Final Results Summary ===
All 10 requests completed in 1254ms.
Order verification (checking post IDs in returned array):
Index 0 -> Post ID: 1, Title: "sunt aut facere repellat provi..."
Index 1 -> Post ID: 2, Title: "qui est esse..."
Index 2 -> Post ID: 3, Title: "ea molestias quasi exercitatio..."
Index 3 -> Post ID: 4, Title: "eum et est occaecati..."
Index 4 -> Post ID: 5, Title: "nesciunt quas odio..."
Index 5 -> Post ID: 6, Title: "dolorem eum magni eos aperiam ..."
Index 6 -> Post ID: 7, Title: "magnam facilis autem..."
Index 7 -> Post ID: 8, Title: "dolorem dolore est ipsam..."
Index 8 -> Post ID: 9, Title: "nesciunt iure omnis dolorem te..."
Index 9 -> Post ID: 10, Title: "optio molestias id quia eum..."
```

---

## 📤 Submission Steps to GitHub

1. Initialize git and commit your files:
   ```bash
   cd "C:\Users\ADMIN\Week3_2 Assignment\week-3-day-2-assignment"
   git init
   git add .
   git commit -m "Complete Week 3 Day 2 Assignment: Tasks 1-3 and Bonus Rate Limiter"
   ```

2. Create a new repository named `week-3-day-2-assignment` on [GitHub](https://github.com/new).

3. Link the remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/week-3-day-2-assignment.git
   git push -u origin main
   ```

4. Share your repository link on the Discord **#assignments** channel.
