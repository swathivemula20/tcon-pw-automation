Feature: TCA - Modify User with specific trust accounts

    As a Superuser I need a complete Modify Users lifecycle flow where the same existing user is edited,
    assigned random contact details, and modified with specific trust-account changes across needs-correction, cancel, and final approval states.

@TCA @ModifyUser @trustAccounts @specific @needsCorrection @workflow
Scenario Outline: Modify existing user with random name, phone, and specific trust accounts then send to needs correction
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "<CompanyName>" and click Next
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "Account Activity"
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

Examples:
    | Username                           | OpUsername                         | CompanyName                   | SpecificTrustAccountToAdd | SpecificTrustAccountToRemove |
    | cpuctotest01@americas.cshare.net  | cpuctotest02@americas.cshare.net  | QA Automation Company99101838 | 49463902 | 99732500, 99732502, 99732503, 99732504, 99732505, 99732506, 99732507, 49471906, 82501600, 82501800, 82512100, 82512101, 82512102 |

@TCA @ModifyUser @trustAccounts @specific @cancel @workflow
Scenario Outline: Resubmit corrected modify user request with Trade Settlement enabled, then cancel from CPU28
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I verify the existing user first name is "random" and phone number is "random"
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "Account Activity"
    And I turn on the "Trade Settlement" app access for the user
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes with "Trade Settlement" enabled
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request for company "<CompanyName>"
    And I log out of Trust Connect Admin

Examples:
    | Username                           | OpUsername                         | CompanyName                   | SpecificTrustAccountToAdd | SpecificTrustAccountToRemove |
    | cpuctotest01@americas.cshare.net  | cpuctotest02@americas.cshare.net  | QA Automation Company99101838 | 49463902 | 82512103, 82512104, 82512300, 99691400, 99726500, 99726501 |

@TCA @ModifyUser @trustAccounts @specific @approve @workflow
Scenario Outline: Create a new modify user request with Trade Settlement disabled and final approval
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "<CompanyName>" and click Next
    Then I expand the Modify Users section
    And I open the user "caldl887" in the Modify Users card for editing
    And I change the existing user first name to "random" and phone number to "random"
    And I prepare the selected user by adding trust account "<SpecificTrustAccountToAdd>" and removing trust account "<SpecificTrustAccountToRemove>" under "Account Activity"
    And I turn off the "Trade Settlement" app access for the user
    And I save the Modify Users changes
    Then I click on Next to navigate to the Review page
    And I verify the Modify Users view details show the recorded user and trust-account changes with "Trade Settlement" disabled
    Then I submit the request
    And I log out of Trust Connect Admin

    When I reset the TCA login page
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples:
    | Username                           | OpUsername                         | CompanyName                   | SpecificTrustAccountToAdd | SpecificTrustAccountToRemove |
    | cpuctotest01@americas.cshare.net  | cpuctotest02@americas.cshare.net  | QA Automation Company99101838 | 49463902 | 99732500, 99732501, 99732502, 99732503, 99732504, 99732505, 99732506, 99732507 |
