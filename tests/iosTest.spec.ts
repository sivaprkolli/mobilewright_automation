import { test, expect } from '@mobilewright/test';

//test.use({ bundleId: 'com.taqelah.demoApp', video: 'on' });

test('Login and Logout @ll1', async ({ device, screen, bundleId }) => {
  
//  await device.terminateApp(bundleId).catch(() => {});
    await device.launchApp("com.taqelah.demoApp");
	await screen.getByLabel('Username').fill('emma@demoapp.com');
	await screen.getByLabel('Password').fill('10203040');
	await screen.getByRole('button', { name: 'Login' }).tap();
	await screen.getByLabel('Open navigation menu').tap();
	await screen.swipe('up', { distance: 300 });
	await screen.getByRole('button', { name: 'Logout' }).tap();

    await expect(screen.getByText('DemoApp')).toBeVisible();
});