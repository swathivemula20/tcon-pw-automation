Feature: TCA - Modify User combined request permutations

    As a Superuser I need the Modify User feature file to cover the same request lifecycle
    when the same user profile data changes are submitted in the same request flow.

    As a Superuser I also need the feature file to cover a needs correction resubmission flow,
    a straight approval flow, and a cancel flow so we can validate each approval path independently.

@TCA @ModifyUser @create @needsCorrection @permutation
Scenario Outline: Create a Modify User request with specific user data changes then send back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company99101838" and click Next
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I change the existing user first name to "QAEdit" and phone number to "random"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    Then I submit the request
    And I log out of Trust Connect Admin
    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @needsCorrection @approve @permutation
Scenario Outline: Resubmit the same Modify User request after needs correction and final approve
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I verify the existing user data loads correctly in the Modify Users card
    And I verify the existing user first name is "QAEdit" and phone number is "random"
    Then I click on Next to navigate to the Review page
    Then I submit the request
    And I log out of Trust Connect Admin
    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approve @straightApprove @permutation
Scenario Outline: Create a Modify User request with specific user data changes and approve it without needs correction
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company99101838" and click Next
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I change the existing user first name to "QAEdit" and phone number to "random"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    Then I submit the request
    And I log out of Trust Connect Admin
    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @cancel @permutation
Scenario Outline: Create a Modify User request with the specific user data changes and cancel it to undo the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company99101838" and click Next
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I change the existing user first name to "QAEdit" and phone number to "random"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    Then I submit the request
    And I log out of Trust Connect Admin
    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
