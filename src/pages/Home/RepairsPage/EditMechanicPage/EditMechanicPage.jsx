import React from 'react'

import { useState , useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router';

import styles from './EditMechanicPage.module.scss';

const EditMechanicPage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    
    const [specialization, setSpecialization] = useState("");
    const [hireDate, setHireDate] = useState("");
    
    const [editedMechanic, setEditedMechanic] = useState();
  
    const [errors, setErrors] = useState({});

    const handleEditMechanic = async (e) => {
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
    
        const isUnchanged =
            firstName === editedMechanic.firstName &&
            lastName === editedMechanic.lastName &&
            phoneNumber === editedMechanic.phoneNumber &&
            
            specialization === editedMechanic.specialization &&
            hireDate === editedMechanic.hireDate?.split("T")[0] 
    
          if (isUnchanged) {
            alert("No changes detected");
            return;
          }
    
        const mechanic = {
          firstName,
          lastName,
          phoneNumber,
         
          specialization,
          hireDate
        };

        console.log(mechanic);
    
        
    
        try {
          await axios.put(`http://localhost:8080/editMechanic/${id}`, mechanic);
    
          alert("Mechanic edited successfully");
          navigate('/repairs');
          
          
    
        } catch (err) {
          if (err.response && err.response.status === 409) {
            alert(err.response.data.message);
          } else {
            console.error(err);
            alert("Failed to edit mechanic");
          }
        }
      };
    
      useEffect(() => {
       
        const fetchMechanic = async () => {
    
          try{
    
              const response = await axios.get(`http://localhost:8080/getMechanic/${id}`);
              if ( response.status == 200){
                const mechanic = response.data;
    
                setEditedMechanic(mechanic);
        
                // 👇 Populate form fields
                setFirstName(mechanic.firstName || "");
                setLastName(mechanic.lastName || "");
                setPhoneNumber(mechanic.phoneNumber || "");
               
                setSpecialization(mechanic.specialization || "");
                setHireDate(mechanic.hireDate?.split("T")[0] || "");
                
    
                console.log(response.data);
              }
    
          } catch(err){
    
              alert('Failed to fetch mechanic' , err);
              console.log('Failed to fetch mechanic');
    
          }
    
        }
    
        fetchMechanic();
    
      }, [id])
      


  return (
    <div className={styles.page}>
      <div className={styles.pageContent}>
        <h2 className={styles.title}>Edit Mechanic</h2>

        <form className="form" onSubmit={handleEditMechanic}>
          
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
            <label className="label">Employment Date</label>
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
            EDIT 
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditMechanicPage