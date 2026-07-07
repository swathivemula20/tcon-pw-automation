Feature: TCA New Company, Add Deals, Add User Requests with All Status check in company and user module

    As a Superuser I need to be able to create a new company, add deals and users to that company and check the status of the request in company and user module.

@TCA @company @deal @User @create @smoke @statuscheck
Scenario: Create a New Company with Deals and user request and check the status of the request in company and user module
    Given I navigate to the TCA
    #And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    #Then I click on Add Company and click Next
    Then I click on Add Company and Add Users then click Next
    And I expand the Add Company card
    Then I enter name for the Company
    And I select "<RelationshipManager>" as the Relationship Manager
    And I toggle the "<ApplicationAccess>" access for the company
    Then I save my changes to the company
    And I expand the Add Company Deals section
    Then I select the "<DealKey>" deals and click save
    Then I expand the Add Users section
    And I add "1" random users with the application access "Account Activity,Account Statements" and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new company and users created are displayed correctly on the Review
    Then I submit the request
    Then I click on Companies Module 
    And I search for the company created in the search bar
    And I verify that the company is displayed in "In Progress" status
    And I click on Company code to navigate to the company details page
    And I validate that the company Application Access details are displayed correctly
    Then I verify that the company Application Access  Status details are displayed correctly as "In Progress" 
    And I click on Deals Tab 
    Then I verify that the deals are displayed in "In Progress" status
    And I click on Trust Accounts tab
    Then I verify that the trust accounts are displayed with the correct application access and in "Active" status
    And I click on Users Tab
    Then I verify that the users are displayed in "In Progress" status
    And I click on Request Tab
    Then I verify that the request is displayed in "Needs Review" status
    And I click on Users Module
    And I click on the previous user in the User Table
    Then I verify that the user details are displayed correctly as "In Progress"
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "In Progress" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "Needs Review" status
    And I log out of Trust Connect Admin 
   
Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}
  
  @TCA @company @deal @User @create @smoke @statuscheck
Scenario: Create a New Company with Deals and user request and approve the request and check the status of the request in company and user module
    Given I navigate to the TCA
    #And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new company deals and users created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I click back to the Requests Module
    Then I click on Companies Module 
    And I search for the company created in the search bar
    And I verify that the company is displayed in "In Review" status
    And I click on Company code to navigate to the company details page
    Then I verify that the company Application Access  Status details are displayed correctly as "In Review" 
    And I click on Deals Tab 
    Then I verify that the deals are displayed in "In Review" status
    And I click on Trust Accounts tab
    Then I verify that the trust accounts are displayed with the correct application access and in "Active" status
    And I click on Users Tab
    Then I verify that the users are displayed in "In Review" status
    And I click on Request Tab
    Then I verify that the request is displayed in "In Review" status
    And I click on Users Module
    And I click on the previous user in the User Table
    Then I verify that the user details are displayed correctly as "In Review"
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "In Review" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "In Review" status
     Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I approve the request and validate the request table shows the correct status
    Then I click on Companies Module 
    And I search for the company created in the search bar
    And I verify that the company is displayed in "Active" status
    And I click on Company code to navigate to the company details page
    Then I verify that the company Application Access  Status details are displayed correctly as "Active" 
    And I verify that the company Application Access created date are displayed correctly
    And I click on Deals Tab 
    Then I verify that the deals are displayed in "Active" status
    And I click on Trust Accounts tab
    Then I verify that the trust accounts are displayed with the correct application access and in "Active" status
    And I click on Users Tab
    Then I verify that the users are displayed in "Active" status
    And I click on Request Tab
    Then I verify that the request is displayed in "Approved" status
    And I click on Users Module
    And I click on the previous user in the User Table
    Then I verify that the user details are displayed correctly as "Active"
    And I click on the Trust Accounts tab link in the User Details page
    Then I verify that the trust account is displayed in "Active" status
    And I click on the Requests tab link in the User Details page
    Then I verify that the user request is displayed in "Approved" status
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

