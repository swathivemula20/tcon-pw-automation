Feature: TCA - Modify User with specific trust accounts

    As a Superuser I need Modify Users requests with specific trust-account changes to be validated
    through needs correction, straight approval, and cancel paths for Account Activity and Account Statements.

@TCA @ModifyUser @trustAccounts @specific @needsCorrection @approve @workflow
Scenario Outline: Submit a specific trust account modify user request, correct it, resubmit, and approve
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "<CompanyName>" and click Next
    Then I expand the Modify Users section
    And I open the user "<ModifyUsername>" in the Modify Users card for editing
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "<AppAccessArea>"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes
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
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I expand the Modify Users section
    And I open the user "<ModifyUsername>" in the Modify Users card for editing
    And I verify the existing user first name is "random" and phone number is "random"
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAddAfterCorrection>" and removing trust account "<SpecificTrustAccountToRemoveAfterCorrection>" under "<AppAccessArea>"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "ModifyUserSpecificTrustAccounts", "filter": "ApprovalPath=NeedsCorrectionApprove"}

@TCA @ModifyUser @trustAccounts @specific @approve @workflow
Scenario Outline: Submit and straight approve a specific trust account modify user request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "<CompanyName>" and click Next
    Then I expand the Modify Users section
    And I open the user "<ModifyUsername>" in the Modify Users card for editing
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "<AppAccessArea>"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "ModifyUserSpecificTrustAccounts", "filter": "ApprovalPath=StraightApprove"}

@TCA @ModifyUser @trustAccounts @specific @cancel @workflow
Scenario Outline: Submit and cancel a specific trust account modify user request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "<CompanyName>" and click Next
    Then I expand the Modify Users section
    And I open the user "<ModifyUsername>" in the Modify Users card for editing
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "<AppAccessArea>"
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request for company "<CompanyName>"
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "ModifyUserSpecificTrustAccounts", "filter": "ApprovalPath=Cancel"}
