
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

// Component to re-run scripts on route change
function ScriptRunner() {
  const location = useLocation();

  useEffect(() => {
    // This is a naive way to trigger custom scripts or animations that rely on DOM ready
    // For a 100% clone, we trigger window load or custom events if needed
    // window.dispatchEvent(new Event('load'));
  }, [location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScriptRunner />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
