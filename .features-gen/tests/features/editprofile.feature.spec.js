// Generated from: tests\features\editprofile.feature
import { test } from "../../../tests/fixtures/fixture.js";

test.describe('Profile update verification', () => {

  test.beforeEach('Background: Verify login with the valid credentials with password', async ({ Given, loginpage, page, When, And, Then }) => {
    await Given('User on the login Page', null, { loginpage, page }); 
    await When('User enter the valid phone "9080928402" and password "Chandru@123"', null, { loginpage }); 
    await And('User click on the login button', null, { loginpage }); 
    await Then('User should get the success message - "Login successful! Welcome, Chandru S T."', null, { loginpage, page }); 
    await Then('User should redirect to the Home Page', null, { loginpage, page }); 
  });
  
  test('Verify the profile update with image and email', async ({ Given, profilepage, When, page, And, Then, loginpage }) => { 
    await Given('User on the edit profile Page "https://dev.rpo.ae/en/settings/profile"', null, { profilepage }); 
    await When('User click edit profile icon', null, { profilepage, page }); 
    await And('User uploaded the image and enter the email', {"dataTable":{"rows":[{"cells":[{"value":"email"}]},{"cells":[{"value":"chandr172@gmail.com"}]}]}}, { profilepage }); 
    await Then('User should get the success message - "Profile updated successfully"', null, { loginpage, page }); 
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use('tests\\features\\editprofile.feature'),
  $bddFileData: ({}, use) => use(bddFileData),
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User on the login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enter the valid phone \"9080928402\" and password \"Chandru@123\"","isBg":true,"stepMatchArguments":[{"group":{"start":27,"value":"\"9080928402\"","children":[{"start":28,"value":"9080928402","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":53,"value":"\"Chandru@123\"","children":[{"start":54,"value":"Chandru@123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And User click on the login button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then User should get the success message - \"Login successful! Welcome, Chandru S T.\"","isBg":true,"stepMatchArguments":[{"group":{"start":38,"value":"\"Login successful! Welcome, Chandru S T.\"","children":[{"start":39,"value":"Login successful! Welcome, Chandru S T.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then User should redirect to the Home Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given User on the edit profile Page \"https://dev.rpo.ae/en/settings/profile\"","stepMatchArguments":[{"group":{"start":30,"value":"\"https://dev.rpo.ae/en/settings/profile\"","children":[{"start":31,"value":"https://dev.rpo.ae/en/settings/profile","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When User click edit profile icon","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And User uploaded the image and enter the email","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then User should get the success message - \"Profile updated successfully\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Profile updated successfully\"","children":[{"start":39,"value":"Profile updated successfully","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end