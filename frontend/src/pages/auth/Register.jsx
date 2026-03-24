import React, { useState } from 'react';
import API from '../../service/api';
import { Link, useNavigate } from 'react-router-dom';
import { setAuth } from '../../utils/auth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [phone, setPhone] = useState('');
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      // const res = await API.post('/auth/register', { name, email, password, role, phone });
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
        phone
      });

      setAuth(res.data);
      if (role === 'patient') nav('/');
      else if (role === 'doctor') nav('/doctor');
      else nav('/admin');
    } catch (err) { console.error(err); alert(err.response?.data?.msg || 'Register failed'); }
  }

  return (
    <div className="site-register-main-wrap">
      <div className="container">
        <div className="auth-page">
          <div className="site-register-main-content">
            <h2>Register</h2>
            <p>Create your account</p>
          </div>
          <form onSubmit={submit} className='site-form'>
            <div className="site-form-input">
              <label className='site-label'>Full Name <span>*</span></label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required />
            </div>
            <div className="site-form-input">
              <label className='site-label'>Email <span>*</span></label>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" required />
            </div>
            <div className="site-form-input">
              <label className='site-label'>Phone <span>*</span></label>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone (for reminders)" />
            </div>
            <div className="site-form-input">
              <label className='site-label'>Password <span>*</span></label>
              <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
            </div>
            {/* <div className="site-form-input">
              <label className='site-label'>Role</label>
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div> */}
            <div className="site-form-btn">
              <button type="submit" className="common-btn">Register</button>
            </div>
          </form>
          <div className="site-register-link-login">
            <p>Already have an account? <Link to="/login">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}