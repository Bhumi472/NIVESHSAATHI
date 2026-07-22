# 📈 NiveshSaathi — AI-Powered Stock Market Analysis & Forecasting Platform

A full-stack AI-powered stock market analytics platform for investors, students, and financial enthusiasts to analyze stock market trends, compare AI prediction models, and gain actionable investment insights through an interactive dashboard.

NiveshSaathi combines **live stock market data, machine learning-based forecasting, technical analysis, performance evaluation, interactive visualization, and AI-powered investment recommendations** into a modern React application.

> 🚧 **Status:** Active Development — Live stock market integration, AI prediction comparison, historical analytics, interactive dashboards, and investment recommendation modules are implemented. Future development focuses on real deep-learning model integration, portfolio management, sentiment analysis, watchlists, and personalized investment insights.

---

# 🎯 Problem Statement

Stock market investing requires understanding historical trends, technical indicators, company performance, and future price movements. Many beginner investors rely on intuition or incomplete information, while professional financial tools are often expensive and difficult to understand.

Modern financial markets generate enormous amounts of data every second. Extracting meaningful insights from this data requires advanced analytical tools and predictive models.

Common challenges faced by investors include:

- Difficulty understanding historical price trends
- Lack of affordable AI-based forecasting tools
- Comparing multiple prediction techniques
- Visualizing stock performance
- Identifying investment opportunities
- Understanding market volatility
- Measuring prediction accuracy
- Making informed investment decisions

Traditional investment workflows often follow:

```text
Market Data
      │
      ▼
Manual Research
      │
      ▼
Technical Analysis
      │
      ▼
Investment Decision
```

However, a modern AI-assisted investment workflow extends beyond manual analysis:

```text
Live Market Data
        │
        ▼
Historical Analysis
        │
        ▼
Feature Engineering
        │
        ▼
AI Prediction Models
        │
        ▼
Model Comparison
        │
        ▼
Performance Evaluation
        │
        ▼
Investment Recommendation
```

NiveshSaathi aims to simplify stock market analysis by combining machine learning, interactive visualization, and intelligent investment guidance into a single platform.

---

# ⚙️ Tech Stack

| Layer | Technology |
|--------|------------|
| Frontend | React.js + Vite |
| Programming Language | JavaScript (ES6) |
| Styling | CSS3 |
| Visualization | Recharts |
| API Integration | Alpha Vantage API |
| Machine Learning | RNN & LSTM (Simulation) |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

# ✨ Core Features

## 📊 Live Market Dashboard

The Live Market Dashboard provides users with current market information and historical stock performance.

Features include:

- Live Stock Price
- Company Information
- Daily High & Low
- Previous Close
- Trading Volume
- Historical Closing Prices
- Interactive Price Charts
- Market Overview

---

## 🤖 AI Prediction Engine

The AI Prediction Engine estimates future stock prices using multiple neural network architectures and compares their performance.

Current implementation includes:

- Simple RNN Prediction
- LSTM Prediction
- Future Price Forecast
- Trend Analysis
- Performance Comparison
- Best Model Selection

Future versions will integrate actual TensorFlow and PyTorch trained models for real-world forecasting.

---

## 📈 Historical Trend Analysis

The platform visualizes historical stock performance to help investors understand long-term market behavior.

Analytics include:

- Daily Closing Prices
- Trend Visualization
- Price Movement Analysis
- Historical Performance
- Moving Trend Observation
- Time-Series Visualization

---

## 📉 Prediction Comparison

Multiple prediction models are evaluated using common regression metrics.

Performance metrics include:

- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- Mean Absolute Error (MAE)
- R² Score
- Model Accuracy Comparison

This enables users to compare prediction quality before making investment decisions.

---

## 💡 AI Investment Recommendation

Based on stock trends and AI-generated forecasts, the recommendation engine provides investment guidance.

Current recommendation categories include:

- Buy
- Hold
- Sell

Future recommendations will include:

- Confidence Score
- Risk Level
- Investment Horizon
- Portfolio Allocation Suggestions

---

## 📊 Interactive Data Visualization

The dashboard uses interactive charts to simplify financial analysis.

Visualizations include:

- Historical Price Chart
- Prediction Comparison Chart
- Performance Metrics
- Market Trend Analysis
- Interactive Tooltips
- Responsive Graphs

---

## 🌐 API Integration

NiveshSaathi integrates with the Alpha Vantage API to retrieve live stock market information.

The integration provides:

