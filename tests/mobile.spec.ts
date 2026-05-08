import { test, expect } from "@mobilewright/test";
import { ios, type Device } from "mobilewright";

let device: Device | undefined;

test.beforeAll(async () => {
  device = await ios.launch({ bundleId: "com.taqelah.demoApp" });
});

test.afterAll(async () => {
  if (device) await device.close();
});

test("Verify login and logout functionality @test1", async () => {
  if (!device) throw new Error("Device not launched");
  const { screen } = device;
  await screen.getByLabel("Username").fill("emma@demoapp.com");
  await screen.getByLabel("Password").fill("10203040");
  await screen.getByRole("button", { name: "Login" }).tap();
  await screen.getByLabel("Open navigation menu").tap();
  await screen.swipe("up", { distance: 300 });
  await screen.getByRole("button", { name: "Logout" }).tap();
  const screenshot = await screen.screenshot();
});

test("Add a product to cart and verify @test2", async () => {
  if (!device) throw new Error("Device not launched");
  const { screen } = device;
  await screen.getByLabel("Username").fill("emma@demoapp.com");
  await screen.getByLabel("Password").fill("10203040");
  await screen.getByRole("button", { name: "Login" }).tap();
  await screen.getByLabel("View All").tap();

  for (let i = 0; i < 15; i++) {
    if (await screen.getByLabel("Olive Shirt Dress\n$89.99").isVisible()) {
      break;
    } else {
      await screen.swipe("up", { distance: 100 });
    }
  }
  await screen.swipe("up", { distance: 30 });

  //await screen.getByLabel("Boho Wrap Dress").tap();
  //await screen.getByText("Boho Wrap Dress").tap();
  //await screen.getByRole("image", { name: "Boho Wrap Dress" }).tap();
  //await screen.getByType("button").nth(3).tap();
  await screen.getByLabel("Olive Shirt Dress\n$89.99").tap();
  await screen.getByRole("button", { name: "Add to Cart" }).tap();
  await screen.getByRole("button", { name: "VIEW CART" }).tap();
  await screen.getByLabel("Proceed to Checkout").tap();
  await expect(screen.getByText("Enter your shipping details")).toBeVisible();
});
