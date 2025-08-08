// Generated from: tests\features\resgister.feature
import { test } from "../../../tests/fixtures/fixture.js";

test.describe('Verify the Registeration process', () => {

  test('Verify the Register form with name blank field', async ({ Given, registerpage, When, And, Then, passwordpage }) => { 
    await Given('User on the Register page "https://dev.rpo.ae/en/register"', null, { registerpage }); 
    await When('User leaves blank Name field', null, { registerpage }); 
    await And('User enters Phone "9890908709"', null, { registerpage }); 
    await And('User enters Password "Chandru@123"', null, { registerpage }); 
    await And('User click on the Register button', null, { registerpage }); 
    await Then('User should get the error message - "Name is required"', null, { passwordpage }); 
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use('tests\\features\\resgister.feature'),
  $bddFileData: ({}, use) => use(bddFileData),
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User on the Register page \"https://dev.rpo.ae/en/register\"","stepMatchArguments":[{"group":{"start":26,"value":"\"https://dev.rpo.ae/en/register\"","children":[{"start":27,"value":"https://dev.rpo.ae/en/register","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User leaves blank Name field","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And User enters Phone \"9890908709\"","stepMatchArguments":[{"group":{"start":18,"value":"\"9890908709\"","children":[{"start":19,"value":"9890908709","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User enters Password \"Chandru@123\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Chandru@123\"","children":[{"start":22,"value":"Chandru@123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And User click on the Register button","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then User should get the error message - \"Name is required\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Name is required\"","children":[{"start":37,"value":"Name is required","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end