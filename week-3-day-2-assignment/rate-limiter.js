// ==========================================
// Bonus Challenge: Rate Limiter (rateLimitedFetch)
// ==========================================

/**
 * Concurrently fetches URLs up to a maximum concurrency limit.
 * As each request finishes, the next request from the queue is started.
 * Returns results in the original order of the input URLs array.
 *
 * @param {string[]} urls - Array of URLs to fetch
 * @param {number} maxConcurrent - Maximum concurrent active fetches
 * @returns {Promise<any[]>} - Results array ordered matching input URLs
 */
async function rateLimitedFetch(urls, maxConcurrent = 3) {
  const total = urls.length;
  const results = new Array(total);
  let nextIndex = 0;
  let completed = 0;
  let active = 0;

  async function worker() {
    while (nextIndex < total) {
      const currentIndex = nextIndex++;
      const currentUrl = urls[currentIndex];
      active++;

      console.log(`Fetching ${active} of ${total} URLs... (Started URL #${currentIndex + 1})`);

      try {
        const response = await fetch(currentUrl);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        results[currentIndex] = data;
      } catch (error) {
        results[currentIndex] = { error: error.message, url: currentUrl };
      } finally {
        active--;
        completed++;
        console.log(`Completed: ${completed}/${total}`);
      }
    }
  }

  // Spawn pool of workers limited by maxConcurrent (or total if total < maxConcurrent)
  const workerCount = Math.min(maxConcurrent, total);
  const workers = Array.from({ length: workerCount }, () => worker());

  await Promise.all(workers);
  return results;
}

// ------------------------------------------
// Test Execution: 10 URLs with max concurrency of 3
// ------------------------------------------
async function runBonusTest() {
  console.log("=== Rate Limited Fetch Demo ===");
  const urls = Array.from({ length: 10 }, (_, i) => `https://jsonplaceholder.typicode.com/posts/${i + 1}`);

  console.log(`Input: ${urls.length} URLs with max concurrency of 3\n`);

  const startTime = Date.now();
  const results = await rateLimitedFetch(urls, 3);
  const totalTime = Date.now() - startTime;

  console.log("\n=== Final Results Summary ===");
  console.log(`All ${results.length} requests completed in ${totalTime}ms.`);
  console.log("Order verification (checking post IDs in returned array):");
  results.forEach((post, i) => {
    console.log(`Index ${i} -> Post ID: ${post.id}, Title: "${post.title?.slice(0, 30)}..."`);
  });
}

runBonusTest();
