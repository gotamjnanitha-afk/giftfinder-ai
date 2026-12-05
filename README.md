# 🎁 GiftFinder AI – AI-Powered Gift Recommendation System

## 1. Project Title

**GiftFinder AI – Suggest Gifts for Different Occasions**

GiftFinder AI is an AI-powered full-stack web application that helps users find personalized gift suggestions for different occasions based on the recipient's age, relationship, interests, budget, and preferences.

---

## 2. Project Description

Choosing the perfect gift for someone can be challenging. People often spend considerable time searching for gifts that match the recipient's interests, personality, and budget.

GiftFinder AI provides an intelligent solution by generating personalized gift recommendations using Artificial Intelligence.

Users enter details about the recipient and the occasion. The application processes these details through the backend and uses Google's Gemini API to generate suitable gift suggestions with explanations and images.

The application is developed using React.js for the frontend, Python Flask for the backend, SQLite for database management, and Google's Gemini API for AI-powered recommendations.

---

## 3. Problem Statement

Selecting meaningful and suitable gifts for different occasions is often difficult because people may not know what to purchase for someone with particular interests, preferences, and requirements.

Traditional gift-search platforms generally provide common suggestions that may not match individual requirements.

Therefore, there is a need for an intelligent gift recommendation system that understands user preferences and suggests suitable gifts according to the occasion, recipient, and available budget.

GiftFinder AI addresses this problem by generating personalized gift recommendations using Artificial Intelligence.

---

## 4. Objectives

The main objectives of GiftFinder AI are:

- To develop an AI-powered gift recommendation web application.
- To generate personalized gift suggestions for different occasions.
- To recommend gifts based on the recipient's age and relationship.
- To consider the user's budget while generating recommendations.
- To provide suggestions based on personal interests and preferences.
- To integrate Google's Gemini API for intelligent recommendations.
- To develop a simple and user-friendly interface.
- To manage application data using an SQLite database.
- To provide a complete full-stack application using React and Flask.

---

## 5. Project Features

### 5.1 Personalized Gift Recommendations
Generates gift suggestions based on information provided by the user.

### 5.2 Multiple Occasions
Supports gift recommendations for different occasions, such as birthdays and other celebrations.

### 5.3 Relationship-Based Suggestions
Considers the relationship between the user and the gift recipient, such as friend or family member.

### 5.4 Budget-Based Recommendations
Generates suggestions according to the user's specified budget.

### 5.5 Interest-Based Recommendations
Considers hobbies, interests, and personal preferences.

### 5.6 AI-Powered Suggestions
Uses Google's Gemini API to generate intelligent and personalized gift ideas.

### 5.7 Gift Explanations
Provides explanations describing why particular gifts may be suitable.

### 5.8 Gift Images
Displays images alongside gift recommendations to make suggestions easier to understand.

### 5.9 User-Friendly Interface
Provides a clean, attractive, and easy-to-use interface.

### 5.10 Backend Health Check
Provides an API endpoint to check backend availability and AI configuration status.

---

## 6. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Styling | CSS |
| Build Tool | Vite |
| Backend | Python Flask |
| Database | SQLite |
| AI Integration | Google Gemini API |
| Python AI SDK | google-genai |
| API Communication | REST API |
| CORS | Flask-CORS |
| Environment Configuration | python-dotenv |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

---

## 7. Frontend Architecture and Technologies

The frontend of GiftFinder AI is developed using React.js and CSS.

### Technologies Used

- **React.js:** Used to develop reusable user interface components.
- **CSS:** Used for styling, layouts, colors, and responsive design.
- **Vite:** Used as the frontend development and build tool.
- **Lucide React:** Used for interface icons.
- **Fetch API:** Used to communicate with the Flask backend.

### Frontend Responsibilities

1. Display the GiftFinder AI application interface.
2. Collect user information through the recommendation form.
3. Send the entered information to the backend.
4. Display personalized gift recommendations.
5. Display gift descriptions and images.
6. Handle loading states and error messages.

### Frontend Development URL

`http://localhost:5173`

---

## 8. Backend Architecture and Technologies

The backend is developed using Python Flask.

### Technologies Used

- **Python:** Main backend programming language.
- **Flask:** Handles HTTP requests and API endpoints.
- **Flask-CORS:** Allows communication between the frontend and backend.
- **SQLite:** Stores application data locally.
- **Google GenAI SDK:** Connects the application to Google's Gemini API.
- **python-dotenv:** Loads environment variables from the `.env` file.

### Backend Responsibilities

1. Receive requests from the React frontend.
2. Process user information.
3. Validate required input fields.
4. Generate prompts for the Gemini API.
5. Receive AI-generated gift recommendations.
6. Return recommendations to the frontend in JSON format.
7. Manage database initialization and connections.
8. Provide backend health-check functionality.

### Backend Development URL

`http://127.0.0.1:5000`

---

## 9. Database Integration – SQLite

**Database Used: SQLite**

GiftFinder AI uses SQLite as its database management system.

