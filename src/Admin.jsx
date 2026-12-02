import { useState } from "react";
import "./Admin.css";

function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");

  const [invoice, setInvoice] = useState({
    clientName: "",
    phone: "",
    service: "",
    amount: "",
    invoiceDate: new Date().toISOString().slice(0, 10),
  });

  const [generatedInvoice, setGeneratedInvoice] = useState(null);

  const handleInvoiceChange = (event) => {
    const { name, value } = event.target;

    setInvoice((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleGenerateInvoice = (event) => {
    event.preventDefault();

    setGeneratedInvoice({
      ...invoice,
      invoiceNumber: `QQ-${Date.now()}`,
    });
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    const cleanUsername = username.trim();

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: cleanUsername,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed. Check your username and password.");
        return;
      }

      setIsLoggedIn(true);
      await loadEnquiries();
    } catch (err) {
      setError(err.message || "Could not connect to backend.");
    }
  };

  const loadEnquiries = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Could not load enquiries.");
      }

      const data = await response.json();
      setEnquiries(data);
      setError("");
    } catch (err) {
      setError(err.message || "Could not load enquiries.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setIsLoggedIn(false);
      setEnquiries([]);
      setUsername("");
      setPassword("");
      setError("");
    }
  };

  if (!isLoggedIn) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <div className="admin-brand">QUICKQUT</div>
          <h1>Admin Login</h1>
          <p className="admin-subtitle">Sign in to manage enquiries</p>

          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button className="admin-primary-button" type="submit">
            Login
          </button>

          {error && <p className="admin-error">{error}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <div className="admin-brand">QUICKQUT</div>
          <h1>Admin Dashboard</h1>
          <p className="admin-subtitle">Manage your customer enquiries</p>
        </div>

        <button className="admin-logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="admin-summary">
        <div>
          <p>Total Enquiries</p>
          <strong>{enquiries.length}</strong>
        </div>
      </section>

      <section className="admin-enquiries-section">
        <div className="admin-section-heading">
          <h2>Generate Invoice</h2>
        </div>

        <form className="admin-invoice-form" onSubmit={handleGenerateInvoice}>
          <label>Client Name</label>
          <input
            name="clientName"
            type="text"
            placeholder="Enter client name"
            value={invoice.clientName}
            onChange={handleInvoiceChange}
            required
          />

          <label>Phone</label>
          <input
            name="phone"
            type="tel"
            placeholder="Enter phone number"
            value={invoice.phone}
            onChange={handleInvoiceChange}
            required
          />

          <label>Service</label>
          <input
            name="service"
            type="text"
            placeholder="e.g. Corporate Video"
            value={invoice.service}
            onChange={handleInvoiceChange}
            required
          />

          <label>Amount (₹)</label>
          <input
            name="amount"
            type="number"
            min="1"
            placeholder="Enter amount"
            value={invoice.amount}
            onChange={handleInvoiceChange}
            required
          />

          <label>Invoice Date</label>
          <input
            name="invoiceDate"
            type="date"
            value={invoice.invoiceDate}
            onChange={handleInvoiceChange}
            required
          />

          <button className="admin-primary-button" type="submit">
            Generate Invoice
          </button>
        </form>

        {generatedInvoice && (
          <div className="admin-invoice-preview">
            <div className="invoice-top">
              <div className="invoice-logo">QUICKQUT</div>
              <div className="invoice-title">INVOICE</div>
            </div>

            <div className="invoice-meta">
              <p>
                <strong>Invoice No.</strong>
                <span>{generatedInvoice.invoiceNumber}</span>
              </p>
              <p>
                <strong>Invoice Date</strong>
                <span>{generatedInvoice.invoiceDate}</span>
              </p>
            </div>

            <div className="invoice-billto">
              <h4>BILL TO</h4>
              <p>{generatedInvoice.clientName}</p>
              <p>{generatedInvoice.phone}</p>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>{generatedInvoice.service}</td>
                  <td>₹{generatedInvoice.amount}</td>
                </tr>
              </tbody>
            </table>

            <div className="invoice-total">
              <span>Total Amount</span>
              <strong>₹{generatedInvoice.amount}</strong>
            </div>

            <div className="invoice-footer">
              <strong>Thank you for choosing QUICKQUT!</strong>
              <p>Creative Production House</p>
            </div>

            <button
              className="admin-primary-button"
              type="button"
              onClick={() => window.print()}
            >
              Print / Save as PDF
            </button>
          </div>
        )}
      </section>

      <section className="admin-enquiries-section">
        <div className="admin-section-heading">
          <h2>Recent Enquiries</h2>

          <button className="admin-refresh-button" onClick={loadEnquiries}>
            Refresh
          </button>
        </div>

        {error && <p className="admin-error">{error}</p>}

        {enquiries.length === 0 && !error && (
          <div className="admin-empty-state">No enquiries found.</div>
        )}

        <div className="admin-enquiry-list">
          {enquiries.map((item) => (
            <article className="admin-enquiry-card" key={item.id}>
              <div className="admin-card-top">
                <div>
                  <h3>{item.name}</h3>
                  <span className="admin-service-tag">{item.service}</span>
                </div>

                <span className="admin-enquiry-id">#{item.id}</span>
              </div>

              <div className="admin-contact-details">
                <p>
                  <strong>Phone</strong>
                  <span>{item.phone}</span>
                </p>

                <p>
                  <strong>Email</strong>
                  <span>{item.email || "Not provided"}</span>
                </p>
              </div>

              <div className="admin-message">
                <strong>Message</strong>
                <p>{item.message || "Not provided"}</p>
              </div>

              <div className="admin-card-footer">
                Received: {new Date(item.created_at).toLocaleString()}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Admin;