// ==========================================
// Task 3: Fetch with Retry and Exponential Backoff
// ==========================================

/**
 * Fetches a URL with automatic retries and exponential backoff.
 * @param {string} url - Target URL to fetch
 * @param {number} maxRetries - Maximum number of attempts allowed
 * @returns {Promise<any>} - Resolved JSON response data
 */
async function fetchWithRetry(url, maxRetries = 3) {
  const startTime = Date.now();

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      console.log(`Attempt ${attempt} of ${maxRetries}: Success!`);
      return data;
    } catch (error) {
      if (attempt === maxRetries) {
        const totalElapsed = Date.now() - startTime;
        console.log(`Attempt ${attempt} of ${maxRetries} failed.`);
        throw new Error(`Failed after ${maxRetries} attempts (${totalElapsed}ms elapsed): ${error.message}`);
      }

      // Exponential backoff: attempt 1 -> 1000ms, attempt 2 -> 2000ms, attempt 3 -> 4000ms
      const waitTime = Math.pow(2, attempt - 1) * 1000;
      console.log(`Attempt ${attempt} of ${maxRetries} failed. Retrying in ${waitTime}ms...`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
  }
}

// ------------------------------------------
// Test Execution
// ------------------------------------------
async function runRetryTests() {
  // 1. Test with valid URL
  const validUrl = "https://jsonplaceholder.typicode.com/posts/1";
  console.log(`Fetching ${validUrl}...`);
  try {
    const data = await fetchWithRetry(validUrl, 3);
    console.log("Data:", data);
  } catch (error) {
    console.error("Error:", error.message);
  }

  console.log("\n------------------------------------------\n");

  // 2. Test with invalid URL (should retry 3 times and fail)
  const invalidUrl = "https://jsonplaceholder.typicode.com/nonexistent";
  console.log(`Fetching ${invalidUrl}...`);
  try {
    const data = await fetchWithRetry(invalidUrl, 3);
    console.log("Data:", data);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

runRetryTests();
