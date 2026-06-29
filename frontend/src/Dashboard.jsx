import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from './StatCard';

/**
 * Dashboard Component
 * Renders a premium admin dashboard with live system metrics, digital clock,
 * custom sidebar navigation, and session log-out functionalities.
 */
function Dashboard({ userEmail, onLogout }) {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // 1. Live Digital Clock: Updates every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  // Format the date/time string to be elegant
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
  };

  // 2. Handle Logout operation
  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  // Ecommerce data for the dashboard
  const recentOrders = [
    { id: '#ORD-1048', customer: 'Sarah Connor', total: '$150.00', status: 'Completed', date: 'Just now' },
    { id: '#ORD-1047', customer: 'James Smith', total: '$1,200.00', status: 'Pending', date: '5 mins ago' },
    { id: '#ORD-1046', customer: 'Elena Ross', total: '$85.50', status: 'Completed', date: '1 hour ago' },
    { id: '#ORD-1045', customer: 'Marcus Lee', total: '$310.00', status: 'Canceled', date: '2 hours ago' },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', sold: '1,240 units', revenue: '$34,500' },
    { name: 'Smart Watch', sold: '980 units', revenue: '$29,400' },
    { name: 'Running Shoes', sold: '760 units', revenue: '$18,900' },
  ];

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo animated-logo">
            <span className="logo-icon logo-herverse">✦</span>
          </div>
          <h2>HER<span className="text-orange">VERSE</span></h2>
        </div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-item active">
            <span className="nav-icon">📊</span> Overview
          </a>
          <a href="#orders" className="nav-item">
            <span className="nav-icon">📦</span> Orders
          </a>
          <a href="#products" className="nav-item">
            <span className="nav-icon">🛍️</span> Products
          </a>
          <a href="#customers" className="nav-item">
            <span className="nav-icon">👥</span> Customers
          </a>
          <a href="#reports" className="nav-item">
            <span className="nav-icon">💰</span> Reports
          </a>
        </nav>

        {/* User Session profile details */}
        <div className="sidebar-profile">
          <div className="profile-details">
            <div className="profile-avatar">
              {userEmail ? userEmail.substring(0, 2).toUpperCase() : 'AD'}
            </div>
            <div className="profile-info">
              <p className="profile-name">Store Admin</p>
              <p className="profile-email" title={userEmail}>{userEmail || 'admin@gmail.com'}</p>
            </div>
          </div>
          <button onClick={handleLogoutClick} className="btn-logout" aria-label="Sign out">
            <span className="logout-icon">↩</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="dashboard-content">
        {/* Top Header Section */}
        <header className="content-header">
          <div className="header-greeting">
            <h1>Welcome, <span className="text-orange">{userEmail || 'admin@gmail.com'}</span></h1>
            <p>You are signed in as {userEmail || 'admin@gmail.com'}. Here is your ecommerce performance for today.</p>
          </div>

          {/* Live digital time card */}
          <div className="header-time-card">
            <div className="live-pulse"></div>
            <div className="time-info">
              <span className="live-time">{formatTime(currentTime)}</span>
              <span className="live-date">{formatDate(currentTime)}</span>
            </div>
          </div>
        </header>

        {/* 3 Metric Cards Grid */}
        <section className="metrics-grid">
          <StatCard
            title="Total Sales"
            value="$84,320"
            subtitle="↑ 12.4% vs last month"
            icon="💵"
          />

          <StatCard
            title="Orders"
            value="3,891"
            subtitle="↑ 8.1% this week"
            icon="📦"
          />

          <StatCard
            title="Active Customers"
            value="12,482"
            subtitle="↑ 5.6% new signups"
            icon="👥"
          />
        </section>

        <section className="dashboard-section">
          <div className="section-card">
            <div className="section-header">
              <h2>Recent Orders</h2>
              <button className="btn-table-action">View all orders</button>
            </div>

            <div className="table-responsive">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td><span className="txt-bold">{order.id}</span></td>
                      <td>{order.customer}</td>
                      <td>{order.total}</td>
                      <td>
                        <span className={`status-pill pill-${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="txt-muted">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-card">
            <div className="section-header">
              <h2>Top Selling Products</h2>
              <button className="btn-table-action">Manage inventory</button>
            </div>

            <div className="product-list">
              {topProducts.map((product) => (
                <div key={product.name} className="product-item">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.sold}</p>
                  </div>
                  <span className="product-revenue">{product.revenue}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
