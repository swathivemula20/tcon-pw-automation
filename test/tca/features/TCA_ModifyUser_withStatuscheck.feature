Feature: TCA Modify User Requests with All Status check in company and user module

    As a Superuser I need to be able to modify users to that company and check the status of the request in user module.

@TCA @company @deal @User @create @smoke @statuscheck
Scenario: Modify user request and check the status of the request in user module
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company55778872" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the data for the user
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I click on Users Module
    And I click on the previous user in the User Table
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "Active" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "Needs Review" status
    And I log out of Trust Connect Admin 
   
Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}


  
  @TCA @company @deal @User @create @smoke @statuscheck
Scenario: Modify user request and approve the request and check the status of the request in user module
    Given I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I click back to the Requests Module
    And I click on Users Module
    And I click on the previous user in the User Table
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "Active" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "In Review" status
     Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I approve the request and validate the request table shows the correct status
    And I click on Users Module
    And I click on the previous user in the User Table
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "Active" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "Approved" status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}