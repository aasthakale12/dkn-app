// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import UploadAsset from "./pages/UploadAsset";
import SearchAssets from "./pages/SearchAssets";
import AssetDetails from "./pages/AssetDetails";
import ReviewConsole from "./pages/ReviewConsole";

function App() {
  return (
    <Router>
      <Routes>
        {/* default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* main app pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadAsset />} />
        <Route path="/search" element={<SearchAssets />} />
        <Route path="/asset/:id" element={<AssetDetails />} />
        <Route path="/review" element={<ReviewConsole />} />
        
        {/* fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
