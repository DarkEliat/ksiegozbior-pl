# Księgozbiór PL

Web application for managing a book collection integrated with Firebase.

## Environment Setup

### Requirements

- Node.js (version 18 or higher)
- npm or yarn
- Firebase account with a created project

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ksiegozbior-pl
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

   - Copy `.env.example` file to `.env`:

   ```bash
   cp .env.example .env
   ```

   - Open `.env` file and fill in values from Firebase Console:
     - Go to Firebase Console > Project Settings > General
     - In the "Your apps" section, find the web app configuration
     - Copy the values to the `.env` file

4. Run the application in development mode:

```bash
npm run dev
```

## Security

⚠️ **IMPORTANT**: The `.env` file contains sensitive data and should NOT be committed to the repository. It is already added to `.gitignore`.

### Firestore Security Rules

The application uses secured Firestore rules:

- **Books**: Public read access, write access only for authenticated users
- **Users**: Users can read/update only their own data, admins have full access
- **Orders**: Users can create and read only their own orders, admins have full access

## Available Scripts

- `npm run dev` - Run the application in development mode
- `npm run build` - Build the production application
- `npm run lint` - Check code with linter
- `npm run format` - Format code with Prettier
- `npm run preview` - Preview the built application
- `npm run create-component <ComponentName>` - Create a new component
- `npm run db` - Run database management scripts

## Project Structure

```
ksiegozbior-pl/
├── src/
│   ├── components/     # React components
│   ├── config/         # Configuration (Firebase)
│   ├── db/             # Database functions
│   └── scripts/        # Helper scripts
├── public/             # Static files
└── .env                # Environment variables (not in repo)
```

## Deployment

The application is configured for deployment on Firebase Hosting. To deploy:

```bash
npm run build
firebase deploy
```
