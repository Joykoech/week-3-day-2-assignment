// ==========================================
// Task 2: API Race (Promise.all, Promise.race, Promise.allSettled)
// ==========================================

const ENDPOINTS = [
  { name: "posts", label: "Post", url: "https://jsonplaceholder.typicode.com/posts/1" },
  { name: "users", label: "User", url: "https://jsonplaceholder.typicode.com/users/1" },
  { name: "todos", label: "Todo", url: "https://jsonplaceholder.typicode.com/todos/1" },
];

/**
 * Helper to fetch an API and record response time
 */
async function timedFetch(name, url, label = name) {
  const start = Date.now();
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${name}: HTTP ${response.status}`);
  }
  const data = await response.json();
  const duration = Date.now() - start;
  return { name, label, url, data, duration };
}

async function runApiRace() {
  // ----------------------------------------------------
  // 1. Promise.all() - Fetch all simultaneously
  // ----------------------------------------------------
  console.log("=== Promise.all Results ===");
  const startTime = Date.now();
  const allResults = await Promise.all(
    ENDPOINTS.map((ep) => timedFetch(ep.name, ep.url, ep.label))
  );
  const endTime = Date.now();

  for (const item of allResults) {
    console.log(`${item.label}:`, item.data);
  }
  console.log(`All completed in: ${endTime - startTime}ms\n`);

  // ----------------------------------------------------
  // 2. Promise.race() - Determine which API responds first
  // ----------------------------------------------------
  console.log("=== Promise.race Winner ===");
  // Trigger fresh requests so race measures from identical start
  const winner = await Promise.race(
    ENDPOINTS.map((ep) => timedFetch(ep.name, ep.url, ep.label))
  );
  console.log(`Fastest API: ${winner.name} (${winner.duration}ms)\n`);

  // ----------------------------------------------------
  // 3. Individual Timings (from the simultaneous run)
  // ----------------------------------------------------
  console.log("=== Individual Timings ===");
  for (const item of allResults) {
    console.log(`${item.name}: ${item.duration}ms`);
  }
  console.log();

  // ----------------------------------------------------
  // 4. Promise.allSettled() - Demonstrating handling failures
  // ----------------------------------------------------
  console.log("=== Promise.allSettled Results (With Potential Failure) ===");
  const testEndpoints = [
    ...ENDPOINTS,
    { name: "missingRoute", label: "Missing", url: "https://jsonplaceholder.typicode.com/nonexistent-route-404" },
  ];

  const settledResults = await Promise.allSettled(
    testEndpoints.map((ep) => timedFetch(ep.name, ep.url, ep.label))
  );

  settledResults.forEach((result, idx) => {
    const epName = testEndpoints[idx].name;
    if (result.status === "fulfilled") {
      console.log(`- ${epName}: ${result.status} (${result.value.duration}ms)`);
    } else {
      console.log(`- ${epName}: ${result.status} (Reason: ${result.reason.message})`);
    }
  });
}

// Execute
runApiRace().catch(console.error);
