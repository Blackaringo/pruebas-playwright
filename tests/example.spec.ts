import { test, expect } from '@playwright/test';
import MainPage from '../pages/mainPage';

test.describe('Test de prueba de funcionalidades pagina busqueda de usuarios en github', () => {

  test('busqueda de usuario existente', async ({ page }) => {
    let mainPage = new MainPage(page);
    const username = 'Blackaringo';
    await mainPage.searchUser(username);
    await expect(mainPage.userNameText).toBeVisible();

  });

  test('seguir usuario', async ({ page }) => {
    let mainPage = new MainPage(page);
    const username = 'Blackaringo';
    await mainPage.searchUser(username);
    await page.waitForTimeout(1000);
    await mainPage.followUser();
    await expect(page).toHaveURL(`https://github.com/${username}`);
  });

  test('lista de seguidores visible', async ({ page }) => {
    let mainPage = new MainPage(page);
    const username = 'Blackaringo';
    await mainPage.searchUser(username);
    await expect(mainPage.followList).toBeVisible();
  });
  
});
