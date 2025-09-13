// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomerReviewPage from "./CustomerReviewPage"

function App() {
  return (
      <Router>
        <Routes>
          <Route path="/" element={<CustomerReviewPage />} />
        </Routes>
      </Router>
  );
}

export default App;