import React, { useState } from 'react'
import { useEffect } from 'react';

import { useNavigate } from 'react-router';

import styles from './HomePage.module.scss';

import { FaTruck } from "react-icons/fa6";
import axios from 'axios';

const DashboardPage = () => {

    const navigate = useNavigate();
    const [trucks, setTrucks] = useState([]);
    const [drivers, setDrivers] = useState([]);

    const handleNavigateDashboard = () =>{
        navigate('/dashboard');
    }

    const handleRepairPage = () =>{
        navigate('/repairs');
    }

    const handleTrucksPage = () =>{
        navigate('/trucks'); 
    }

    const handleDriversPage = () =>{
        navigate('/drivers');
    }

    const handleInventoryPage = () =>{
        navigate('/inventory');
    }

    useEffect(() => {

        const fetchTrucks = async () =>{
            try{
                const response =await axios.get("http://localhost:8080/getTrucks");
                if (response.status == 200)
                {
                    setTrucks(response.data);
                    console.log("Trucks are: ",response.data);
                }
            }catch(err){
                alert('Failed to fetch trucks' , err);
                console.log(err);
            }
        }

        const fetchDrivers = async () =>{
            try{
              const response = await axios.get("http://localhost:8080/getDrivers");
              if (response.status == 200)
                  {
                      setDrivers(response.data);
                      console.log("Drivers are: " , response.data);
                  } 
          } catch(err){
      
              alert('Failed to fetch Drivers' , err);
              console.log(err);
          }
        }

        fetchTrucks();
        fetchDrivers();
    
    }, [])
    


  return (
    <div className="page">
        <div className="pageContent">
            <nav className={styles.navbar}>
                    <div className={styles.title}>
                        <FaTruck className={styles.icon}/>
                        <h2 className={styles.name}>
                            FleetMaster Pro
                        </h2>
                    </div>
                    <div className={styles.dashboard} onClick={() => handleNavigateDashboard()}>
                        Dashboard
                    </div>
            </nav>
            <div className={styles.statistics}>
                <aside className={styles.modules}>
                    <p className={styles.item}>Home</p>
                    <p className={styles.item} onClick={() => handleTrucksPage()}>Trucks Management</p>
                    <p className={styles.item} onClick={() => handleDriversPage()}>Drivers Management</p>
                    <p className={styles.item} onClick={() => handleRepairPage()}>Repairs Status</p>
                    <p className={styles.item} onClick={() => handleInventoryPage()}>Inventory Parts</p>
                </aside>
                <section className={styles.modulesInfo}>
                   <div className={styles.module}>
                        <label className={styles.info}>Total Trucks</label>
                        <p className={styles.number}>{trucks.length}</p>
                   </div>
                   <div className={styles.module}>
                        <label className={styles.info}>Total Drivers</label>
                        <p className={styles.number}>{drivers.length}</p>
                   </div>
                   <div className={styles.module}>
                        <label className={styles.info}>Total Repairs</label>
                        <p className={styles.number}>115</p>
                   </div>
                   <div className={styles.module}>
                        <label className={styles.info}>Total Trips</label>
                        <p className={styles.number}>230</p>
                   </div>
                </section>
            </div>
        </div>
    </div>
  )
}

export default DashboardPage