# tcon-pw-automation

## CS Playwright Test Automation Framework

This project uses the CS Playwright Test Framework (@computershare.cct/cs-playwright-test-framework) for automated testing.

### 🚀 Getting Started

#### 1. Install Dependencies

```bash
npm install
```

#### 2. Configure Environments

Update the environment files in `config/tcpw/environments/`:

- `DEV.env` - DEV environment settings
- `SIT.env` - SIT environment settings
- `UAT.env` - UAT environment settings

Edit the `BASE_URL` and other settings for each environment.

#### 3. Run Tests

```bash
- `npm run test:tcpw:dev` - Run tests in DEV
- `npm run test:tcpw:sit` - Run tests in SIT
- `npm run test:tcpw:uat` - Run tests in UAT

# Run specific feature
npm run test:tcpw:feature
```

### 📁 Project Structure

```
tcon-pw-automation/
├── config/                           # Configuration files
│   ├── global.env                   # Global settings
│   └── tcpw/
│       └── environments/            # Environment-specific configs
│           ├── DEV.env
│           ├── SIT.env
│           ├── UAT.env
├── test/
│   └── tcpw/
│       ├── features/                # Cucumber feature files (.feature)
│       ├── steps/                   # Step definitions (.steps.ts)
│       ├── pages/                   # Page objects
│       └── data/                    # Test data files
├── reports/                         # Test execution reports
├── tools/                          # Utility tools
├── package.json
├── tsconfig.json
├── cucumber.js
└── README.md
```

### 🎯 Writing Tests

#### Feature Files
Create feature files in `test/tcpw/features/` using Gherkin syntax.

#### Step Definitions
Implement steps in `test/tcpw/steps/` using TypeScript.

#### Page Objects
Create page objects in `test/tcpw/pages/` following the Page Object Model pattern.

### ⚙️ Configuration

#### Global Settings
Edit `config/global.env` for framework-wide settings:
- Browser type (chromium, firefox, webkit)
- Timeouts
- Reporting options
- Logging levels

#### Environment Settings
Edit `config/tcpw/environments/*.env` for environment-specific settings:
- Base URLs
- API endpoints
- Environment-specific credentials (encrypted)

### 🛠️ Available Scripts

- `npm run test:tcpw:dev` - Run tests in DEV
- `npm run test:tcpw:sit` - Run tests in SIT
- `npm run test:tcpw:uat` - Run tests in UAT

### 📊 Reports

Test reports are generated in the `reports/` directory after each test run.

### 🔧 Tools

Open `tools/index.html` in a browser to access:
- Encryption Tool - Encrypt sensitive data for configs
- Base64 Tool - Encode/decode Base64 strings

### 📚 Documentation

- Framework Documentation: See @computershare.cct/cs-playwright-test-framework
- Cucumber Documentation: https://cucumber.io/docs/cucumber/
- Playwright Documentation: https://playwright.dev/

### 🐛 Troubleshooting

**Tests not running:**
- Verify npm dependencies are installed
- Check environment configuration files
- Ensure BASE_URL is correct

**Authentication issues:**
- Check .npmrc configuration
- Verify Azure DevOps feed access

### 📝 Best Practices

1. **Use Page Objects** - Keep selectors in page objects, not in step definitions
2. **Tag Scenarios** - Use @smoke, @regression tags for selective test execution
3. **Environment Variables** - Never commit sensitive data, use encrypted values
4. **Descriptive Names** - Use clear, descriptive names for features and scenarios
5. **Small Steps** - Keep step definitions focused and reusable

---

**Happy Testing! 🎭**
