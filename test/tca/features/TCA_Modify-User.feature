Feature: TCA Modify User Request

    As a Superuser I need to be able to modify a user through cancel and needs correction flows
    so that the final changes can be resubmitted and approved.

@TCA @ModifyUser @User @smoke
Scenario: Modify one user, cancel once, resubmit, send for correction, and approve
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "Automation1" and click Next
    Then I expand the Modify Users section
    And I update one existing user in the Modify Users card by adding all trust accounts and removing one trust account
    Then I click on Next to navigate to the Review page
    And I inspect the Modify Users review details
    Then I submit the request
    And I log out of Trust Connect Admin
    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "Automation1" and click Next
    Then I expand the Modify Users section
    And I update one existing user in the Modify Users card by adding all trust accounts and removing one trust account
    Then I click on Next to navigate to the Review page
    And I inspect the Modify Users review details
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<Username>"
    Then I click on Requests Module
    And I search for the request created in the previous scenario in the table for edits and click on it
    And I update one existing user in the Modify Users card by adding all trust accounts and removing one trust account
    Then I click on Next to navigate to the Review page
    And I inspect the Modify Users review details
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}