Feature: TCA Modifying the company details in Modify Company request

    As a Superuser I need to be able to Modify an existing Company request with changes to the company details and then send for approval
    and also validate that the changes are reflected in the request details and summary page.
@TCA @ModifyCompany @create
Scenario: Create a Modify Company request and modify the company details then approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Company
    And I search for the company "QA Automation Company" and click Next
    Then I change the details for the company and click on save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the Modify company created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the Modify company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

@TCA @ModifyCompany @create @cancel
Scenario: Create a Modify Company request and modify the company details then cancel the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Company
    And I search for the company "QA Automation Company" and click Next
    Then I change the details for the company and click on save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the Modify company created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    # And  I verify that the Request Details of the Modify company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

