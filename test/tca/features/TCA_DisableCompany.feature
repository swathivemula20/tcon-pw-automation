Feature: TCA Disable Company Requests

 As a Superuser I need to be able to disable an existing company 
and then submit the request for approval so that I can validate that the disable company flow is working as expected.

@TCA @DisableCompany @create @smoke
Scenario: Create a New User for a company and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Disable Company
    And I search for the company "QA Automation Testing" to disable and click Next
   And I verify that the Request Details of the Disable company are displayed correctly on the Review page
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the disable company are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin
    

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @DisableCompany @cancel @smoke
Scenario: Create a New User for a company and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Disable Company
    And I search for the company "QA Automation Testing" to disable and click Next
   And I verify that the Request Details of the Disable company are displayed correctly on the Review page
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the disable company are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin
    

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
