// import React, { useState } from 'react';
// import API from '../../service/api';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { setAuth } from '../../utils/auth';
// import '../../assets/css/auth.css';
// import { FaArrowLeft } from 'react-icons/fa';

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState(null);
//   const nav = useNavigate();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const from = location.state?.from?.pathname;

//   async function submit(e) {
//     e.preventDefault();
//     setError(null);

//     try {
//       const res = await API.post("/auth/login", { email, password });

//       setAuth(res.data);

//       const role = res.data.user.role;

//       if (from) {
//         navigate(from, { replace: true });
//       } else {
//         if (role === "patient") navigate("/");
//         else if (role === "doctor") navigate("/doctor");
//         else if (role === "admin") navigate("/admin");
//         else navigate("/");
//       }

//     } catch (err) {
//       setError(err.response?.data?.msg || "Login failed");
//     }
//   }
//   // async function submit(e) {
//   //   e.preventDefault();
//   //   try {
//   //     const res = await API.post('/auth/login', { email, password });
//   //     setAuth(res.data);
//   //     const role = res.data.user.role;
//   //     if (role === 'patient') nav('/');
//   //     else if (role === 'doctor') nav('/doctor');
//   //     else nav('/admin');
//   //   } catch (err) { setError(err.response?.data?.msg || 'Login failed'); }
//   // }

//   return (
//     <div className="site-register-main-wrap">
//       <div className="container">
//         <div className="auth-page">
//           <div className="site-register-main-content">
//             <h2>Login</h2>
//             <p>Access your account</p>
//           </div>
//           <form onSubmit={submit} className='site-form'>
//             <div className="site-form-input">
//               <label className='site-label'>Email <span>*</span></label>
//               <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
//             </div>
//             <div className="site-form-input">
//               <label className='site-label'>Password <span>*</span></label>
//               <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
//             </div>
//             <div className="site-form-btn">
//               <button type="submit" className='common-btn'>Login</button>
//             </div>
//             {error && <p className="error">{error}</p>}
//           </form>
//           <div className="site-register-link-login">
//             <p>Don't have an account? <Link to="/register">Register</Link></p>
//             <p className='site-nav-btn'><Link to="/"><FaArrowLeft className='site-form-icon' /> Back to home</Link></p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import API from '../../service/api';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { setAuth } from '../../utils/auth';
// import '../../assets/css/auth.css';
// import { FaArrowLeft } from 'react-icons/fa';

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const redirectTo = location.state?.redirectTo;
//   const doctor = location.state?.doctor;

//   async function submit(e) {
//     e.preventDefault();
//     setError(null);

//     try {
//       const res = await API.post("/auth/login", { email, password });
//       setAuth(res.data);

//       const role = res.data.user.role;

//       if (redirectTo) {
//         navigate(redirectTo, { 
//           state: doctor ? { ...doctor } : null,
//           replace: true 
//         });
//       } else {
//         if (role === "patient") navigate("/");
//         else if (role === "doctor") navigate("/doctor");
//         else if (role === "admin") navigate("/admin");
//         else navigate("/");
//       }

//     } catch (err) {
//       setError(err.response?.data?.msg || "Login failed");
//     }
//   }

//   return (
//     <div className="site-register-main-wrap">
//       <div className="container">
//         <div className="auth-page">
//           <div className="site-register-main-content">
//             <h2>Login</h2>
//             <p>Access your account</p>
//           </div>
//           <form onSubmit={submit} className='site-form'>
//             <div className="site-form-input">
//               <label className='site-label'>Email <span>*</span></label>
//               <input 
//                 value={email} 
//                 onChange={e => setEmail(e.target.value)} 
//                 placeholder="Email" 
//                 required 
//               />
//             </div>
//             <div className="site-form-input">
//               <label className='site-label'>Password <span>*</span></label>
//               <input 
//                 value={password} 
//                 onChange={e => setPassword(e.target.value)} 
//                 placeholder="Password" 
//                 type="password" 
//                 required 
//               />
//             </div>
//             <div className="site-form-btn">
//               <button type="submit" className='common-btn'>Login</button>
//             </div>
//             {error && <p className="error">{error}</p>}
//           </form>
//           <div className="site-register-link-login">
//             <p>Don't have an account? <Link to="/register">Register</Link></p>
//             <p className='site-nav-btn'>
//               <Link to="/">
//                 <FaArrowLeft className='site-form-icon' /> Back to home
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import API from '../../service/api';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { setAuth } from '../../utils/auth';
import '../../assets/css/auth.css';
import { FaArrowLeft } from 'react-icons/fa';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.redirectTo;
  const doctor = location.state?.doctor;

  async function submit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await API.post("/auth/login", { email, password });

      // Save auth data
      setAuth(res.data);

      // Save patient details
      if (res.data.patient) {
        localStorage.setItem("patientData", JSON.stringify(res.data.patient));
      }

      // Save doctor details
      if (res.data.doctor) {
        localStorage.setItem("doctorData", JSON.stringify(res.data.doctor));
      }


      const role = res.data.user.role;

      if (redirectTo) {
        navigate(redirectTo, {
          state: doctor ? { ...doctor } : null,
          replace: true
        });
      } else {
        if (role === "patient") navigate("/");
        else if (role === "doctor") navigate("/doctor-dashboard");
        else if (role === "admin") navigate("/admin");
        else navigate("/");
      }

    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  }

  return (
    <div className="site-register-main-wrap">
      <div className="container">
        <div className="auth-page">
          <div className="site-register-main-content">
            <h2>Login</h2>
            <p>Access your account</p>
          </div>
          <form onSubmit={submit} className='site-form'>
            <div className="site-form-input">
              <label className='site-label'>Email <span>*</span></label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                required
              />
            </div>
            <div className="site-form-input">
              <label className='site-label'>Password <span>*</span></label>
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
                type="password"
                required
              />
            </div>
            <div className="site-form-btn">
              <button type="submit" className='common-btn'>Login</button>
            </div>
            {error && <p className="error">{error}</p>}
          </form>
          <div className="site-register-link-login">
            <p>Don't have an account? <Link to="/register">Register</Link></p>
            <p className='site-nav-btn'>
              <Link to="/">
                <FaArrowLeft className='site-form-icon' /> Back to home
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}