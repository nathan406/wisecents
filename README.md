# Wisecents: A Financial Literacy Game

Wisecents is an engaging financial literacy game designed to help users improve their understanding of personal finance through interactive scenarios and challenges. Built with React and Vite, this application provides a gamified learning experience that makes financial education both fun and effective.

I actually started building the backend but unfortunately time was not on my side so i decided to upload this frontend than nothing 

## Features

### Interactive Financial Scenarios
- Daily financial challenges that test your knowledge
- Multiple-choice questions with detailed explanations
- Timed responses to add excitement and engagement
- Real-world financial situations like investing, budgeting, and debt management

### Leaderboard System
- Track your progress against other players
- Weekly, monthly, and all-time rankings
- Visual progress indicators and statistics
- Achievement badges for various milestones

### Personal Profiles
- Detailed user profiles with statistics
- Progress tracking and performance analytics
- Badge collection and achievements showcase
- Activity history and streak tracking

### Gamification Elements
- Points system for correct answers
- Streak tracking to encourage daily participation
- Achievement badges for various accomplishments
- Social features like leaderboards to foster competition

## Technology Stack

- **Frontend**: React 19, React Router 7
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite 7
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd wisecents/frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:

```bash
npm run dev
```

This will start the Vite development server, typically on `http://localhost:5173`.

### Building for Production

To create a production build:

```bash
npm run build
```

### Linting

To run ESLint:

```bash
npm run lint
```

## Project Structure

```
src/
  ├── App.jsx          # Main application component
  ├── main.jsx         # Entry point
  ├── Question.jsx     # Financial scenario component
  ├── leaderboard.jsx  # Leaderboard display component
  ├── profile.jsx      # User profile component
  ├── landing.jsx      # Landing page component
  ├── sign.jsx         # Sign in/up component
  └── index.css        # Global styles
```

## How to Play

1. **Sign In/Up**: Create an account or sign in to track your progress
2. **Daily Challenge**: Answer the daily financial scenario question
3. **Leaderboard**: Check how you rank against other players
4. **Profile**: View your statistics, badges, and progress history
5. **Learn**: Review detailed explanations for each scenario to improve your financial knowledge

## Contributing

This project was created as part of the "Hack the System" hackathon. Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is licensed under the MIT License.