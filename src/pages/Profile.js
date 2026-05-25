import React from 'react';
import './Profile.css';

function Profile() {
  return (
    <div className="profile-page container">
      <h1 className="page-title">My Profile</h1>
      <div className="profile-layout">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar">KS</div>
          <h2 className="profile-name">K.SUMANTH</h2>
          <p className="profile-email">lucky@email.com</p>
          <p className="profile-phone">+91 98765 43210</p>
          <div className="profile-stats">
            <div className="stat"><span className="stat-num">24</span><span className="stat-label">Orders</span></div>
            <div className="stat"><span className="stat-num">6</span><span className="stat-label">Favourites</span></div>
            <div className="stat"><span className="stat-num">₹4.2k</span><span className="stat-label">Spent</span></div>
          </div>
          <button className="edit-profile-btn">Edit Profile</button>
        </div>

        {/* Right Side */}
        <div className="profile-right">
          {/* Saved Addresses */}
          <div className="profile-section">
            <h3 className="section-subtitle">📍 Saved Addresses</h3>
            <div className="address-card">
              <span className="addr-tag home">Home</span>
              <p>Flat 204, Sunrise Apartments, Banjara Hills, Hyderabad - 500034</p>
            </div>
            <div className="address-card">
              <span className="addr-tag work">Work</span>
              <p>HITEC City, Madhapur, Hyderabad - 500081</p>
            </div>
            <button className="add-address-btn">+ Add New Address</button>
          </div>

          {/* Payment Methods */}
          <div className="profile-section">
            <h3 className="section-subtitle">💳 Payment Methods</h3>
            <div className="payment-row">
              <span>🏦</span>
              <span>UPI - lucky@upi</span>
              <span className="default-tag">Default</span>
            </div>
            <div className="payment-row">
              <span>💳</span>
              <span>**** **** **** 4231</span>
            </div>
          </div>

          {/* App Info */}
          <div className="profile-section">
            <h3 className="section-subtitle">📱 About Khana</h3>
            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-icon">🍛</span>
                <div>
                  <strong>Khana</strong>
                  <p>Fast food delivery for India</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Support</strong>
                  <p>+91 99999 88888</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <p>hello@khana.app</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>HITEC City, Hyderabad</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🌐</span>
                <div>
                  <strong>Website</strong>
                  <p>www.khana.app</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📦</span>
                <div>
                  <strong>Version</strong>
                  <p>v1.0.0</p>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-actions">
            <button className="action-btn">🔔 Notification Settings</button>
            <button className="action-btn">🔒 Privacy Policy</button>
            <button className="action-btn">📄 Terms of Service</button>
            <button className="action-btn logout">🚪 Log Out</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;