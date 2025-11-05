import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserDetails from "./pages/UserDetails";
import "./index.css";
import UsersProvider from "./context/UsersContext";


function Layout({ children }) {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link className="brand" to="/">User Dashboard</Link>
          <nav className="row" style={{gap:12}}>
            <Link className="link" to="">Home</Link>
            <Link className="link" href="" target="_blank" rel="noreferrer">Back</Link>
          </nav>
        </div>
      </header>
      {children}
      
    </>
  );
}

export default function App() {
  return (
    <UsersProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </UsersProvider>
  );
}

function NotFound() {
  return (
    <div className="container">
      <div className="card">
        <h2 className="card-title">404 – Not Found</h2>
        <p className="muted">The page you are looking for doesn’t exist.</p>
        <div className="spr>ace" />
        <Link className="link" to="/">Go home</Link>
      </div>
    </div>
  );
}
