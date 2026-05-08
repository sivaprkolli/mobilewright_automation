import {test, expect } from '@mobilewright/test';
import { ios, type Device } from 'mobilewright';

let device: Device | undefined;

test.beforeAll(async () => {
	device = await ios.launch({ bundleId: 'com.taqelah.demoApp' });
});

test.afterAll(async () => {
	if (device)
		await device.close();
});

test('Verify login and logout functionality @test1', async () => {
	if (!device)
		throw new Error('Device not launched');
	const { screen } = device;
	await screen.getByLabel('Username').fill('emma@demoapp.com');
	await screen.getByLabel('Password').fill('10203040');
	await screen.getByRole('button', { name: 'Login' }).tap();
	await screen.getByLabel('Open navigation menu').tap();
	await screen.swipe('up', { distance: 300 });
	await screen.getByRole('button', { name: 'Logout' }).tap();
	const screenshot = await screen.screenshot();
});




