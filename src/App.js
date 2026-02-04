import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Pages (Components)

function Home() {
  return <h2>Home Page</h2>;
}

function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

function Dashboard() {
  return <h2>Dashboard Page</h2>;
}

function Profile() {
  return <h2>Profile Page</h2>;
}

function NotFound() {
  return <h2>Page Not Found</h2>;
}

// Main App

function App() {
  return (
    <BrowserRouter>

      {/* Navigation Bar */}
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/profile">Profile</Link>
      </nav>

      {/* Routes */}
      <Routes>
        {/* Experiment 1 */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Experiment 2 */}
        <Route path="/contact" element={<Contact />} />

        {/* Experiment 3 */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Experiment 4 - Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
