// Boost X Dec 18 entry validator.
//
// The make.fun harness runs this program inside its grading container,
// where the repository sits at /bot and results belong in /output.
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR point at stand-in
// folders so the same code can be exercised from a checkout.
//
// The job is deliberately small: read POSTS.json, make sure it names
// one to four quote posts on X from a single account, then copy the
// file into the output folder untouched. Anything malformed stops the
// run with a non-zero exit code so the entry is never scored on a
// broken list.

const fs = require("fs");
const path = require("path");

const inputFolder = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// A status link is https://x.com/<handle>/status/<digits>, with an
// optional trailing slash tolerated because X itself sometimes shows
// links that way when they are copied from the address bar.
const STATUS_LINK = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(message) {
  console.error("POSTS.json rejected: " + message);
  process.exit(1);
}

function readPostsFile(folder) {
  const filePath = path.join(folder, "POSTS.json");
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    fail("cannot read " + filePath + " (" + err.message + ")");
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail("POSTS.json is not valid JSON (" + err.message + ")");
  }
  return { raw, parsed };
}

function checkShape(parsed) {
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail('expected an object like {"posts": [...]}');
  }
  const posts = parsed.posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array of status links');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail("expected 1 to 4 posts, found " + posts.length);
  }
  return posts;
}

function checkLinks(posts) {
  const seenLinks = new Set();
  const seenIds = new Set();
  let handle = null;

  posts.forEach(function (link, index) {
    const slot = "post " + (index + 1);
    if (typeof link !== "string") {
      fail(slot + " is not a string");
    }
    const match = STATUS_LINK.exec(link.trim());
    if (!match) {
      fail(slot + " is not an X status link: " + link);
    }
    const linkHandle = match[1];
    const statusId = match[2];

    if (handle === null) {
      handle = linkHandle;
    } else if (linkHandle.toLowerCase() !== handle.toLowerCase()) {
      fail(slot + " is by @" + linkHandle + ", but earlier posts are by @" + handle);
    }
    // Compare links with any trailing slash stripped, so the same
    // post pasted in both spellings still counts as a duplicate.
    const normalized = link.trim().replace(/\/$/, "");
    if (seenLinks.has(normalized)) {
      fail(slot + " repeats an earlier link");
    }
    if (seenIds.has(statusId)) {
      fail(slot + " repeats status id " + statusId);
    }
    seenLinks.add(normalized);
    seenIds.add(statusId);
  });

  return handle;
}

function main() {
  const { raw, parsed } = readPostsFile(inputFolder);
  const posts = checkShape(parsed);
  const handle = checkLinks(posts);

  fs.mkdirSync(outputFolder, { recursive: true });
  const destination = path.join(outputFolder, "POSTS.json");
  // Write the original bytes back out so the copy is byte-identical
  // to the repository file the house reads for itself.
  fs.writeFileSync(destination, raw);

  console.log("POSTS.json accepted: " + posts.length + " quote(s) by @" + handle);
  posts.forEach(function (link, index) {
    console.log("  " + (index + 1) + ") " + link);
  });
  console.log("Verified copy written to " + destination);
}

main();
