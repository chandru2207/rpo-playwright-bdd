import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
const { Given, Then, When } = createBdd(test);

Given('User on the edit profile Page {string}', async ({ profilepage }, url) => {
  await profilepage.navigate(url);
});

When('User click edit profile icon', async ({ profilepage, page }) => {
  await profilepage.clickedit();
});

When('User uploaded the image and enter the email', async ({ profilepage }, dataTable) => {
  await profilepage.uploadImage('20250804_094345_RPO_fav_icon_1.png')
  const rows = dataTable.hashes();
  for (const row of rows) {
    await profilepage.updateEmail(row.email)
  }
  await profilepage.clickSave();
});


