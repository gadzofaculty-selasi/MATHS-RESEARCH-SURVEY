const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Data file path
const dataFile = path.join(__dirname, 'data', 'responses.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize responses file if it doesn't exist
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

// Helper function to read responses
function getResponses() {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper function to save responses
function saveResponses(responses) {
  fs.writeFileSync(dataFile, JSON.stringify(responses, null, 2));
}

// API Routes

// Submit survey response
app.post('/api/submit', (req, res) => {
  try {
    const responses = getResponses();
    const newResponse = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      ...req.body
    };
    responses.push(newResponse);
    saveResponses(responses);
    res.json({ 
      success: true, 
      message: 'Response submitted successfully',
      id: newResponse.id 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error submitting response',
      error: error.message 
    });
  }
});

// Get all responses
app.get('/api/responses', (req, res) => {
  try {
    const responses = getResponses();
    res.json({
      success: true,
      count: responses.length,
      data: responses
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error retrieving responses',
      error: error.message 
    });
  }
});

// Get response statistics
app.get('/api/statistics', (req, res) => {
  try {
    const responses = getResponses();
    
    // Calculate statistics
    const stats = {
      total: responses.length,
      q1: {},
      q2: {},
      q3: {},
      q4: {},
      q5: {},
      q6: {}
    };

    responses.forEach(response => {
      ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].forEach(question => {
        const answer = response[question];
        if (answer) {
          stats[question][answer] = (stats[question][answer] || 0) + 1;
        }
      });
    });

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error calculating statistics',
      error: error.message 
    });
  }
});

// Export to CSV
app.get('/api/export/csv', (req, res) => {
  try {
    const responses = getResponses();
    
    if (responses.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No responses to export' 
      });
    }

    // Create CSV content
    const headers = ['ID', 'Timestamp', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7'];
    const rows = responses.map(r => [
      r.id,
      r.timestamp,
      r.q1,
      r.q2,
      r.q3,
      r.q4,
      r.q5,
      r.q6,
      `"${(r.q7 || '').replace(/"/g, '""')}"`
    ]);

    const csv = [headers, ...rows]
      .map(row => row.join(','))
      .join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="responses.csv"');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error exporting data',
      error: error.message 
    });
  }
});

// Delete a response (admin only)
app.delete('/api/responses/:id', (req, res) => {
  try {
    const responses = getResponses();
    const filtered = responses.filter(r => r.id !== req.params.id);
    
    if (filtered.length === responses.length) {
      return res.status(404).json({ 
        success: false, 
        message: 'Response not found' 
      });
    }

    saveResponses(filtered);
    res.json({ 
      success: true, 
      message: 'Response deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting response',
      error: error.message 
    });
  }
});

// Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📊 Admin Dashboard: http://localhost:${PORT}/dashboard.html`);
});
