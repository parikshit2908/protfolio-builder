# Installation Guide

You need to install Node.js to run this project. Here are the recommended methods for macOS:

## Option 1: Install Node.js via Official Installer (Easiest)

1. **Download Node.js:**
   - Visit: https://nodejs.org/
   - Download the LTS (Long Term Support) version for macOS
   - Choose the `.pkg` installer for Mac

2. **Install:**
   - Double-click the downloaded `.pkg` file
   - Follow the installation wizard
   - This installs both Node.js and npm

3. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```

4. **Install project dependencies:**
   ```bash
   cd "/Users/parikshit/Desktop/protflio builder"
   npm install
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

## Option 2: Install via Homebrew (Recommended for Developers)

1. **Install Homebrew first:**
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install Node.js:**
   ```bash
   brew install node
   ```

3. **Verify and install project:**
   ```bash
   node --version
   npm --version
   cd "/Users/parikshit/Desktop/protflio builder"
   npm install
   npm run dev
   ```

## Option 3: Install via NVM (Node Version Manager)

1. **Install NVM:**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **Restart terminal or run:**
   ```bash
   source ~/.zshrc
   ```

3. **Install Node.js:**
   ```bash
   nvm install --lts
   nvm use --lts
   ```

4. **Install project:**
   ```bash
   cd "/Users/parikshit/Desktop/protflio builder"
   npm install
   npm run dev
   ```

## Quick Start (After Node.js is Installed)

```bash
# Navigate to project directory
cd "/Users/parikshit/Desktop/protflio builder"

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:3000 in your browser.

## Troubleshooting

- **If you see permission errors:** Use `sudo` (not recommended) or fix npm permissions
- **If command not found after install:** Restart your terminal
- **If npm is slow:** Consider using a different registry or clearing cache:
  ```bash
  npm cache clean --force
  ```



