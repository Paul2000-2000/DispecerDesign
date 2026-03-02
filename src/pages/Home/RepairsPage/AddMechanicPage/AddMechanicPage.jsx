import React from 'react'

import { useState } from 'react';
import axios from 'axios';

import styles from './AddMechanicPage.module.scss';

const AddMechanicPage = () => {


    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [hireDate, setHireDate] = useState("");
  
   
  
    const [errors, setErrors] = useState({});
  
    const handleAddMechanic = async (e) => {
      e.preventDefault();
  
      const newErrors = {};
  
      
      if (!firstName.trim()) newErrors.firstName = "First name is required";
      if (!lastName.trim()) newErrors.lastName = "Last name is required";
      if (!phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";
      if (!specialization.trim()) newErrors.specialization = "Specialization is required";
  
     
      if (!hireDate) {
        newErrors.hireDate = "Hire date is required";
      } else {
        const today = new Date();
        const selectedDate = new Date(hireDate);
        if (selectedDate > today) {
          newErrors.hireDate = "Hire date must be in the past";
        }
      }
  
      setErrors(newErrors);
  
      if (Object.keys(newErrors).length > 0) return;
  
      const mechanic = {
        firstName,
        lastName,
        phoneNumber,
        specialization,
        hireDate,
      };

      console.log(mechanic);
  
      
  
      try {
        const response = await axios.post("http://localhost:8080/addMechanic", mechanic);
  
        if (response.status == 201)
        {
          alert("Mechanic added successfully");
          console.log('Mechanic added successfully');
          setFirstName("");
          setLastName("");
          setPhoneNumber("");
          setSpecialization("");
          setHireDate("");

          setErrors({});
        }
  
        
      } catch (err) {
        if (err.response && err.response.status === 409) {
          alert("Mechanic with this phone number already exists");
        } else {
          console.error(err);
          alert("Failed to add driver");
        }
      }
    };



  return (
    <div className={styles.page}>
      <div className={styles.pageContent}>
        <h2 className={styles.title}>Add Mechanic</h2>

        <form className="form" onSubmit={handleAddMechanic}>
          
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
            <label className="label">Specialization</label>
            <input
              type="text"
              value={specialization}
              className={`inputText ${errors.specialization ? "inputError" : ""}`}
              onChange={(e) => setSpecialization(e.target.value)}
            />
            {errors.specialization && (
              <span className="fieldError">{errors.specialization}</span>
            )}
          </div>

          
          <div className="formGroup">
            <label className="label">Hire Date</label>
            <input
              type="date"
              value={hireDate}
              className={`inputDate ${errors.hireDate ? "inputError" : ""}`}
              onChange={(e) => setHireDate(e.target.value)}
            />
            {errors.hireDate && (
              <span className="fieldError">{errors.hireDate}</span>
            )}
          </div>

          <button type="submit" className="action">
            ADD 
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddMechanicPage