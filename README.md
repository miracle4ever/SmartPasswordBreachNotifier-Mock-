# SmartPasswordBreachNotifier-Mock-
A Node.js/Express and frontend web project that checks email/account entries against mock breach data and builds simple remediation tips based on what data types were exposed.

## Demonstration Video
- YouTube: `https://youtu.be/F6VnX7IFpkI` 

## How It Works
- Uses a deterministic mock data layer (`mockData.js` and `breachService.js`) so you can test and develop offline without external APIs or API costs.
- Sorts breach entries by date and builds specific advice (`adviceService.js`) based on exposed data classes such as `Passwords`, `Email Addresses`, `Usernames`, and `Password hints` (with a fallback check if no specific class tip matches).
- Connects the backend Express server (`server.js`) to the frontend interface (`frontend/index.html`, `frontend/app.js`, `frontend/style.css`).

## Project Structure
```text
breach-notifier/
├── backend/
│   ├── adviceService.js     # Generates advice based on exposed data classes
│   ├── breachService.js     # Handles mock breach lookup logic
│   ├── mockData.js          # Deterministic mock breach records for offline testing
│   ├── server.js            # Express server setup
│   └── package.json         # Backend dependencies and scripts
└── frontend/
    ├── index.html           # Web interface layout
    ├── app.js               # Frontend interaction and requests to backend
    └── style.css            # Styling for the web page
