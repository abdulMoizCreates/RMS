import { chromium } from "@playwright/test";

const baseUrl = "http://localhost:3000";
const browser = await chromium.launch();

let ready = false;
for (let i = 0; i < 30; i += 1) {
  try {
    const res = await fetch(baseUrl);
    if (res.ok) {
      ready = true;
      break;
    }
  } catch {
    // server not up yet
  }
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

if (!ready) {
  await browser.close();
  throw new Error("Dev server did not respond");
}

async function open(path, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

const desktop = await open("/", { width: 1440, height: 900 });
await desktop.screenshot({ path: "D:/tmp/page-desktop.png", fullPage: true });
await desktop.close();

const tablet = await open("/", { width: 834, height: 1112 });
await tablet.close();

const mobile = await open("/", { width: 390, height: 844 });
const landingOverflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
console.log("landing mobile horizontal overflow:", landingOverflow);
await mobile.close();

for (const [name, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["tablet", { width: 834, height: 1112 }],
  ["mobile", { width: 390, height: 844 }],
]) {
  for (const route of [
    "login",
    "register",
    "forgot-password",
    "reset-password",
  ]) {
    const page = await open(`/${route}`, viewport);
    await page.screenshot({
      path: `D:/tmp/auth-${route}-${name}.png`,
      fullPage: true,
    });
    if (name === "mobile") {
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      console.log(`${route} mobile horizontal overflow:`, overflow);
    }
    await page.close();
  }
}

const register = await open("/register", { width: 1440, height: 900 });
await register.getByRole("button", { name: "Create account" }).click();
await register.getByText("Enter your full name.").waitFor();
await register.screenshot({ path: "D:/tmp/auth-register-errors.png" });

await register.getByLabel("Full name").fill("Ayesha Khan");
await register.getByLabel("Email").fill("ayesha@example.com");
await register.getByLabel("Password", { exact: true }).fill("password123");
await register.getByLabel("Confirm password").fill("password123");
await register.getByRole("button", { name: "Create account" }).click();
await register
  .getByText("Authentication is not configured yet.", { exact: false })
  .waitFor();
await register.screenshot({ path: "D:/tmp/auth-register-config.png" });
await register.close();

const login = await open("/login", { width: 1440, height: 900 });
await login.getByRole("button", { name: "Sign in" }).click();
await login.getByText("Enter your email address.").waitFor();
await login.screenshot({ path: "D:/tmp/auth-login-errors.png" });
await login.close();

const loginNotice = await open("/login?authError=link_invalid", {
  width: 1440,
  height: 900,
});
await loginNotice
  .getByText("That email link is invalid or has expired.", { exact: false })
  .waitFor();
await loginNotice.screenshot({ path: "D:/tmp/auth-login-notice.png" });
await loginNotice.close();

const forgot = await open("/forgot-password", { width: 1440, height: 900 });
await forgot.getByRole("button", { name: "Send reset link" }).click();
await forgot.getByText("Enter your email address.").waitFor();
await forgot.screenshot({ path: "D:/tmp/auth-forgot-errors.png" });
await forgot.getByLabel("Email").fill("ayesha@example.com");
await forgot.getByRole("button", { name: "Send reset link" }).click();
await forgot
  .getByText("Authentication is not configured yet.", { exact: false })
  .waitFor();
await forgot.screenshot({ path: "D:/tmp/auth-forgot-config.png" });
await forgot.close();

const reset = await open("/reset-password", { width: 1440, height: 900 });
await reset.getByRole("button", { name: "Update password" }).click();
await reset
  .getByText("Use at least 8 characters for your password.")
  .waitFor();
await reset.screenshot({ path: "D:/tmp/auth-reset-errors.png" });
await reset.getByLabel("New password", { exact: true }).fill("password123");
await reset.getByLabel("Confirm new password").fill("password123");
await reset.getByRole("button", { name: "Update password" }).click();
await reset
  .getByText("Authentication is not configured yet.", { exact: false })
  .waitFor();
await reset.screenshot({ path: "D:/tmp/auth-reset-config.png" });
await reset.close();

await browser.close();
console.log("screenshots saved");