- Company Overview
- Historical Price Data
- Daily Stock Prices
- Market Statistics
- Real-Time Updates

Future versions will support additional financial APIs for broader market coverage.

---

# 🎯 Key Objectives

The primary objectives of NiveshSaathi are:

- Simplify stock market analysis
- Demonstrate AI applications in finance
- Compare multiple forecasting models
- Improve financial decision-making
- Visualize historical stock trends
- Provide educational insights into stock prediction
- Encourage data-driven investing

---

# 🚀 Key Highlights

✅ Live Stock Data Retrieval

✅ Interactive Historical Charts

✅ AI-Based Price Prediction

✅ RNN vs LSTM Comparison

✅ Performance Metrics Dashboard

✅ Investment Recommendation Engine

✅ Responsive React Interface

✅ Modern Financial Dashboard

---

# 🧠 Machine Learning Workflow

```text
Historical Stock Data
        │
        ▼
Data Preprocessing
        │
        ▼
Normalization
        │
        ▼
Sequence Generation
        │
        ▼
Prediction Models
        │
 ┌──────┴─────────┐
 ▼                ▼
RNN             LSTM
 │                │
 └──────┬─────────┘
        ▼
Prediction Comparison
        │
        ▼
Performance Evaluation
        │
        ▼
Investment Recommendation
```

---

# 📊 Dashboard Modules

The application currently contains the following major modules:

## 📈 Dashboard

Displays live stock information, company details, and market overview.

---

## 📉 Historical Analysis

Visualizes historical stock performance using interactive charts.

---

## 🤖 AI Prediction

Generates future stock price predictions using RNN and LSTM models.

---

## 📋 Performance Evaluation

Compares prediction models using multiple evaluation metrics.

---

## 💼 Investment Insights

Provides AI-generated recommendations based on trend analysis and prediction performance.

---

# 📂 Project Structure

```text
NIVESH-SAATHI/
│
├── src/
│   ├── App.jsx
│   ├── api.js
│   ├── models.js
│   ├── components/
│   ├── assets/
│   └── styles/
│
├── public/
│
├── package.json
├── vite.config.js
├── vercel.json
├── index.html
└── README.md
```

---

# 🏗️ System Architecture

```text
                           USER
                             │
                             ▼
                React + Vite Frontend
                             │
      ┌──────────────────────┼──────────────────────┐
      ▼                      ▼                      ▼
 Stock Dashboard      Prediction Engine      Company Profile
      │                      │                      │
      └──────────────┬───────┴──────────────┬───────┘
                     │                      │
                     ▼                      ▼
          Alpha Vantage API         Historical Dataset
                     │                      │
                     └──────────┬───────────┘
                                ▼
                     Data Processing Layer
                                │
          ┌─────────────────────┼──────────────────────┐
          ▼                     ▼                      ▼
     Data Cleaning        Feature Extraction      Normalization
          │                     │                      │
          └──────────────┬──────┴──────────────┬──────┘
                         ▼                     ▼
                  RNN Prediction          LSTM Prediction
                         │                     │
                         └──────────┬──────────┘
                                    ▼
                        Performance Evaluation
                                    │
                                    ▼
                        AI Investment Recommendation
                                    │
                                    ▼
                         Interactive Dashboard
```

---

# 🔄 End-to-End Application Workflow

The complete workflow of NiveshSaathi follows these stages:

```text
User Opens Application
        │
        ▼
Enter Stock Symbol
        │
        ▼
Validate Symbol
        │
        ▼
Fetch Historical Data
        │
        ▼
Retrieve Company Details
        │
        ▼
Generate Interactive Charts
        │
        ▼
Run AI Prediction Models
        │
        ▼
Compare Predictions
        │
        ▼
Evaluate Performance
        │
        ▼
Generate Investment Insights
        │
        ▼
Display Dashboard
```

---

# 📊 Dashboard Overview

The dashboard provides a centralized interface for monitoring stock performance and prediction results.

Current dashboard includes:

- Live Stock Price
- Company Information
- Historical Price Trends
- AI Predictions
- Performance Metrics
- Investment Recommendation
- Market Summary
- Interactive Charts

---

# 📈 Stock Analysis Pipeline

```text
Stock Symbol
      │
      ▼
Market API
      │
      ▼
Historical Dataset
      │
      ▼
Data Cleaning
      │
      ▼
Feature Engineering
      │
      ▼
Prediction Models
      │
      ▼
Prediction Results
      │
      ▼
Recommendation Engine
```

---

# 🤖 AI Prediction Pipeline

