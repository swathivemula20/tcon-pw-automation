Feature: TCA - Modify User Request update trust accounts and route the request

    As a Superuser I need to be able to modify an existing user request by adding one available trust account,
    selecting one checkbox, removing one trust account, and then sending the request for needs correction.

    As a Superuser I need to be able to resubmit the modified user request after corrections,
    review the View Details changes, and then send the request for approval.

@TCA @ModifyUser @create @needsCorrection
Scenario: Create a Modify User request and update one user then send back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Testing 102878" and click Next
    Then I expand the Modify Users section
    And I update one existing user in the Modify Users card by adding one available trust account with one checkbox selection and removing one trust account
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


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @needsCorrection @approve
Scenario: Resubmit a Modify User request after corrections and approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Testing 102878" and click Next
    Then I expand the Modify Users section
    And I update one existing user in the Modify Users card by adding one available trust account with one checkbox selection and removing one trust account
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
    And I search for the last request created in the table for edits and click on it
    Then I update one existing user in the Modify Users card by adding one available trust account with one checkbox selection and removing one trust account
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
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @cancel
Scenario: Create a Modify User request and update one user then cancel the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Testing 102878" and click Next
    Then I expand the Modify Users section
    And I update one existing user in the Modify Users card by adding one available trust account with one checkbox selection and removing one trust account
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


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
