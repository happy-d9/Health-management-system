import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Heart, Shield, Edit2, Save, X, LucideDroplet } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { IoCameraOutline } from "react-icons/io5";
import { PiWarningCircleBold } from "react-icons/pi";
import { LuDroplet } from "react-icons/lu";
import { LuRuler } from "react-icons/lu";
import { LuWeight } from "react-icons/lu";
import API from "../../service/api";
import { useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

const PatientProfile = () => {
  const navigate = useNavigate();
  const [isEditMode, setIsEditMode] = useState(false);
  const emptyProfile = {
    fullName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    phoneNumber: "",
    address: "",
    bloodGroup: "",
    height: "",
    weight: "",
    allergies: "",
    medicalConditions: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
  };
  const [profileData, setProfileData] = useState(emptyProfile);
  const [tempData, setTempData] = useState(emptyProfile);

  const [profileImage, setProfileImage] = useState(null);
  const [tempImage, setTempImage] = useState(null);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/patients/profile");
      setProfileData(res.data);
      setTempData(res.data);
      setProfileImage(res.data.profileImage || null);
    } catch (err) {
      console.error("Profile fetch error", err);
      setProfileData(null);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);


  const handleEdit = () => {
    setTempData({ ...profileData });
    setTempImage(null);
    setIsEditMode(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTempImage(file);
    }
  };
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.entries(tempData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (tempImage instanceof File) {
        formData.append("profileImage", tempImage);
      }

      const res = await API.post("/patients/addUpdateprofile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProfileData(res.data.data);
      setTempData(res.data.data);
      setProfileImage(res.data.data.profileImage || null);
      setIsEditMode(false);
      alert("Profile saved successfully!");
    } catch (err) {
      console.error("Save error", err);
      alert("Failed to save profile");
    }
  };

  const handleCancel = () => {
    setTempData({ ...profileData });
    setTempImage(profileImage);
    setIsEditMode(false);
  };

  const handleChange = (field, value) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <>
      <Header />
      <section className="site-user-profile-app">
        <div className="container">
          <div className="site-user-profile-main">
            <div className="site-patient-main-btn">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="common-btn"
              >
                <FaArrowLeft className="site-arrow-icon" /> Back
              </button>
            </div>
            <form onSubmit={handleSave} encType="multipart/form-data">
              <div className="site-user-profile-app-top-main">
                <div className="site-user-profile-main-header">
                  <div className="site-user-profile-left-content">
                    <div className="site-user-profile-main-img">
                      <div className="site-user-profile-img">
                        {(profileImage || tempImage) ? (
                          <img
                            src={
                              tempImage instanceof File
                                ? URL.createObjectURL(tempImage)
                                : profileImage
                                  ? `http://localhost:5000/uploads/patients/${profileImage}`
                                  : ""
                            }
                            alt="Profile"
                            className="site-user-profile"
                          />
                        ) : (
                          <User className="site-user-profile" />
                        )}
                      </div>

                      {isEditMode && (
                        <>
                          <input
                            type="file"
                            id="profileImageInput"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                          />
                          <label
                            htmlFor="profileImageInput"
                            className="site-user-profile-view-img"
                          >
                            <IoCameraOutline className="site-edit-icon" />
                          </label>
                        </>
                      )}
                    </div>

                    <div className="site-user-profile-content">
                      <h1>
                        {profileData?.fullName}
                      </h1>
                      <p className="site-user-content-detail">{profileData?.email}</p>
                      <div className="site-user-content-details-list">
                        <div className="site-user-content-info">
                          <div className="site-user-content-info-img">
                            <LucideDroplet className='site-icon' />
                          </div>
                          <div className="site-user-content-info-detail">
                            {profileData?.bloodGroup}
                          </div>
                        </div>
                        <div className="site-user-content-info">
                          <div className="site-user-content-info-detail">
                            <span> Age: </span>{calculateAge(profileData?.dateOfBirth)}
                          </div>
                        </div>
                        <div className="site-user-content-info">
                          <div className="site-user-content-info-detail">
                            {profileData?.gender}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="site-user-profile-right-content">
                    {!isEditMode ? (
                      <button
                        onClick={handleEdit}
                        className="common-btn"
                      >
                        <Edit2 className="site-icon" />
                        Edit Profile
                      </button>
                    ) : (
                      <div className="site-btns">
                        <button
                          type='submit'
                          onClick={handleSave}
                          className="common-btn"
                        >
                          <Save className="site-icon" />
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="common-btn common-border-btn"
                        >
                          <X className="site-icon" />
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="site-user-profile-app-bottom-main">
                <div className="row">
                  {/* Personal Information */}
                  <div className="col-lg-6 col-md-6 col-sm-12">
                    <div className="site-user-profile-col-inner">
                      <div className="site-user-profile-col-heading">
                        <User className="site-icon" />
                        <h2>Personal Information</h2>
                      </div>
                      <div className="site-user-profile-box">
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Full Name</label>
                          {!isEditMode ? (
                            <p className="site-user-profile-content">{profileData?.fullName}</p>
                          ) : (
                            <input
                              type="text"
                              value={tempData.fullName}
                              onChange={(e) => handleChange('fullName', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Date of Birth</label>
                          {!isEditMode ? (
                            <p className="site-user-profile-content">
                              {new Date(profileData?.dateOfBirth).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          ) : (
                            <input
                              type="date"
                              value={tempData.dateOfBirth}
                              onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Gender</label>
                          {!isEditMode ? (
                            <p className="site-user-profile-content">{profileData?.gender}</p>
                          ) : (
                            <select
                              value={tempData.gender}
                              onChange={(e) => handleChange('gender', e.target.value)}
                              className='site-form-input'
                            >
                              <option value="select Gender" disabled selected>Select Gender</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Other">Other</option>
                            </select>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-6 col-sm-12">
                    <div className="site-user-profile-col-inner">
                      <div className="site-user-profile-col-heading">
                        <Mail className="site-icon" />
                        <h2>Contact Information</h2>
                      </div>
                      <div className="site-user-profile-box">
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Email Address</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <Mail className="site-icon" />
                              <p className="site-user-profile-content">{profileData?.email}</p>
                            </div>
                          ) : (
                            <input
                              type="email"
                              value={tempData.email}
                              onChange={(e) => handleChange('email', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>

                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Phone Number</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <Phone className="site-icon" />
                              <p className="site-user-profile-content">{profileData?.phoneNumber}</p>
                            </div>
                          ) : (
                            <input
                              type="tel"
                              value={tempData.phoneNumber}
                              onChange={(e) => handleChange('phoneNumber', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>

                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Address</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <MapPin className="site-icon" />
                              <p className="site-user-profile-content">{profileData?.address}</p>
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={tempData.address}
                              onChange={(e) => handleChange('address', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-12">
                    <div className="site-user-profile-col-inner">
                      <div className="site-user-profile-col-heading">
                        <Heart className="site-icon" />
                        <h2>Medical Information</h2>
                      </div>
                      <div className="site-user-profile-box">
                        <div className='site-user-profile-box-inner site-user-box-profile-content'>
                          <div className='site-user-box-content'>
                            <label className="site-user-profile-heading">Blood Group</label>
                            {!isEditMode ? (
                              <div className="site-user-content-detail">
                                <LuDroplet className="site-icon site-blood-icon" />
                                <p className="site-user-profile-content"> {profileData?.bloodGroup}</p>
                              </div>
                            ) : (
                              <select
                                value={tempData.bloodGroup || ""}
                                onChange={(e) => handleChange("bloodGroup", e.target.value)}
                                className="site-form-input"
                              >
                                <option value="">Select Blood Group</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                              </select>
                              // <select
                              //   value={tempData.bloodGroup}
                              //   className='site-form-input'
                              //   onChange={(e) => handleChange('bloodGroup', e.target.value)}>
                              //   <option value="A+">A+</option>
                              //   <option value="A-">A-</option>
                              //   <option value="B+">B+</option>
                              //   <option value="B-">B-</option>
                              //   <option value="AB+">AB+</option>
                              //   <option value="AB-">AB-</option>
                              //   <option value="O+">O+</option>
                              //   <option value="O-">O-</option>
                              // </select>
                            )}
                          </div>

                          <div className='site-user-box-content'>
                            <label className="site-user-profile-heading">Height (cm)</label>
                            {!isEditMode ? (
                              <div className="site-user-content-detail">
                                <LuRuler className="site-icon" />
                                <p className="site-user-profile-content">{profileData?.height} cm</p>
                              </div>
                            ) : (
                              <input
                                type="number"
                                value={tempData.height}
                                onChange={(e) => handleChange('height', e.target.value)}
                                className='site-form-input'
                              />
                            )}
                          </div>

                          <div className='site-user-box-content'>
                            <label className="site-user-profile-heading">Weight (kg)</label>
                            {!isEditMode ? (
                              <div className="site-user-content-detail">
                                <LuWeight className="site-icon" />
                                <p className="site-user-profile-content"> {profileData?.weight} kg</p>
                              </div>
                            ) : (
                              <input
                                type="number"
                                value={tempData.weight}
                                onChange={(e) => handleChange('weight', e.target.value)}
                                className='site-form-input'
                              />
                            )}
                          </div>
                        </div>
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Allergies</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <PiWarningCircleBold className="site-icon site-warning-icon" />
                              <p className="site-user-profile-content"> {profileData?.allergies}</p>
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={tempData.allergies}
                              onChange={(e) => handleChange('allergies', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Medical Conditions</label>
                          {!isEditMode ? (
                            <p className="site-user-profile-content">{profileData?.medicalConditions}</p>
                          ) : (
                            <input
                              type="text"
                              value={tempData.medicalConditions}
                              onChange={(e) => handleChange('medicalConditions', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-6 col-sm-12">
                    <div className="site-user-profile-col-inner">
                      <div className="site-user-profile-col-heading">
                        <Shield className="site-icon" />
                        <h2>Emergency Contact</h2>
                      </div>
                      <div className="site-user-profile-box">
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Contact Name</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <User className="site-icon" />
                              <p className="site-user-profile-content">{profileData?.emergencyContactName}</p>
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={tempData.emergencyContactName}
                              onChange={(e) => handleChange('emergencyContactName', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                        <div className='site-user-profile-box-inner'>
                          <label className="site-user-profile-heading">Contact Phone</label>
                          {!isEditMode ? (
                            <div className="site-user-content-detail">
                              <Phone className="site-icon" />
                              <p className="site-user-profile-content">{profileData?.emergencyContactPhone}</p>
                            </div>
                          ) : (
                            <input
                              type="tel"
                              value={tempData.emergencyContactPhone}
                              onChange={(e) => handleChange('emergencyContactPhone', e.target.value)}
                              className='site-form-input'
                            />
                          )}
                        </div>
                        <div className="site-user-profile-notice">
                          <p className="site-user-profile-content">
                            This contact will be notified in case of emergency during your visit.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default PatientProfile;