# NutriVexa-AIdietplanner
A simple AI-powered web application that helps users plan their diet based on food preferences, health goals, and nutritional needs. The project uses modern web technologies along with AI-based recommendations to provide personalized meal suggestions.

🚀 Features
User Authentication (Register/Login)
Personalized Diet Plans
Food Upload & Nutrition Analysis
AI-based Meal Recommendations
Daily Calorie Tracking
User Dashboard
Responsive UI
🛠️ Tech Stack

Frontend:

React.js
Tailwind CSS

Backend:

Node.js
Express.js

Database:

MongoDB

AI / APIs:

OpenAI API / Nutrition APIs
📂 Project Structure
AI-Diet-Planner/
│
├── client/          # Frontend source code
├── server/          # Backend source code
├── README.md        # Project documentation
├── package.json     # Dependencies
└── .env             # Environment variables
⚙️ Installation
1. Clone the repository
git clone <your-repo-link>
cd AI-Diet-Planner
2. Install dependencies

For backend:

cd server
npm install

For frontend:

cd client
npm install
🔑 Environment Variables

Create a .env file in the server folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
NUTRITION_API_KEY=your_nutrition_api_key
▶️ Run the Project

Start backend:

cd server
npm run dev

Start frontend:

cd client
npm start