SQLite is a lightweight relational database that stores information locally without requiring a separate database server.

The backend connects to SQLite using Python's built-in `sqlite3` module.

### Database Implementation

The database connection and initialization logic are implemented in:

`backend/database.py`

The database file is:

`backend/giftfinder.db`

### Database Features

- Automatic database initialization.
- SQLite connection management.
- Structured recommendation history table.
- Automatic generation of unique record IDs.
- Timestamp tracking for database records.

### Supabase Integration

Supabase is not integrated in the current version of the project.

SQLite is the database technology currently implemented. Supabase PostgreSQL and Supabase Authentication may be considered in future versions for cloud-based database storage and user management.

---

## 10. Database Schema / Tables

The project currently contains one SQLite database table.

### Table Name: `recommendation_history`

| Column Name | Data Type | Constraint | Description |
|---|---|---|---|
| id | INTEGER | Primary Key, Auto Increment | Unique record ID |
| occasion | TEXT | NOT NULL | Gift occasion |
| relationship | TEXT | NOT NULL | Recipient relationship |
| age | INTEGER | NOT NULL | Recipient age |
| budget | REAL | NOT NULL | Gift budget |
| interests | TEXT | NOT NULL | Recipient interests |
| recommendations | TEXT | NOT NULL | Generated gift recommendations |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation date and time |

### Database Initialization

The `initialize_database()` function creates the `recommendation_history` table if it does not already exist.

The `get_connection()` function establishes a connection to the SQLite database and configures rows to be accessible using column names.

**Database File Location:** `backend/giftfinder.db`

**Database Implementation File:** `backend/database.py`

**Note:** The current implementation defines the recommendation history table. Database record insertion and retrieval should be implemented and verified separately before claiming that recommendation history is being saved and displayed.

---

## 11. Authentication and Authorization

The current version of GiftFinder AI does not implement a separate user registration, login, or role-based authorization system.

The recommendation functionality is accessible through the application's API.

### Possible Future Enhancements

- User registration and login.
- Secure password storage.
- User profile management.
- Authentication using Supabase Auth.
- Role-based access control.
- Personalized recommendation history for registered users.

---

## 12. API Endpoints and Documentation

The Flask backend provides REST API endpoints for communication with the React frontend.

### API Endpoint Summary

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays backend welcome message |
| GET | `/api/health` | Checks backend health and AI configuration |
| POST | `/api/recommend` | Generates personalized gift recommendations |

### 12.1 Backend Welcome Endpoint

**Method:** GET

**Endpoint:**

`http://127.0.0.1:5000/`

**Description:**

Checks whether the Flask backend is running and returns a welcome message.

### 12.2 Backend Health Check

**Method:** GET

**Endpoint:**

`http://127.0.0.1:5000/api/health`

**Description:**

Checks backend availability, database initialization status, and AI configuration mode.

### 12.3 Gift Recommendation Endpoint

**Method:** POST

**Endpoint:**

`http://127.0.0.1:5000/api/recommend`

**Description:**

Accepts user information and generates personalized gift recommendations.

**Sample Request Body:**

```json
{
  "occasion": "Birthday",
  "relationship": "Friend",
  "age": 21,
  "budget": 1000,
  "interests": "Reading and music",
  "preferences": "Useful and creative gifts"
}
```

**Expected Response:**

The backend returns a JSON response containing an explanation and gift recommendations. The exact response fields depend on the backend implementation.

---

## 13. AI Integration Details

GiftFinder AI integrates Google's Gemini API to generate personalized gift recommendations.

### AI Technology

- AI Provider: Google
- AI Model: Configured through the `GEMINI_MODEL` environment variable.
- Python SDK: `google-genai`

### AI Workflow

1. The user enters the occasion, relationship, age, budget, interests, and preferences.
2. The React frontend sends the information to the Flask backend.
3. The backend prepares a prompt using the submitted information.
4. The prompt is sent to Google's Gemini API.
5. Gemini processes the information and generates gift suggestions.
6. The backend processes the AI response.
7. The generated recommendations are returned to the frontend.
8. The frontend displays gift ideas, explanations, and images.

### AI Recommendation Benefits

- Personalized gift suggestions.
- Occasion-based recommendations.
- Budget-conscious suggestions.
- Interest-based gift ideas.
- Explanations for recommended gifts.

### Demo Mode

The application also includes demo recommendation functionality when the Gemini API key is not configured.

---

## 14. Project Folder Structure

The project follows a full-stack folder structure with separate frontend and backend components.

```text
GiftFinder-AI/
│
├── backend/
│   │
│   ├── app.py
│   ├── ai_recommendation.py
│   ├── database.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
│
└── README.md
```

### Folder Description

