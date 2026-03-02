import React from 'react'
import axios from 'axios';
import { useState , useEffect } from 'react';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router';

import styles from './EditDriverPage.module.scss';

const EditDriverPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [employmentDate, setEmploymentDate] = useState("");
  const [licenseExpiryDate, setLicenseExpiryDate] = useState("");
  const [editedDriver, setEditedDriver] = useState();

  const [errors, setErrors] = useState({});

  const handleEditDriver = async (e) => {
    e.preventDefault();

    const newErrors = {};
    
    
    
    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";
    if (!email.trim()) newErrors.email = "Email is required";
          const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/;
          if (!emailRegex.test(email)) {
            newErrors.email = "Email must end with @gmail.com or @yahoo.com"
          }
    if (!licenseNumber.trim()) newErrors.licenseNumber = "License number is required";

   
    if (!employmentDate) {
      newErrors.employmentDate = "Employment date is required";
    } else {
      const today = new Date();
      const selectedDate = new Date(employmentDate);
      if (selectedDate > today) {
        newErrors.employmentDate = "Employment date must be in the past";
      }
    }

   
    if (!licenseExpiryDate) {
      newErrors.licenseExpiryDate = "License expiry date is required";
    } else {
      const today = new Date();
      const selectedDate = new Date(licenseExpiryDate);
      if (selectedDate < today) {
        newErrors.licenseExpiryDate = "License expiry date must be in the future";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const isUnchanged =
        firstName === editedDriver.firstName &&
        lastName === editedDriver.lastName &&
        phoneNumber === editedDriver.phoneNumber &&
        email === editedDriver.email &&
        licenseNumber === editedDriver.licenseNumber &&
        employmentDate === editedDriver.employmentDate?.split("T")[0] &&
        licenseExpiryDate === editedDriver.licenseExpiryDate?.split("T")[0];

      if (isUnchanged) {
        alert("No changes detected");
        return;
      }

    const driver = {
      firstName,
      lastName,
      phoneNumber,
      email,
      licenseNumber,
      employmentDate,
      licenseExpiryDate,
    };

    

    try {
      await axios.put(`http://localhost:8080/editDriver/${id}`, driver);

      alert("Driver edited successfully");
      navigate('/drivers');
      
      

    } catch (err) {
      if (err.response && err.response.status === 409) {
        alert(err.response.data.message);
      } else {
        console.error(err);
        alert("Failed to edit driver");
      }
    }
  };

  useEffect(() => {
   
    const fetchDriver = async () => {

      try{

          const response = await axios.get(`http://localhost:8080/getDriver/${id}`);
          if ( response.status == 200){
            const driver = response.data;

            setEditedDriver(driver);
    
            // 👇 Populate form fields
            setFirstName(driver.firstName || "");
            setLastName(driver.lastName || "");
            setPhoneNumber(driver.phoneNumber || "");
            setEmail(driver.email || "");
            setLicenseNumber(driver.licenseNumber || "");
            setEmploymentDate(driver.employmentDate?.split("T")[0] || "");
            setLicenseExpiryDate(driver.licenseExpiryDate?.split("T")[0] || "");

            console.log(response.data);
          }

      } catch(err){

          alert('Failed to fetch driver' , err);
          console.log('Failed to fetch driver');

      }

    }

    fetchDriver();

  }, [id])
  



  return (
    <div className={styles.page}>
      <div className={styles.pageContent}>
        <h2 className={styles.title}>Edit Driver</h2>

        <form className="form" onSubmit={handleEditDriver}>
          
          <div className="formGroup">
            <label className="label">First Name</label>
            <input
              type="text"
              value={firstName}
              className={`inputText ${errors.firstName ? "inputError" : ""}`}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errors.firstName && (
              <span className="fieldError">{errors.firstName}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">Last Name</label>
            <input
              type="text"
              value={lastName}
              className={`inputText ${errors.lastName ? "inputError" : ""}`}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errors.lastName && (
              <span className="fieldError">{errors.lastName}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">Phone Number</label>
            <input
              type="text"
              value={phoneNumber}
              maxLength={10}
              minLength={10}
              className={`inputText ${errors.phoneNumber ? "inputError" : ""}`}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); 
                setPhoneNumber(value);
              }}
            />
            {errors.phoneNumber && (
              <span className="fieldError">{errors.phoneNumber}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">Email</label>
            <input
              type="email"
              value={email}
              className={`inputText ${errors.email ? "inputError" : ""}`}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <span className="fieldError">{errors.email}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">License Number</label>
            <input
              type="text"
              value={licenseNumber}
              className={`inputText ${errors.licenseNumber ? "inputError" : ""}`}
              onChange={(e) => setLicenseNumber(e.target.value)}
            />
            {errors.licenseNumber && (
              <span className="fieldError">{errors.licenseNumber}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">Employment Date</label>
            <input
              type="date"
              value={employmentDate}
              className={`inputDate ${errors.employmentDate ? "inputError" : ""}`}
              onChange={(e) => setEmploymentDate(e.target.value)}
            />
            {errors.employmentDate && (
              <span className="fieldError">{errors.employmentDate}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">License Expiry Date</label>
            <input
              type="date"
              value={licenseExpiryDate}
              className={`inputDate ${
                errors.licenseExpiryDate ? "inputError" : ""
              }`}
              onChange={(e) => setLicenseExpiryDate(e.target.value)}
            />
            {errors.licenseExpiryDate && (
              <span className="fieldError">{errors.licenseExpiryDate}</span>
            )}
          </div>

          <button type="submit" className="action">
            EDIT 
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditDriverPage