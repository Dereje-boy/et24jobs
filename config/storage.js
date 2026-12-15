const path = require("path");
const fs = require("fs");

// cPanel account home directory
const HOME_DIR = process.env.HOME || require("os").homedir();

// Persistent storage outside the Git repository
const UPLOAD_ROOT = path.join(HOME_DIR, "persistent-data", "uploads");

const UPLOAD_DIRS = {
  jobs: path.join(UPLOAD_ROOT, "jobs"),
  scholarships: path.join(UPLOAD_ROOT, "scholarships"),
  internships: path.join(UPLOAD_ROOT, "internships"),
};

// Ensure directories exist
Object.values(UPLOAD_DIRS).forEach((directory) => {
  fs.mkdirSync(directory, { recursive: true });
});

module.exports = {
  UPLOAD_ROOT,
  UPLOAD_DIRS,
};