**backend/**
Contains the Flask application, AI recommendation logic, database connection, and Python dependencies.

**frontend/**
Contains the React application, CSS files, HTML entry point, and frontend dependencies.

**backend/app.py**
Main Flask application and API endpoints.

**backend/ai_recommendation.py**
Contains Gemini API integration and gift recommendation generation logic.

**backend/database.py**
Contains SQLite database connection and initialization functions.

**frontend/src/App.jsx**
Main React application component.

**frontend/src/App.css**
Contains application-specific styling.

**frontend/src/index.css**
Contains global styles.

**README.md**
Contains project documentation and setup instructions.

---

## 15. Installation and Setup Instructions

Follow the steps below to download, configure, and run GiftFinder AI locally.

### Prerequisites

Install the following software:

- Python 3.10 or later.
- Node.js and npm.
- Visual Studio Code.
- Git (optional).

### Step 1: Clone the GitHub Repository

Open a terminal and execute:

```bash
git clone https://github.com/gotamjnanitha-afk/giftfinder-ai.git
```

Navigate to the project directory:

```bash
cd giftfinder-ai
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Configure the environment variables as described in Section 16.

Start the Flask backend:

```bash
python app.py
```

The backend will be available at:

`http://127.0.0.1:5000`

### Step 3: Frontend Setup

Open a second terminal in Visual Studio Code.

Navigate to the frontend directory from the project root:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

### Step 4: Open the Application

Open your web browser and visit:

`http://localhost:5173`

The GiftFinder AI application is now ready to use.

**Important:** Keep both backend and frontend terminals running while using the application.

---

## 16. Environment Variables Configuration

GiftFinder AI uses environment variables to configure the Gemini API connection.

Create a `.env` file inside the backend folder.

### Example Configuration

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Replace the placeholder values with your actual Gemini API key and supported model name.

### Environment Variable Description

| Variable | Description |
|---|---|
| GEMINI_API_KEY | API key used to access Google Gemini |
| GEMINI_MODEL | Gemini model configured for recommendations |

### Security Guidelines

- Never upload the actual `.env` file to GitHub.
- Never expose your Gemini API key publicly.
- Keep API credentials private.
- Use `.env.example` to document the required environment variables.
- Do not share sensitive credentials in screenshots or project documentation.

---

## 17. Application Screenshots

Screenshots of the running application should be added here to demonstrate its functionality.

### Suggested Screenshots

**1. Home Page**

Shows the main GiftFinder AI interface.

**2. Recommendation Form**

Shows the form used to enter the occasion, relationship, age, budget, interests, and preferences.

**3. AI-Generated Recommendations**

Shows personalized gift suggestions generated by Gemini.

**4. Gift Images**

Shows the gift images displayed alongside recommendations.

**5. Backend API Testing**

Shows successful API responses from the Flask backend.

### Suggested Screenshot Folder

```text
screenshots/
│
├── home-page.png
├── recommendation-form.png
├── gift-recommendations.png
└── api-testing.png
```

After adding the screenshot files to your repository, they can be displayed in this section using Markdown image links.

Example:

```markdown
![GiftFinder AI Home Page](screenshots/home-page.png)
```

---

## 18. Deployment Details

### Current Deployment Status

**Local Development**

GiftFinder AI currently runs locally using separate frontend and backend development servers.

| Component | Development URL |
|---|---|
| React Frontend | http://localhost:5173 |
| Flask Backend | http://127.0.0.1:5000 |

### GitHub Repository

Project source code:

https://github.com/gotamjnanitha-afk/giftfinder-ai

### Future Deployment Options

The application can be deployed online using the following services:

- **Frontend:** Vercel or Netlify.
- **Backend:** Render or another Python-compatible hosting platform.
- **Database:** Supabase PostgreSQL or another hosted database service.

Online deployment has not yet been completed.

---

## 19. Future Enhancements

The following features can be included in future versions:

1. Integrate Supabase for cloud database management.
2. Add user registration and authentication.
3. Implement personalized user profiles.
4. Add a wishlist to save favorite gift ideas.
5. Store and retrieve recommendation history.
6. Improve gift image search and display.
7. Add product purchase links.
8. Add price comparison functionality.
9. Support additional occasions and relationship categories.
10. Improve AI recommendation accuracy.
11. Deploy the application online.
12. Add user feedback to improve recommendation quality.

---

## 20. References and Documentation

The following resources were used during the development of GiftFinder AI:

- React Documentation: https://react.dev/
- Python Documentation: https://docs.python.org/3/
- Flask Documentation: https://flask.palletsprojects.com/
- SQLite Documentation: https://www.sqlite.org/docs.html
- Google Gemini API Documentation: https://ai.google.dev/gemini-api/docs
- Google GenAI Python SDK: https://googleapis.github.io/python-genai/
- Vite Documentation: https://vite.dev/
- GitHub Documentation: https://docs.github.com/

---

## Project Information

**Project Name:** GiftFinder AI

**Project Type:** Full-Stack AI-Based Web Application

**Frontend:** React.js and CSS

**Backend:** Python Flask

**Database:** SQLite

**AI Integration:** Google Gemini API

**Version Control:** Git and GitHub

**GitHub Repository:**  
https://github.com/gotamjnanitha-afk/giftfinder-ai

---

*Gift