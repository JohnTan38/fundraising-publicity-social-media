/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

console.log("=== WE CARE COMMUNITY PORTAL: SMOKE TESTS ===");

const REQUIRED_ASSETS = [
  "public/financial-realignment/strategic-financial-realignment-video.mp4",
  "public/financial-realignment/strategic-financial-realignment.pdf",
  "public/social-media/fundraising-publicity-social-media.mp4",
  "public/social-media/fundraising-publicity-infographic.png",
  "public/call-to-action/publicity-awareness-video.mp4",
  "public/call-to-action/publicity-call-to-action-video.mp4",
];

const REQUIRED_COMPONENTS = [
  "app/page.tsx",
  "app/layout.tsx",
  "components/Navbar.tsx",
  "components/Footer.tsx",
  "components/BoardApproval.tsx",
  "components/SocialPublicity.tsx",
  "components/CallToAction.tsx",
  "components/SingaporeHeritageContext.tsx",
  "components/PortalDashboard.tsx",
];

let failed = false;

console.log("\n1. Verifying Component Source Files...");
REQUIRED_COMPONENTS.forEach((filePath) => {
  const fullPath = path.resolve(__dirname, "..", filePath);
  if (fs.existsSync(fullPath)) {
    const stats = fs.statSync(fullPath);
    console.log(`[PASS] ${filePath} found (${stats.size} bytes)`);
  } else {
    console.error(`[FAIL] Required file missing: ${filePath}`);
    failed = true;
  }
});

console.log("\n2. Verifying Media & Document Assets...");
REQUIRED_ASSETS.forEach((filePath) => {
  const fullPath = path.resolve(__dirname, "..", filePath);
  if (fs.existsSync(fullPath)) {
    const stats = fs.statSync(fullPath);
    console.log(`[PASS] ${filePath} found (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
  } else {
    console.error(`[FAIL] Required asset missing: ${filePath}`);
    failed = true;
  }
});

console.log("\n3. Verifying Styling and Environment configs...");
const globalCssPath = path.resolve(__dirname, "../app/globals.css");
if (fs.existsSync(globalCssPath)) {
  const content = fs.readFileSync(globalCssPath, "utf8");
  if (content.includes("glass-panel") && content.includes("gradient-text")) {
    console.log("[PASS] app/globals.css contains correct design system variables");
  } else {
    console.error("[FAIL] app/globals.css does not contain custom premium styling rules");
    failed = true;
  }
} else {
  console.error("[FAIL] app/globals.css is missing");
  failed = true;
}

if (failed) {
  console.error("\n=== SMOKE TEST FAILURE ===");
  process.exit(1);
} else {
  console.log("\n=== ALL SMOKE TESTS COMPLETED SUCCESSFULLY ===");
  process.exit(0);
}
