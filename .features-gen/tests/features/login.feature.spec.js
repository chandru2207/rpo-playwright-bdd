// Generated from: tests\features\login.feature
import { test } from "../../../tests/fixtures/fixture.js";

test.describe('Test suite for the Login process', () => {

  test('Verify login with the valid credentials with password', async ({ Given, loginpage, page, When, And, Then }) => { 
    await Given('User on the login Page', null, { loginpage, page }); 
    await When('User enter the valid phone "9080928402" and password "Chandru@123"', null, { loginpage }); 
    await And('User click on the login button', null, { loginpage }); 
    await Then('User should get the success message - "Login successful! Welcome"', null, { loginpage, page }); 
    await Then('User should redirect to the Home Page', null, { loginpage, page }); 
  });

  test('Verify login with password with the empty credentials', async ({ Given, loginpage, page, When, Then }) => { 
    await Given('User on the login Page', null, { loginpage, page }); 
    await When('User click on the login button with blank fields', null, { loginpage }); 
    await Then('User should get the error messages - "Phone number is required" and "Password is required"', null, { loginpage, page }); 
  });

  test('Verify login with the valid credentials with OTP', async ({ Given, loginpage, When, page, And, Then }) => { 
    await Given('User on the login Page and click login with OTP', null, { loginpage }); 
    await When('User enter the valid phone "9080928402" and click on Send OTP', null, { loginpage, page }); 
    await And('User enter the valid OTP for "9080928402" and click on verify button', null, { loginpage }); 
    await Then('User should get the success message - "Login successful! Welcome, Chandru S T."', null, { loginpage, page }); 
  });

  test.describe('Verify login with the multiple credentials', () => {

    test('Example #1', async ({ Given, loginpage, page, When, And, Then }) => { 
      await Given('User on the login Page', null, { loginpage, page }); 
      await When('User enter the valid phone "9080928402" and password "Chandru@123"', null, { loginpage }); 
      await And('User click on the login button', null, { loginpage }); 
      await Then('User should get the success message - "Login successful! Welcome"', null, { loginpage, page }); 
      await Then('User should redirect to the Home Page', null, { loginpage, page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use('tests\\features\\login.feature'),
  $bddFileData: ({}, use) => use(bddFileData),
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User on the login Page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enter the valid phone \"9080928402\" and password \"Chandru@123\"","stepMatchArguments":[{"group":{"start":27,"value":"\"9080928402\"","children":[{"start":28,"value":"9080928402","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":53,"value":"\"Chandru@123\"","children":[{"start":54,"value":"Chandru@123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And User click on the login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then User should get the success message - \"Login successful! Welcome\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Login successful! Welcome\"","children":[{"start":39,"value":"Login successful! Welcome","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then User should redirect to the Home Page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given User on the login Page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When User click on the login button with blank fields","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then User should get the error messages - \"Phone number is required\" and \"Password is required\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Phone number is required\"","children":[{"start":38,"value":"Phone number is required","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":68,"value":"\"Password is required\"","children":[{"start":69,"value":"Password is required","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given User on the login Page and click login with OTP","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When User enter the valid phone \"9080928402\" and click on Send OTP","stepMatchArguments":[{"group":{"start":27,"value":"\"9080928402\"","children":[{"start":28,"value":"9080928402","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"And User enter the valid OTP for \"9080928402\" and click on verify button","stepMatchArguments":[{"group":{"start":29,"value":"\"9080928402\"","children":[{"start":30,"value":"9080928402","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then User should get the success message - \"Login successful! Welcome, Chandru S T.\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Login successful! Welcome, Chandru S T.\"","children":[{"start":39,"value":"Login successful! Welcome, Chandru S T.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":29,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":30,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given User on the login Page","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When User enter the valid phone \"9080928402\" and password \"Chandru@123\"","stepMatchArguments":[{"group":{"start":27,"value":"\"9080928402\"","children":[{"start":28,"value":"9080928402","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":53,"value":"\"Chandru@123\"","children":[{"start":54,"value":"Chandru@123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And User click on the login button","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then User should get the success message - \"Login successful! Welcome\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Login successful! Welcome\"","children":[{"start":39,"value":"Login successful! Welcome","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then User should redirect to the Home Page","stepMatchArguments":[]}]},
]; // bdd-data-end