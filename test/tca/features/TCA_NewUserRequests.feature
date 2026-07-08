Feature: TCA New User Requests

    As a Superuser I need to be able to create a new User to a company
    and assign Deals so that other applications can work downstream.

@smoke @company @deal @create
Scenario: Create a New User for an existing company
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Users
    And I search for the company "QA Automation Testing" and click Next
    Then I expand the Add Users section
    And I add "2" random users with the application access "<ApplicationAccess>" and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new users created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new users created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request
    Then I click on Users Module
    And I click on the previous user in the User Table
    Then I verify that the User Details page contains the new user data
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@smoke @company @deal @create
Scenario: Create a New User for a company and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Users
    And I search for the company "QA Automation Testing" and click Next
    Then I expand the Add Users section
    And I add "2" random users with the application access "Account Activity,Account Statements" and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new users created are displayed correctly on the Review
    And I click on the first available View Details for Add Users and verify the contents
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new users created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@smoke @company @deal @create
Scenario: Create a New User for a Company and Cancel the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Users
    And I search for the company "QA Automation Testing" and click Next
    Then I expand the Add Users section
    And I add "2" random users with the application access "Account Activity,Account Statements" and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new users created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new users created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"} 