// ==========================================
// Task 1: Callback -> Promise -> Async/Await
// ==========================================

// ------------------------------------------
// 1. Original Callback-based functions
// ------------------------------------------

// 1. Simulates reading a file
function readFile(filename, callback) {
  setTimeout(() => {
    if (filename === "missing.txt") callback(new Error("File not found"), null);
    else callback(null, `Contents of ${filename}`);
  }, 500);
}

// 2. Simulates fetching a user
function getUser(userId, callback) {
  setTimeout(() => {
    if (userId <= 0) callback(new Error("Invalid user ID"), null);
    else callback(null, { id: userId, name: "Amina", email: "amina@example.com" });
  }, 300);
}

// 3. Simulates saving to database
function saveToDb(data, callback) {
  setTimeout(() => {
    if (!data.name) callback(new Error("Name is required"), null);
    else callback(null, { ...data, id: Math.floor(Math.random() * 1000), saved: true });
  }, 400);
}

// ------------------------------------------
// 2. Promise-based versions (return a new Promise)
// ------------------------------------------

function readFilePromise(filename) {
  return new Promise((resolve, reject) => {
    readFile(filename, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

function getUserPromise(userId) {
  return new Promise((resolve, reject) => {
    getUser(userId, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

function saveToDbPromise(data) {
  return new Promise((resolve, reject) => {
    saveToDb(data, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

// ------------------------------------------
// 3. Async/Await versions
// ------------------------------------------

async function readFileAsync(filename) {
  return await readFilePromise(filename);
}

async function getUserAsync(userId) {
  return await getUserPromise(userId);
}

async function saveToDbAsync(data) {
  return await saveToDbPromise(data);
}

// ------------------------------------------
// 4. Test Runner for Success and Error Cases
// ------------------------------------------

async function runTests() {
  // --- Test readFile ---
  console.log("=== readFile ===");
  // Callback version test
  await new Promise((resolve) => {
    readFile("data.txt", (err, data) => {
      if (err) console.error("Callback Error:", err.message);
      else console.log(`Callback: ${data}`);
      resolve();
    });
  });

  // Promise version test
  await readFilePromise("data.txt")
    .then((data) => console.log(`Promise: ${data}`))
    .catch((err) => console.error("Promise Error:", err.message));

  // Async/Await version test
  try {
    const data = await readFileAsync("data.txt");
    console.log(`Async/Await: ${data}`);
  } catch (err) {
    console.error("Async/Await Error:", err.message);
  }

  // Error case test
  try {
    await readFileAsync("missing.txt");
  } catch (err) {
    console.log(`Error handling: ${err.message}`);
  }

  console.log();

  // --- Test getUser ---
  console.log("=== getUser ===");
  // Callback version test
  await new Promise((resolve) => {
    getUser(1, (err, user) => {
      if (err) console.error("Callback Error:", err.message);
      else console.log("Callback:", user);
      resolve();
    });
  });

  // Promise version test
  await getUserPromise(1)
    .then((user) => console.log("Promise:", user))
    .catch((err) => console.error("Promise Error:", err.message));

  // Async/Await version test
  try {
    const user = await getUserAsync(1);
    console.log("Async/Await:", user);
  } catch (err) {
    console.error("Async/Await Error:", err.message);
  }

  // Error case test
  try {
    await getUserAsync(-1);
  } catch (err) {
    console.log(`Error handling: ${err.message}`);
  }

  console.log();

  // --- Test saveToDb ---
  console.log("=== saveToDb ===");
  const testData = { name: "Amina", email: "amina@example.com" };

  // Callback version test
  await new Promise((resolve) => {
    saveToDb(testData, (err, savedRecord) => {
      if (err) console.error("Callback Error:", err.message);
      else console.log("Callback:", savedRecord);
      resolve();
    });
  });

  // Promise version test
  await saveToDbPromise(testData)
    .then((savedRecord) => console.log("Promise:", savedRecord))
    .catch((err) => console.error("Promise Error:", err.message));

  // Async/Await version test
  try {
    const savedRecord = await saveToDbAsync(testData);
    console.log("Async/Await:", savedRecord);
  } catch (err) {
    console.error("Async/Await Error:", err.message);
  }

  // Error case test
  try {
    await saveToDbAsync({ email: "missingname@example.com" });
  } catch (err) {
    console.log(`Error handling: ${err.message}`);
  }
}

// Execute tests
runTests();
