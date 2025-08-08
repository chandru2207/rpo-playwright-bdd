Feature: Verify the Registeration process

    Scenario: Verify the Register form with name blank field
        Given User on the Register page "https://dev.rpo.ae/en/register"
        When User leaves blank Name field
        And User enters Phone "9890908709"
        And User enters Password "Chandru@123"
        And User click on the Register button
        Then User should get the error message - "Name is required"

