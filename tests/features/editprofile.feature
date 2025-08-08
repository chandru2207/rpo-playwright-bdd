Feature: Profile update verification

  Background: Verify login with the valid credentials with password
    Given User on the login Page
    When User enter the valid phone "9080928402" and password "Chandru@123"
    And User click on the login button
    Then User should get the success message - "Login successful! Welcome, Chandru S T."
    Then User should redirect to the Home Page

  Scenario: Verify the profile update with image and email
    Given User on the edit profile Page "https://dev.rpo.ae/en/settings/profile"
    When User click edit profile icon
    And User uploaded the image and enter the email
      | email                |
      | chandru@gmail.com |
    Then User should get the success message - "Profile updated successfully"