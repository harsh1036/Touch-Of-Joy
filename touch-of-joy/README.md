# Touch Of Joy - Beauty Parlor Website

A luxurious, responsive beauty parlor website for ladies, built with HTML, CSS, JavaScript, and a Node.js/Express backend.

## Project Structure

```
touch-of-joy/
│
├── client/                 # Frontend Website
│   ├── index.html          # Main HTML structure
│   ├── style.css           # Styling and responsive design
│   └── script.js           # Interactive functionality and API calls
│
└── server/                 # Backend API
    ├── server.js           # Express app entry point
    ├── package.json        # Dependencies
    ├── .env                # Environment variables (Create this!)
    ├── models/
    │   └── Contact.js      # Mongoose schema for contact form
    └── routes/
        └── contactRoutes.js # API endpoints for contact
```

## Setup Instructions

### 1. Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file with your MongoDB connection string:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/touchofjoy
   PORT=5000
   ```
   
4. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. The frontend does not require any build tools. Simply open `client/index.html` in your web browser.
2. For testing the contact form locally, ensure the backend is running on `http://localhost:5000`.
3. **Important:** When deploying, remember to update the `BACKEND_URL` constant in `client/script.js` to match your deployed backend URL (e.g., your Render URL).

## Deployment

### Frontend (Vercel)
1. Push your code to a new GitHub repository.
2. Log into [Vercel](https://vercel.com/), click "Add New Project", and import your repository.
3. Set the Framework Preset to "Other".
4. Set the Root Directory to `client`.
5. Click Deploy!

### Backend (Render)
1. In [Render](https://render.com/), create a new "Web Service" and connect your GitHub repo.
2. Set the Root Directory to `server`.
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. **Crucial:** Go to the Environment variables section and add `MONGO_URI` with your MongoDB Atlas connection string.
6. Copy the resulting Render URL and paste it into `client/script.js` (`BACKEND_URL` variable). Redeploy your frontend in Vercel to reflect the changes.

## Features
- Fully responsive modern UI
- Smooth scrolling and animations
- Working contact form connected to MongoDB
- Luxury aesthetic with hand-picked color palette
- High-quality free placeholder images
