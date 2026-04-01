import { CSReporter } from "@computershare.cct/cs-playwright-test-framework";
import { CSDateTimeUtility } from "@computershare.cct/cs-playwright-test-framework/utilities";

export class CPUPasswordGenerator {
    // ===================================================================
    // PASSWORD GENERATION METHODS
    // ===================================================================

    /**
     * Get the first Friday of a given month
     */
    private static getFirstFriday(date: Date): Date {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDayOfMonth = new Date(year, month, 1);
        
        // Find the first Friday
        let firstFriday = firstDayOfMonth;
        while (firstFriday.getDay() !== 5) { // 5 = Friday
            firstFriday = CSDateTimeUtility.addDays(firstFriday, 1);
        }
        
        // If first Friday is after the 7th, move to next week
        if (firstFriday.getDate() > 7) {
            firstFriday = CSDateTimeUtility.addDays(firstFriday, 7);
        }
        
        return firstFriday;
    }

    /**
     * Generate password based on current date and first Friday CPU rule
     * Password format: QAGroupsYYYYMM##
     * Uses previous month if current date is before first Friday of the month
     */
    public static generateCPUPassword(): string {
        // Get current date in America/New_York timezone
        const currentDate = CSDateTimeUtility.now();
        const firstFriday = this.getFirstFriday(currentDate);
        
        let year: string;
        let month: string;

        if (CSDateTimeUtility.isBefore(currentDate, firstFriday)) {
            // Use the previous month's password if today is before the first Friday
            const previousMonthDate = CSDateTimeUtility.addMonths(currentDate, -1);
            year = CSDateTimeUtility.format(previousMonthDate, 'YYYY');
            month = CSDateTimeUtility.format(previousMonthDate, 'MM');
        } else {
            // Use the current month's password if today is on or after the first Friday
            year = CSDateTimeUtility.format(currentDate, 'YYYY');
            month = CSDateTimeUtility.format(currentDate, 'MM');
        }

        const password = `QAGroups${year}${month}##`;
        CSReporter.debug(`Generated password for ${year}-${month}`);
        return Buffer.from(password,"utf-8").toString('base64');
    }
}