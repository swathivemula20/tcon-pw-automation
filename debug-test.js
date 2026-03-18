#!/usr/bin/env node
 
/**
 * Debug wrapper for PTF tests
 * This file allows you to set breakpoints in your test code
 * and provides a workaround for VS Code debugger argument passing issues
 */
 
// Set your test configuration here
const testConfig = {
    project: 'tcon',
    features: 'test/tca/features/TCA_NewCompanyRequests.feature',
    env: 'sit',
    headless: false
};