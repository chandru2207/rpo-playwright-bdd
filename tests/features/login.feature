Feature: Test suite for the Login process

    Scenario: Verify login with the valid credentials with password
        Given User on the login Page
        When User enter the valid phone "9080928402" and password "Chandru@123"
        And User click on the login button
        Then User should get the success message - "Login successful! Welcome"
        Then User should redirect to the Home Page

    Scenario: Verify login with password with the empty credentials
        Given User on the login Page
        When User click on the login button with blank fields
        Then User should get the error messages - "Phone number is required" and "Password is required"

    Scenario: Verify login with the valid credentials with OTP
        Given User on the login Page and click login with OTP
        When User enter the valid phone "9080928402" and click on Send OTP
        And User enter the valid OTP for "9080928402" and click on verify button
        Then User should get the success message - "Login successful! Welcome, Chandru S T."

    Scenario Outline: Verify login with the multiple credentials
        Given User on the login Page
        When User enter the valid phone "<phone>" and password "<password>"
        And User click on the login button
        Then User should get the success message - "Login successful! Welcome"
        Then User should redirect to the Home Page

        Examples:
            | phone      | password    |
            | 9080928402 | Chandru@123 |
        

