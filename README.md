# 📊 Mathematics Research Survey

A complete web application for conducting research on students' performance in Mathematics. This project includes a survey questionnaire, response collection system, and an admin dashboard with analytics and data export capabilities.

## 🎯 Features

✅ **User-Friendly Survey Form**
- 6 multiple-choice questions
- 1 open-ended question for suggestions
- Responsive design for mobile and desktop

✅ **Admin Dashboard**
- Real-time data visualization with charts
- View all responses in a table
- Statistics and analytics
- Export data to CSV

✅ **Data Management**
- Secure data collection
- Local JSON file storage (no database required)
- Delete responses capability
- Auto-generated response IDs

✅ **Responsive Design**
- Works on all devices
- Clean, modern UI
- Professional appearance

## 📋 Project Structure

```
MATHS-RESEARCH-SURVEY/
├── public/
│   ├── index.html              # Home page
│   ├── questionnaire.html      # Survey form
│   ├── dashboard.html          # Admin dashboard
│   └── css/
│       └── style.css           # Styling
├── data/
│   └── responses.json          # Survey responses (auto-created)
├── server.js                   # Express server
├── package.json                # Dependencies
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/gadzofaculty-selasi/MATHS-RESEARCH-SURVEY.git
cd MATHS-RESEARCH-SURVEY
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
```

The application will be running at `http://localhost:3000`

### Development Mode

For development with auto-reload:
```bash
npm run dev
```

## 📖 Usage

### For Respondents
1. Go to http://localhost:3000
2. Click "Start Survey"
3. Answer all 7 questions
4. Click "Submit Response"
5. Response is saved automatically

### For Administrators
1. Go to http://localhost:3000/dashboard.html
2. View all responses in real-time
3. Check statistics and charts
4. Export data to CSV for further analysis
5. Delete responses if needed (careful!)

## 📊 API Endpoints

### Submit Response
```
POST /api/submit
Content-Type: application/json

{
  "q1": "Lack of interest",
  "q2": "Yes",
  "q3": "Every day",
  "q4": "Algebra",
  "q5": "Well",
  "q6": "Often",
  "q7": "More practice and better teaching methods"
}
```

### Get All Responses
```
GET /api/responses
```

Response:
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### Get Statistics
```
GET /api/statistics
```

### Export to CSV
```
GET /api/export/csv
```

### Delete Response
```
DELETE /api/responses/:id
```

## 🔒 Data Privacy

- All responses are stored locally on your server
- No third-party data sharing
- Responses include timestamp and unique ID
- Delete functionality available for data management

## 🛠️ Customization

### Change Questions
Edit `public/questionnaire.html` and update the form fields

### Customize Styling
Edit `public/css/style.css`

### Change Port
In `server.js`, modify:
```javascript
const PORT = process.env.PORT || 3000;
```

## 📤 Deployment

### Deploy to Heroku

1. Create a Heroku account
2. Install Heroku CLI
3. In project directory:
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Deploy to Vercel (Frontend Only)
Deploy the `public` folder to Vercel static hosting

### Deploy to Your Own Server
1. Upload files to your server
2. Install Node.js
3. Run `npm install && npm start`

## 📈 Data Analysis

Exported CSV includes:
- Response ID
- Timestamp
- All 6 multiple-choice answers
- Open-ended suggestion

Use Excel, Google Sheets, or Python for further analysis

## 🐛 Troubleshooting

**Port already in use**
```bash
# Change PORT in .env or command line
PORT=5000 npm start
```

**No responses showing**
- Check if `data/responses.json` exists
- Verify API endpoints in browser console

**Styling not loading**
- Clear browser cache
- Check if `public/css/style.css` exists

## 📞 Support

For issues or questions:
- Check the code comments
- Review API endpoints
- Verify file structure

## 📝 License

MIT License - Feel free to use this project for your research

## 👨‍🔬 About

Created by: **Gadzo Sedem**
Research Topic: "Poor Performance of Students in Mathematics"

---

Made with ❤️ for educational research
