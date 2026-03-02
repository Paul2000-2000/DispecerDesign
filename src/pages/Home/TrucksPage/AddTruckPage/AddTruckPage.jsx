import React, { useState } from "react";
import axios from "axios";
import styles from "./AddTruckPage.module.scss";

const AddTruckPage = () => {
  const [plateNumber, setPlateNumber] = useState("");
  const [model, setModel] = useState("");
  const [brand, setBrand] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState("");
  const [lastItp, setLastItp] = useState("");
  const [itp, setItp] = useState("");

  const [errors, setErrors] = useState({});

  const handleAddTruck = async (e) => {
    e.preventDefault();

    const newErrors = {};

   
    if (!plateNumber.trim()) newErrors.plateNumber = "Plate number is required";
    if (!model.trim()) newErrors.model = "Model is required";
    if (!brand.trim()) newErrors.brand = "Brand is required";
    if (!year) newErrors.year = "Year is required";
    else if (year < 1900 || year > new Date().getFullYear())
      newErrors.year = "Year is invalid";
    if (!mileage) newErrors.mileage = "Mileage is required";
    else if (mileage < 0) newErrors.mileage = "Mileage cannot be negative";

    if (!lastItp) {
      newErrors.lastItp = "Last ITP date is required";
    } else {
      const today = new Date();
      const selectedDate = new Date(lastItp);

      if (selectedDate > today) {
        newErrors.lastItp = "Last ITP date must be in the past";
      }
    }

    if (!itp) {
      newErrors.itp = "Next ITP date is required";
    } else {
      const today = new Date();
      const selectedDate = new Date(itp);

      if (selectedDate < today) {
        newErrors.itp = "Next ITP date must be in the future";
      }
    }

    setErrors(newErrors);

   
    if (Object.keys(newErrors).length > 0) return;

    const truck={

        plateNumber,
        model,
        brand,
        year,
        mileage,
        lastServiceDate:lastItp,
        nextServiceDate:itp

    }

    try{

      const response = await axios.post("http://localhost:8080/addTruck" , truck)
      if (response.status == 201)
      {
        alert('Truck added succesfully');
        console.log('Truck added succesfully');
        setPlateNumber("");
        setBrand("");
        setModel("");
        setYear("");
        setMileage("");
        setLastItp("");
        setItp("");
      }

    }catch(err)
    {
      if (err.response && err.response.status === 409) 
      {
        alert('Truck with this licensePlate already exists');
        console.log('Truck with this licensePlate already exists');

      }
      else{
        console.log('Can not add truck' , err);
        alert('Failed to add truck');
      }
  
    }

  
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageContent}>
        <h2 className={styles.title}>Add Truck</h2>

        <form className="form" onSubmit={handleAddTruck}>
          <div className="formGroup">
            <label className="label">Plate Number</label>
            <input
              type="text"
              value={plateNumber}
              className={`inputText ${errors.plateNumber ? "inputError" : ""}`}
              onChange={(e) => setPlateNumber(e.target.value)}
            />
            {errors.plateNumber && <span className="fieldError">{errors.plateNumber}</span>}
          </div>

          <div className="formGroup">
            <label className="label">Brand</label>
            <input
              type="text"
              value={brand}
              className={`inputText ${errors.brand ? "inputError" : ""}`}
              onChange={(e) => setBrand(e.target.value)}
            />
            {errors.brand && <span className="fieldError">{errors.brand}</span>}
          </div>

          <div className="formGroup">
            <label className="label">Model</label>
            <input
              type="text"
              value={model}
              className={`inputText ${errors.model ? "inputError" : ""}`}
              onChange={(e) => setModel(e.target.value)}
            />
            {errors.model && <span className="fieldError">{errors.model}</span>}
          </div>

         

          <div className="formGroup">
            <label className="label">Year</label>
            <input
              type="number"
              value={year}
              className={`inputNumber ${errors.year ? "inputError" : ""}`}
              onChange={(e) => setYear(Number(e.target.value))}
            />
            {errors.year && <span className="fieldError">{errors.year}</span>}
          </div>

          <div className="formGroup">
            <label className="label">Mileage</label>
            <input
              type="number"
              value={mileage}
              className={`inputNumber ${errors.mileage ? "inputError" : ""}`}
              onChange={(e) => setMileage(Number(e.target.value))}
            />
            {errors.mileage && <span className="fieldError">{errors.mileage}</span>}
          </div>

          <div className="formGroup">
            <label className="label">Last ITP</label>
            <input
              type="date"
              value={lastItp}
              className={`inputDate ${errors.lastItp ? "inputError" : ""}`}
              onChange={(e) => setLastItp(e.target.value)}
            />
            {errors.lastItp && <span className="fieldError">{errors.lastItp}</span>}
          </div>

          <div className="formGroup">
            <label className="label">Next ITP</label>
            <input
              type="date"
              value={itp}
              className={`inputDate ${errors.itp ? "inputError" : ""}`}
              onChange={(e) => setItp(e.target.value)}
            />
            {errors.itp && <span className="fieldError">{errors.itp}</span>}
          </div>

          <button type="submit" className="action">
            ADD
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTruckPage;