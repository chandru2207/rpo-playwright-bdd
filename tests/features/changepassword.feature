Feature: Change Password verification

    Background: Login into the application
        Given User on the login Page
        When User enter the valid phone "9080928402" and password "Chandru@123"
        And User click on the login button
        Then User should get the success message - "Login successful! Welcome, Chandru S T."
        Then User should redirect to the Home Page

    Scenario: Verify change password with blank fields
        Given User on the change password Page
        When User leaves blank new password
        And User leaves blank confirm password
        And User click on the save button
        Then User should get the error message - "Password is required" and "Confirm Password is required"

    Scenario: Verify change password with different new and confirm password
        Given User on the change password Page
        When User enters new password "Chandru@123"
        And User enters different confirm password "Kiran@123"
        And User click on the save button
        Then User should get the error message - "Passwords must match"

    Scenario: Verify Change Password with invalid password format
        Given User on the change password Page
        When User enters the invalid new password "123"
        And User enters the invalid confirm password "123"
        And User click on the save button
        Then User should get the error message - "Password must be at least 8 characters"
    
    Scenario: Verify Change Password with vaild Passwords
        Given User on the change password Page
        When User enters the valid new password "Chandru@123"
        And User enters the valid confirm password "Chandru@123"
        And User click on the save button
        Then User should get the success dialog - "Your Password has been changed Successfully, login again!"
        When User click on Okay 
        Then User should redirect to the login page - "login"


