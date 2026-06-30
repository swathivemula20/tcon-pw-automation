Feature: TCA - Modify User Request update trust accounts and route the request

    As a Superuser I need to be able to modify an existing user request by adding one available trust account,
    selecting one checkbox, removing one trust account, and then sending the request for needs correction.

    As a Superuser I need to be able to resubmit the modified user request after corrections,
    review the View Details changes, and then send the request for approval.

@TCA @ModifyUser @create @needsCorrection
Scenario: Create a Modify User request and remove an application access then Approve the Request # TODO: Update to work with any company in the future
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Testing" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the first name
    And I disable the "Account Activity" access for the company
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @needsCorrection @approve
Scenario: Create a Modify User request and add an application access and approve the request # TODO: Update to work with any company in the future
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    Then I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    And I click on Modify Users
    Then I search created company name and click next
    And I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the first name
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approval
Scenario: Create a Modify User request and update one user then Approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for a random company and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the data for the user
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @needsCorrection
Scenario: Create a Modify User request and update one user then send back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Testing" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the first name
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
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
    Then I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the data for the user
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin

    When I navigate to the TCA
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
    And I search for a random company and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    Then I randomly change the first name
    And I expand the application access "Account Activity"
    And I remove a random item from the active application access
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin
    
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approval @role
Scenario: Create a Modify User request and update the role for one user then Approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company12140667" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Trade Settlement"
    Then I change the role for a random item from the active application access
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approval @role
Scenario: Create a Modify User request and update the role for one user then Send the request back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company12140667" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Trade Settlement"
    Then I change the role for a random item from the active application access
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approval @role
Scenario: Correct a Modify User request and update the role for one user then Approve the requests
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I click on Modify Users
    And I search for the company "QA Automation Company12140667" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Trade Settlement"
    Then I change the role for a random item from the active application access
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the modified user are displayed correctly on the summary
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @approval @role
Scenario: Create a Modify User request and update the role for one user then Cancel the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for the company "QA Automation Company12140667" and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Trade Settlement"
    Then I change the role for a random item from the active application access
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @create @needsCorrection
Scenario: Create a Modify User request remove all the accounts for one application then send back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for a random company and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Account Activity"
    Then I remove all items from the active application access
    And I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}

@TCA @ModifyUser @needsCorrection @approve
Scenario: Resubmit a Modify User request after corrections while remove all the accounts for one application and approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    Then I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Account Activity"
    Then I remove all items from the active application access
    And I search for a random number in the active application access search field
    Then I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  

    When I navigate to the TCA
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
Scenario: Create a Modify User request and remove all the accounts for one application then cancel the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Users
    And I search for a random company and click Next
    Then I expand the Modify Users section
    And I select a random user to modify in the request
    And I expand the application access "Account Activity"
    Then I remove all items from the active application access
    And I search for a random number in the active application access search field
    And I save the user
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the modified user are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    Then I click on the Update Status button for the request
    And I cancel the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
