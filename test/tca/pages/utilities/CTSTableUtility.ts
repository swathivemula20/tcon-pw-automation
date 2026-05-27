import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-table-utility')
export class CTSTableUtility extends CSBasePage {

    @CSGetElement({
        css: ".ctsjv-table__header",
        description: "Table Header Cell",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableHeaderCell!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-table__sortable-header-button",
        description: "Table Header Sort Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableHeaderSortButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-paginator__nav-next-button",
        description: "Table Next page Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableNextPageButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-paginator__nav-prev-button",
        description: "Table Previous page Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tablePreviousPageButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-paginator__trigger-control",
        description: "Table Items Displayed Dropdown",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableItemsDisplayedDropdown!: CSWebElement;
    
    @CSGetElement({
        xpath: "//div[@class='main-body'][text()='Loading...']",
        description: "Table Loading Indicator",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableLoadingIndicator!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-table__selectable-selectall button[id*='MenuButton']",
        description: "Table Select All Checkbox",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly selectAllCheckbox!: CSWebElement;
    
    // Locator strings
    private readonly tableRow: string = ".ctsjv-table__row";
    private readonly tableRowCell: string = ".ctsjv-table__cell";
    private readonly clickObject: string = "a"; // TODO: Look into how to do split selectors in playwright when referencing child nodes
    private readonly tablePaginationDisplayOptions: string = "//ul[@class='ctsjv-paginator__items-list']//li";
    private readonly tableRoot: string = ".ctsjv-table";
    private readonly tableEmptyWarning: string = ".ctsjv-table__empty-data-message-content";

    private baseWebElementRoot: any; // This will be set to the root of the table if provided in the constructor, otherwise it will default to the page root

    /**
     * Optional constructor allows injecting a base `playwright locator` root at runtime. If not provided, the utility will default to using the entire page as the root for element lookups.
     * @param baseWebElementRoot An optional `locator` to scope element lookups
     */
    constructor(baseWebElementRoot?: CSWebElement) {
        super();
        if (baseWebElementRoot) {
            this.baseWebElementRoot = baseWebElementRoot;
        } else {
            this.baseWebElementRoot = this.page.locator(this.tableRoot);
        }
    }

    protected initializeElements(): void {
        CSReporter.debug('CTS Table elements initialized');
    }

    /**
     * Checks that the CTS Table is ready for interaction
     * @returns True if the table was ready for interactions
     */
    public async waitForPageReady(){
        CSReporter.debug("Waiting for the table to be ready for interactions. Checking for rows under the root: " + this.baseWebElementRoot);
        const emptyElement = this.baseWebElementRoot.locator(this.tableEmptyWarning);
        const element = this.baseWebElementRoot.locator(this.tableRow);
        try {
            if (await emptyElement.isVisible()) {
                CSReporter.info("The table is empty but the empty table warning is visible, considering the table ready for interactions");
                return;
            }
        } catch (error) {
            CSReporter.debug("Error occurred while waiting for the table to be ready for interactions. This could be because the empty table warning was not found, which means the table might not be empty. Error details: " + error);
        }
        CSReporter.debug("Waiting for the table rows to be visible for: " + element);
        await element.first().waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 }); 
    }

    /**
     * Identifies if a column name is present in the table header and returns the column number it is in
     * @param columnName The name of the column to look for
     * @returns The column number it is on the table
     */
    public async isColumnNameInHeader(columnName: string): Promise<number> {
        const headerLocator = (await this.tableHeaderCell.getLocatorInfo()).selectorValue;
        const headerElements = await this.baseWebElementRoot.locator(headerLocator).all();  
        
        CSReporter.info("Looking for a header with the name: " + columnName);
        for (let i = 0; i < headerElements.length; i++) {
            const elementText = (await headerElements[i].innerText()).trim();
            CSReporter.info("Found header with the name: " + elementText + " at column number: " + i);
            if (elementText.includes(columnName)) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Identifies if a column name is present in the table header and returns the column number it is in
     * @param columnName The name of the column to look for
     * @returns The column number it is on the table
     */
    public async clickOnHeader(columnName: string) {
        const headerLocator = (await this.tableHeaderCell.getLocatorInfo()).selectorValue;
        const headerElements = await this.baseWebElementRoot.locator(headerLocator).all();  
        
        CSReporter.info("Looking for a header to click on with the name: " + columnName);
        for (const element of headerElements) {
            const elementText = await element.innerText().trim();
            if (elementText.includes(columnName)) {
                await element.click();
                CSReporter.pass("Clicked on the header with the name: " + columnName);
                await this.page.locator(this.tableRow).waitForVisible(); // Make sure the table has reloaded
                return;
            }
        }
    }

    public async getTableLength(): Promise<number> {
        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        return rows.length; 
    }

    /**
     * Finds the contents of a cell based on the column header and the cell value, then clicks on it (link, button, etc)
     * @param headerName the header name of the column the cell is in
     * @param cellValue The value of the cell to search for
     */
    public async clickOnCellContents(headerName: string, cellValue: string) {
        const headerIndex = await this.isColumnNameInHeader(headerName);
        if (headerIndex === -1) {
            throw new Error("Could not find the header with the name: " + headerName);
        }

        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        for (const row of rows) {
            const cells = await row.locator(this.tableRowCell).all();
            if (cells.length > headerIndex) {
                const cellText = await cells[headerIndex].innerText();
                if (cellText.trim().includes(cellValue)) {
                    await row.locator(this.clickObject).first().click();
                    CSReporter.pass("Clicked on the link tied to the value: " + cellValue);
                    return;
                }
            }
        }
        throw new Error(`Could not find the cell with the value: ${cellValue} in the column with header name: ${headerName}`);
    }

    /***
     * Finds the contents of a cell based on the column header and the cell value, then returns the text of all cells in that row as an array
     * @param row the row number to get the data from, starting at 0 for the first row
     */
    public async getSpecificRowData(row: number): Promise<string[]> {        
        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        const cells = await rows[row].locator(this.tableRowCell).all();
        const rowData = [];
        for (const cell of cells) {
            const text = await cell.innerText();
            rowData.push(text.trim());
        }
        CSReporter.pass("Returning the row: " + rowData);
        return rowData;
    }

    /***
     * Finds the contents of a cell based on the column header and the cell value, then returns the text of all cells in that row as an array
     * @param headerName the header name of the column the cell is in
     * @param cellValue The value of the cell to search for
     */
    public  async getRowData(headerName: string, cellValue: string): Promise<string[]> {
        const headerIndex = await this.isColumnNameInHeader(headerName);
        if (headerIndex === -1) {
            throw new Error("Could not find the header with the name: " + headerName);
        }  
        
        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        for (const row of rows) {
            const cells = await row.locator(this.tableRowCell).all();
            if (cells.length > headerIndex) {
                const cellText = await cells[headerIndex].innerText();
                if (cellText.trim().includes(cellValue)) {
                    const rowData = [];
                    for (const cell of cells) {
                        const text = await cell.innerText();
                        rowData.push(text.trim());
                    }
                    CSReporter.pass("Found a row containg the text: " + cellValue);
                    return rowData;
                }
            }
        }
        throw new Error(`Could not find the cell with the value: ${cellValue} in the column with header name: ${headerName}`);
    }

    /**
     * Clicks on the next page button in the table pagination and waits for the table to load the next page
     */
    public async clickNextPage() {
        await this.tableNextPageButton.waitForVisible()
        await this.tableNextPageButton.click();
        CSReporter.info("Clicked on the next page button");
        await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
        await this.page.locator(this.tableRow).waitForVisible(); // Make sure the table has reloaded
        CSReporter.pass("Table has loaded the next page");
    }

    /**
     * Clicks on the previous page button in the table pagination and waits for the table to load the last page
     */
    public async clickPreviousPage() {
        await this.tablePreviousPageButton.waitForVisible()
        await this.tablePreviousPageButton.click();
        CSReporter.info("Clicked on the previous page button");
        await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
        await this.page.locator(this.tableRow).waitForVisible(); // Make sure the table has reloaded
        CSReporter.pass("Table has loaded the previous page");
    }

    /**
     * Selects an option from the table Pagination dropdown and waits for the table to update
     * @param optionToSelect The option to select from the dropdown (ex: "10 items per page", "25 items per page", etc)
     */
    public async selectTablePaginationOption(optionToSelect: string) {  
        await this.tableItemsDisplayedDropdown.waitForVisible();
        await this.tableItemsDisplayedDropdown.click();
        CSReporter.info("Clicked on the table Pagination dropdown");
        const options = await this.page.locator(this.tablePaginationDisplayOptions).all();
        for (const option of options) {
            const optionText = await option.innerText();
            if (optionText === optionToSelect) {
                await option.click();
                CSReporter.pass("Selected the table pagination option: " + optionToSelect);
                await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
                await this.page.locator(this.tableRow).waitForVisible(); // Make sure the table has reloaded
                return;
            }
        }
        throw new Error("Could not find the table pagination option: " + optionToSelect);
    }
}