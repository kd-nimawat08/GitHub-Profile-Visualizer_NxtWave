# GitHub Profile Visualizer

A React-based web application that enables users to
explore GitHub profiles, repositories, contributors,
programming languages, and commit activity through
interactive data visualizations.

Developed as part of the NxtWave CCBP 2.0 program.

## Features

- Search GitHub profiles using a username.
- View profile information and statistics.
- Explore GitHub repositories.
- View individual repository details.
- Explore contributors and programming languages.
- Visualize quarterly commit activity using line charts.
- Analyze language usage using pie charts.
- View the top 10 repositories by commit count.
- Handle loading, error, empty, and retry states.
- Navigate between pages using React Router.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| React Router | Client-side routing |
| React Context API | Shared state management |
| Recharts | Data visualization |
| REST APIs | Data fetching |
| Git and GitHub | Version control |
| npm | Dependency management |

## Application Routes

| Route | Description |
|-------|-------------|
| / | GitHub profile search |
| /repositories | Repository listing |
| /repositories/:repoName | Repository details |
| /analysis | GitHub activity analysis |

## Project Highlights

- Achieved 125/125 test cases in the original
  NxtWave project assessment.
- Implemented reusable React components.
- Managed shared application state using Context API.
- Integrated REST APIs with asynchronous data fetching.
- Implemented conditional rendering for API states.
- Configured API access using environment variables.
- Generated a public npm registry lock file.
- Successfully verified the production build.

## Getting Started

### Prerequisites

Legacy environment used for compatibility testing:

- Node.js 16.14.0
- npm 8.19.4
- A valid NxtWave CCBP API key

### 1. Clone the repository

```bash
git clone https://github.com/kd-nimawat08/GitHub-Profile-Visualizer_NxtWave.git
```

### 2. Navigate to the project directory

```bash
cd GitHub-Profile-Visualizer_NxtWave
```

### 3. Install dependencies

```bash
npx --yes npm@8.19.4 ci --ignore-scripts --registry=https://registry.npmjs.org
```

### 4. Configure environment variables

Create a .env file in the project root using
.env.example as a reference.

```env
REACT_APP_GITHUB_API_KEY=your_api_key_here
```

Replace the placeholder with your valid CCBP API key.

Do not commit your actual API key to GitHub.

### 5. Start the application

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
```

## Concepts Demonstrated

- Component-based architecture
- React class components
- Component lifecycle methods
- Props and state management
- React Context API
- Client-side routing
- REST API integration
- Asynchronous JavaScript
- Conditional rendering
- Data visualization
- Dependency management
- Git version control

## Known Limitations

This is an educational portfolio project using a legacy
React toolchain. Some dependencies are deprecated and
have known security vulnerabilities.

Node.js 16 is no longer supported, and some transitive
dependencies produce engine compatibility warnings.

The application requires a valid CCBP API key.
React environment variables are visible in browser
bundles and should not be treated as server-side secrets.

Dependency modernization and security remediation are
required before production deployment.

## Author

**Kuldeep Nimawat**

Aspiring Java Full Stack Developer

GitHub: https://github.com/kd-nimawat08

## Acknowledgements

NxtWave CCBP 2.0 for the project requirements,
learning resources, and assessment framework.