The AI module estimates future stock prices using multiple neural network architectures.

```text
Historical Prices
        │
        ▼
Sequence Generation
        │
        ▼
Feature Scaling
        │
        ▼
Model Input
        │
 ┌──────┴───────────┐
 ▼                  ▼
Simple RNN       LSTM
 │                  │
 └────────┬─────────┘
          ▼
Predicted Prices
          │
          ▼
Performance Comparison
          │
          ▼
Investment Recommendation
```

---

# 📊 Model Evaluation

The prediction engine compares models using multiple evaluation metrics.

Current metrics include:

- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- Mean Absolute Error (MAE)
- R² Score

Future versions will include:

- Directional Accuracy
- Mean Absolute Percentage Error (MAPE)
- Confidence Interval
- Cross Validation
- Ensemble Comparison

---

# 🌐 API Architecture

NiveshSaathi retrieves financial information using REST API requests.

```text
React Frontend
      │
      ▼
API Request
      │
      ▼
Alpha Vantage API
      │
      ▼
JSON Response
      │
      ▼
Data Processing
      │
      ▼
Dashboard Components
```

---

# 📡 API Modules

## Company Information

Provides:

- Company Name
- Industry
- Sector
- Market Capitalization
- Description

---

## Historical Data

Provides:

- Daily Closing Price
- Opening Price
- High Price
- Low Price
- Volume

---

## Prediction Data

Provides:

- Predicted Price
- Trend Direction
- Model Accuracy
- Confidence Score (Future)

---

# 📁 Detailed Project Structure

```text
NIVESH-SAATHI/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │      ├── Dashboard
│   │      ├── Charts
│   │      ├── Prediction
│   │      ├── Recommendation
│   │      ├── Navbar
│   │      └── Footer
│   │
│   ├── api/
│   │      └── AlphaVantage.js
│   │
│   ├── models/
│   │      ├── RNN.js
│   │      └── LSTM.js
│   │
│   ├── utils/
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

# 📂 Component Architecture

```text
App
 │
 ├── Navbar
 │
 ├── Dashboard
 │     ├── Company Card
 │     ├── Stock Summary
 │     ├── Price Chart
 │     ├── Prediction Chart
 │     ├── Metrics
 │     └── Recommendation
 │
 └── Footer
```

---

# 🔄 Data Flow

```text
User Input
      │
      ▼
Stock Symbol
      │
      ▼
API Request
      │
      ▼
Market Data
      │
      ▼
Prediction Engine
      │
      ▼
Evaluation Layer
      │
      ▼
Dashboard Visualization
```

---

# 📈 Visualization Modules

The dashboard includes multiple visual analytics:

- Historical Stock Price Chart
- Prediction Comparison Chart
- Model Performance Metrics
- Daily Price Movement
- Trend Visualization
- AI Recommendation Panel

---

# 🎯 Design Goals

The platform is designed with the following objectives:

- Simple User Experience
- Fast Performance
- Interactive Visualizations
- AI-Based Analysis
- Educational Value
- Responsive Design
- Modular Architecture
- Easy Scalability

---

# ⚡ Current Capabilities

- Live Market Data
- Historical Price Visualization
- Company Profile
- AI Prediction Comparison
- Investment Recommendation
- Responsive Dashboard
- Performance Evaluation
- Interactive Charts

---

# 🚀 Quick Start

## 📋 Prerequisites

Before running NiveshSaathi, ensure the following software is installed on your system.

### Required

- Node.js (v18 or later)
- npm
- Git

### Optional

- Visual Studio Code
- Vercel CLI
- Alpha Vantage API Key

---

# 📥 Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/NiveshSaathi.git

cd NiveshSaathi
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
VITE_ALPHA_VANTAGE_API_KEY=YOUR_API_KEY
```

Obtain your free API key from:

https://www.alphavantage.co/support/#api-key

> Never commit your API keys or secrets to GitHub.

---

## 4. Start Development Server

```bash
npm run dev
```

The application will start at:

```text
http://localhost:5173
```

---

## 5. Build Production Version

```bash
npm run build
```

---

## 6. Preview Production Build

```bash
npm run preview
```

---

# 🌍 Deployment

NiveshSaathi can be deployed on multiple hosting platforms.

Supported platforms include:

- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

Recommended:

```text
Frontend → Vercel
```

---

# 📸 Application Screenshots

## 🏠 Home Dashboard

> Add Screenshot Here

---

## 📊 Stock Analysis Dashboard

> Add Screenshot Here

---

