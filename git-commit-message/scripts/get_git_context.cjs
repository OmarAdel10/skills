const { execSync } = require("child_process");

try {
  const branch = execSync("git branch --show-current", {
    encoding: "utf8",
  }).trim();
  const diff = execSync("git diff --staged", { encoding: "utf8" }).trim();

  if (!diff) {
    console.log(
      "Error: No staged changes found. Please stage your changes before running this skill.",
    );
    process.exit(1);
  }

  console.log(`Current Branch: ${branch}`);
  console.log("\nStaged Changes:");
  console.log("```diff\n");
  console.log(diff);
  console.log("\n```");
} catch (error) {
  console.error(`Error: Failed to retrieve git context. ${error.message}`);
  process.exit(1);
}
