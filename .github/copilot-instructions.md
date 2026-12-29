# Development Environment

- The user develops this project in Ubuntu on WSL.
- When a coding session starts in PowerShell, run project commands through the
  user's interactive Ubuntu WSL shell rather than Windows Node/npm. For example:
  `wsl.exe -d Ubuntu -- bash -ic 'cd /mnt/c/Users/thepr/Documents/cicd-lab && npm run verify'`
- Use an interactive login shell (`bash -ic`) so the user's configured Node
  version manager and npm are loaded. Confirm `node --version` and
  `npm --version` in that shell before running project commands.
- The project requires Node.js 24.x. Avoid mixing Windows and Linux installs of
  `node_modules`; native packages may be platform-specific.
