import React, { useState } from 'react';
import './Profile.css';

function Profile() {
  const initialProfile = {
    firstName: 'K.',
    lastName: 'SUMANTH',
    email: 'lucky@email.com',
    phone: '+91 98765 43210',
    city: 'Hyderabad',
  };

  const initialAddresses = [
    {
      id: 1,
      label: 'Home',
      detail: 'Flat 204, Sunrise Apartments, Banjara Hills, Hyderabad - 500034',
    },
    {
      id: 2,
      label: 'Work',
      detail: 'HITEC City, Madhapur, Hyderabad - 500081',
    },
  ];

  const [profile, setProfile] = useState(initialProfile);
  const [profileDraft, setProfileDraft] = useState(initialProfile);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [addresses, setAddresses] = useState(initialAddresses);
  const [addressForm, setAddressForm] = useState({ id: null, label: 'Home', detail: '' });
  const [addressEditing, setAddressEditing] = useState(null);

  const handleProfileEdit = () => {
    setProfileDraft(profile);
    setIsEditingProfile(true);
  };

  const handleProfileSave = () => {
    setProfile(profileDraft);
    setIsEditingProfile(false);
  };

  const handleProfileCancel = () => {
    setProfileDraft(profile);
    setIsEditingProfile(false);
  };

  const handleProfileChange = (field, value) => {
    setProfileDraft(prev => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (field, value) => {
    setAddressForm(prev => ({ ...prev, [field]: value }));
  };

  const openAddAddress = () => {
    setAddressForm({ id: null, label: 'Home', detail: '' });
    setAddressEditing('add');
  };

  const openEditAddress = address => {
    setAddressForm(address);
    setAddressEditing('edit');
  };

  const saveAddress = () => {
    if (!addressForm.detail.trim()) {
      return;
    }

    if (addressEditing === 'edit') {
      setAddresses(prev => prev.map(item => (item.id === addressForm.id ? addressForm : item)));
    } else {
      setAddresses(prev => [...prev, { ...addressForm, id: Date.now() }]);
    }
    setAddressEditing(null);
  };

  const cancelAddress = () => {
    setAddressEditing(null);
  };

  const avatarText = `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`;

  return (
    <div className="profile-page container">
      <h1 className="page-title">My Profile</h1>
      <div className="profile-layout">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar">{avatarText}</div>
          {isEditingProfile ? (
            <div className="profile-form">
              <div className="form-row two-col">
                <label>
                  First Name
                  <input
                    type="text"
                    value={profileDraft.firstName}
                    onChange={e => handleProfileChange('firstName', e.target.value)}
                  />
                </label>
                <label>
                  Last Name
                  <input
                    type="text"
                    value={profileDraft.lastName}
                    onChange={e => handleProfileChange('lastName', e.target.value)}
                  />
                </label>
              </div>
              <label>
                Email
                <input
                  type="email"
                  value={profileDraft.email}
                  onChange={e => handleProfileChange('email', e.target.value)}
                />
              </label>
              <label>
                Phone
                <input
                  type="tel"
                  value={profileDraft.phone}
                  onChange={e => handleProfileChange('phone', e.target.value)}
                />
              </label>
              <label>
                City
                <input
                  type="text"
                  value={profileDraft.city}
                  onChange={e => handleProfileChange('city', e.target.value)}
                />
              </label>
              <div className="form-actions">
                <button className="save-btn" onClick={handleProfileSave}>Save Profile</button>
                <button className="secondary-btn" onClick={handleProfileCancel}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="profile-name">{`${profile.firstName} ${profile.lastName}`}</h2>
              <p className="profile-email">{profile.email}</p>
              <p className="profile-phone">{profile.phone}</p>
              <div className="profile-stats">
                <div className="stat"><span className="stat-num">24</span><span className="stat-label">Orders</span></div>
                <div className="stat"><span className="stat-num">6</span><span className="stat-label">Favourites</span></div>
                <div className="stat"><span className="stat-num">₹4.2k</span><span className="stat-label">Spent</span></div>
              </div>
              <button className="edit-profile-btn" onClick={handleProfileEdit}>Edit Profile</button>
            </>
          )}
        </div>

        {/* Right Side */}
        <div className="profile-right">
          {/* Saved Addresses */}
          <div className="profile-section">
            <h3 className="section-subtitle">📍 Saved Addresses</h3>
            {addressEditing && (
              <div className="address-form">
                <div className="form-row two-col">
                  <label>
                    Label
                    <input
                      type="text"
                      value={addressForm.label}
                      onChange={e => handleAddressChange('label', e.target.value)}
                    />
                  </label>
                </div>
                <label>
                  Address
                  <textarea
                    rows="3"
                    value={addressForm.detail}
                    onChange={e => handleAddressChange('detail', e.target.value)}
                  />
                </label>
                <div className="form-actions">
                  <button className="save-btn" onClick={saveAddress}>Save Address</button>
                  <button className="secondary-btn" onClick={cancelAddress}>Cancel</button>
                </div>
              </div>
            )}
            {addresses.map(address => (
              <div className="address-card" key={address.id}>
                <div className="address-row">
                  <span className={`addr-tag ${address.label.toLowerCase()}`}>{address.label}</span>
                  <button className="edit-address-btn" onClick={() => openEditAddress(address)}>Edit</button>
                </div>
                <p>{address.detail}</p>
              </div>
            ))}
            <button className="add-address-btn" onClick={openAddAddress}>+ Add New Address</button>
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