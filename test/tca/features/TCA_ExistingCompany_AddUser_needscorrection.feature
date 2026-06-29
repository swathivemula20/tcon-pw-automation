Feature: TCA Existing Company Add User Requests

 As a Superuser I need to be able to add a new User to an existing company 
and then send the request back for corrections so that I can validate that the corrections flow is working as expected.

@TCA @ExistingCompany @create @User @smoke
Scenario: Create a New User for a company and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Users
    And I search for the company "Automation1" and click Next
    Then I expand the Add Users section
    And I add "1" random users with the application access "Account Activity,Account Statements" and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new users created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And  I verify that the Request Details of the new users after needs correction are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @existingCompany @create @User @corrections @smoke
Scenario: Create a New User, Send back for Corrections and Resubmit
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    And Change user name and click on save
    #And Add new trust accounts to the user and click on save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the new users after needs correction are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And  I verify that the Request Details of the new users after needs correction are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    Then I click on Users Module
    And I click on the previous user in the User Table
    Then I verify that the User Details page contains the new user data
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
