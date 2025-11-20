import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Portfolio from './pages/Portfolio';

function App() {
  

  return (
    <Router>
          <Route path="/portfolio" element={<Portfolio />} />
    </Router>
  );
}

export default App
