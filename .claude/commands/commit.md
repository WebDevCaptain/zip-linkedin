# Smart Git Commit Command

This slash command helps create conventional commits for the Zip LinkedIn game project.

## Command: `/commit`

### Step 1: Check Git Status
First, I'll check the current git status and staged changes:
- Run `git status` to see current state
- If no changes are staged, show available files and ask what to stage
- Run `git diff --staged --stat` to show staged files summary
- Run `git diff --staged` to show detailed diff

### Step 2: Analyze Changes
Based on the staged files and diff content, determine:

#### Commit Type (Required)
- `feat`: New feature (game mechanics, UI components)
- `fix`: Bug fix (validation, rendering, interaction issues)
- `docs`: Documentation changes
- `style`: Code style changes (formatting, CSS)
- `refactor`: Code refactoring
- `test`: Adding or updating Playwright tests
- `chore`: Build process, dependencies, tools
- `perf`: Performance improvements

#### Scope (Optional)
Analyze file paths to suggest scope:
- `components`: Changes in React components
- `hooks`: Custom React hooks (useGameState, useTimer)
- `utils`: Utility functions (validation, storage, completion)
- `types`: TypeScript type definitions
- `styles`: CSS/styling changes
- `docs`: Documentation files
- `config`: Configuration files (ESLint, Vite, TypeScript)
- `tests`: Playwright test files
- `deps`: Dependencies
- `game`: Core game logic and mechanics

### Step 3: Suggest Commit Message
Based on the analysis, suggest:
1. **Type**: Most appropriate commit type
2. **Scope**: Relevant scope based on changed files
3. **Message**: Clear, concise description in imperative mood
4. **Body** (optional): Additional details if needed

Format: `type(scope): message`

### Step 4: Get User Input
Ask the user to:
1. Confirm or modify the suggested type
2. Confirm or modify the suggested scope
3. Confirm or modify the suggested message
4. Add optional body/details

### Step 5: Show Final Message & Confirm
Display the complete commit message and ask for final confirmation before running `git commit -m "message"`

## Guidelines:
- Always show the diff before suggesting
- Use imperative mood for commit messages ("add", "fix", "update")
- Keep subject line under 50 characters
- Suggest helpful scope based on file analysis
- Always ask for confirmation before committing
- If user wants to modify, let them edit the suggestion

## Project-Specific Scopes:
- `game`: Core game mechanics (path drawing, validation)
- `grid`: Grid rendering and interaction
- `controls`: Game controls (hint, undo, clear)
- `timer`: Game timing functionality
- `storage`: Local storage and persistence
- `validation`: Path and rule validation logic
- `ui`: User interface components
- `mobile`: Mobile-specific features
- `a11y`: Accessibility improvements

## Example Output Format:
```
📋 Staged Changes:
[show git diff --staged --stat]

🔍 Detailed Diff:
[show git diff --staged]

💡 Suggested Commit:
Type: feat
Scope: game
Message: add wall collision detection

Final: feat(game): add wall collision detection

❓ Proceed with this commit? (y/n)
```

## Usage:
Type `/commit` in Claude Code to start the interactive commit process.