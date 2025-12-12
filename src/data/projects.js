import stonks from "../assets/images/stonks.png";
// import sendfrom from "../assets/images/sendform.jpg";
// import semicolon from "../assets/images/semicolon.png";
// import scroll from "../assets/images/scroll.jpg";
// import getv from "../assets/images/get-v.jpg";
import hft from "../assets/images/hft.jpeg";
import ofi from "../assets/images/OFI.jpeg";
import walk from "../assets/images/WALK.webp";
import stag from "../assets/images/Stag.jpg";
import spacex from "../assets/images/Spacex.jpeg";
import crisp from "../assets/images/Crisp.webp";
import federated from "../assets/images/Blockchain1.jpg";
// import stocks from "../assets/images/stocks.png";
import lnn from "../assets/images/LNN.jpg";
import ba from "../assets/images/BI.png";

export const projects = [
  {
    title: "High Frequency Implied Volatility Forecasting",
    image: hft,
    link: "https://github.com/yourusername/hft-volatility-forecasting",
    description:
      "Forecasted 10-second-ahead implied volatility using 25+ microstructure features with LightGBM, achieving 87% correlation and real-time inference under 5ms for high-frequency trading strategies.",
  },
  {
    title: "Optimal Order & OFI in Equity Market",
    image: ofi,
    link: "https://github.com/yourusername/optimal-order-ofi",
    description:
      "Built convex optimization and Robbins–Monro stochastic models for optimal order execution across exchanges, reducing execution costs by 18% and improving success rates by 25%.",
  },
  {
    title: "W.A.L.K – AI Biomedical Gait Optimization",
    image: walk,
    link: "https://vitapincubation.com/walk",
    description:
      "An AI-driven biomedical device for drop-foot rehabilitation that improved patient gait outcomes by 25% using machine learning, computer vision, and sensor-based real-time feedback.",
  },
  {
    title: "STAG – Smart Energy Optimization App",
    image: stag,
    link: "https://github.com/yourusername/stag-energy",
    description:
      "AI-powered IoT-integrated mobile app for smart energy optimization in Indian households, improving efficiency by 40% and securing 3rd place in Andhra Pradesh state competition.",
  },
  {
    title: "SpaceX Falcon 9 Landing Prediction",
    image: spacex,
    link: "https://github.com/yourusername/spacex-landing-prediction",
    description:
      "Predicted Falcon 9 landing success with 85% accuracy using Logistic Regression, Decision Trees, and XGBoost as part of IBM Data Science Capstone.",
  },
  {
    title: "CRISP – Smart Transit & Route Optimization",
    image: crisp,
    link: "https://github.com/yourusername/crisp-transit",
    description:
      "ML-based public transit tracking and route optimization system integrating GPS and microcontrollers, improving transportation efficiency by 15%. Published at NCAIT-2023.",
  },
  {
    title: "Federated Learning for Secure ML (Patent)",
    image: federated,
    link: "https://github.com/yourusername/federated-learning-privacy",
    description:
      "Designed a federated learning framework reducing centralized data dependency by 40%, improving training efficiency by 25%, and enabling privacy-preserving distributed ML deployment.",
  },
  {
    title: "Stock Market Price Prediction System",
    image: stonks,
    link: "https://github.com/yourusername/stock-market-prediction",
    description:
      "Time-series stock prediction system using ARIMA, SARIMA, LSTM, RNN, and hybrid ARIMA-ANN models for financial forecasting and analysis.",
  },
  {
    title: "Liquid Neural Network Audio Classification",
    image: lnn,
    link: "https://github.com/yourusername/liquid-neural-network-audio",
    description:
      "Species classification system for cetacean audio using Liquid Neural Networks with optimized feature extraction and training parameters.",
  },
  {
    title: "British Airways Data Science Job Simulation",
    image: ba,
    link: "https://www.theforage.com/simulations",
    description:
      "Completed a data science simulation analyzing customer booking behavior for British Airways, built predictive models and data-driven insights to improve customer segmentation and retention.",
  },
];