## 📈 Historical Price Visualization

> Add Screenshot Here

---

## 🤖 AI Prediction Module

> Add Screenshot Here

---

## 📋 Model Comparison

> Add Screenshot Here

---

## 💡 Investment Recommendation

> Add Screenshot Here

---

# 🧪 Testing

Current testing focuses on:

- API Response Validation
- Prediction Module
- Historical Data Visualization
- Dashboard Rendering
- Responsive UI
- Error Handling

Future automated testing includes:

- Unit Testing
- Integration Testing
- End-to-End Testing
- Performance Testing

---

# 📈 Future Enhancements

The platform roadmap includes the following features.

## 🤖 Advanced AI

- TensorFlow Integration
- PyTorch Integration
- Transformer Models
- Ensemble Learning

---

## 📊 Financial Analytics

- Technical Indicators

  - RSI
  - MACD
  - Bollinger Bands
  - EMA
  - SMA

- Candlestick Analysis
- Pattern Recognition

---

## 💼 Portfolio Management

- Portfolio Tracking
- Profit & Loss Analysis
- Asset Allocation
- Portfolio Performance
- Diversification Analysis

---

## 🔔 Smart Alerts

- Price Alerts
- News Alerts
- Trend Alerts
- Buy Notifications
- Sell Notifications

---

## 📰 News & Sentiment Analysis

- Financial News Integration
- Twitter Sentiment
- Company News
- AI News Summary
- Sentiment Score

---

## 👤 User Features

- User Authentication
- Watchlist
- Saved Predictions
- Favorite Stocks
- Investment History

---

## 📱 Cross Platform Support

- Android Application
- iOS Application
- Progressive Web App (PWA)

---

# 🛣️ Development Roadmap

## Phase 1 — Foundation

- [x] React + Vite Setup
- [x] Dashboard UI
- [x] Alpha Vantage Integration
- [x] Historical Charts
- [x] Interactive Components

---

## Phase 2 — Prediction Engine

- [x] RNN Prediction
- [x] LSTM Prediction
- [x] Prediction Comparison
- [x] Performance Metrics

---

## Phase 3 — Analytics

- [ ] Technical Indicators
- [ ] Moving Average
- [ ] Volume Analysis
- [ ] Trend Detection
- [ ] Volatility Analysis

---

## Phase 4 — User Features

- [ ] Authentication
- [ ] Watchlist
- [ ] Portfolio
- [ ] Notifications
- [ ] Saved Predictions

---

## Phase 5 — AI Enhancement

- [ ] TensorFlow Models
- [ ] PyTorch Models
- [ ] Sentiment Analysis
- [ ] News Processing
- [ ] Recommendation Engine

---

## Phase 6 — Production Ready

- [ ] CI/CD Pipeline
- [ ] Docker Support
- [ ] Unit Testing
- [ ] Cloud Deployment
- [ ] Monitoring

---

# ⚡ Performance Goals

The application is designed to achieve:

- Fast Page Loading
- Responsive UI
- Interactive Charts
- Efficient API Usage
- Modular Codebase
- Easy Scalability

---

# 🤝 Contributing

Contributions are welcome.

If you would like to contribute:

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push to your branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute the project for educational and research purposes.

---

# 👩‍💻 Author

## **Bhumi Boinwad**

**Artificial Intelligence & Data Science Engineer**

### Areas of Interest

- Artificial Intelligence
- Machine Learning
- Deep Learning
- Data Science
- Financial Analytics
- Time Series Forecasting
- Full Stack Development
- Generative AI

---

## Connect with Me

**GitHub**

https://github.com/Bhumi472

**LinkedIn**

(Add your LinkedIn Profile)

**Email**

(Add your Email)

---

# ⭐ Support

If you found this project useful,

⭐ Star the repository

🍴 Fork the project

💬 Share your feedback

🚀 Contribute to future development

---

# 🎯 Vision

NiveshSaathi aims to simplify stock market analysis by combining artificial intelligence, financial analytics, and interactive visualization into an accessible platform for investors, students, and researchers.

The long-term vision is to build a complete AI-driven investment assistant capable of forecasting stock prices, analyzing financial news, managing portfolios, generating intelligent recommendations, and helping users make informed investment decisions through explainable and data-driven insights.

---

<div align="center">

# 📈 NiveshSaathi

### Analyze Markets. Predict Trends. Invest Smarter.

**AI-Powered Stock Market Analysis & Forecasting Platform**

⭐ If you enjoyed this project, consider giving it a star!

</div>
