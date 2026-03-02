import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';

import { useNavigate } from 'react-router';

import styles from './TrucksPage.module.scss';

import { FaTruck } from "react-icons/fa6";


const TrucksPage = () => {

  const [trucks, setTrucks] = useState([]);
  const navigate = useNavigate();

  const handleRepairPage = () =>{
    navigate('/repairs')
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

const handleNavigateHome = () =>
  {
      navigate('/');
  }

const handleAddTruckPage = () =>{
    navigate('/addTruckPage');
}

useEffect(() => {

    const fetchTrucks = async () =>{

        try{

            const response = await axios.get("http://localhost:8080/getTrucks");
            if (response.status == 200)
                {
                    setTrucks(response.data);
                    console.log("Trucks are: " , response.data);
                } 
 
        } catch(err){

            alert('Failed to fetch Trucks' , err);
            console.log(err);

        }

    }

    fetchTrucks();
  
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
                            <ul className={styles.list}>
                                <button className={styles.add} onClick={() => handleAddTruckPage()}>Add Truck</button>
                                <button className={styles.view}>View Reports</button>
                            </ul>
                            
                        </nav>
                        <div className={styles.statistics}>
                            <aside className={styles.modules}>
                                <p className={styles.item} onClick={() => handleNavigateHome()}>Home</p>
                                <p className={styles.itemActive} onClick={() => handleTrucksPage()}>Trucks Management</p>
                                <p className={styles.item} onClick={() => handleDriversPage()}>Drivers Management</p>
                                <p className={styles.item} onClick={() => handleRepairPage()}>Repairs Status</p>
                                <p className={styles.item} onClick={() => handleInventoryPage()}>Inventory Parts</p>
                            </aside>
                            <section className={styles.modulesInfo}>
                                <nav className={styles.info}>
                                  <h2 className={styles.title}>Status Filter</h2>
                                  <div className={styles.status}>
                                      <div className={styles.active}>
                                        <input type='radio'/>
                                        <label>Available</label>
                                      </div>
                                      <div className={styles.inactive}>
                                        <input type='radio'/>
                                        <label>In use</label>
                                      </div>
                                      <div className={styles.inactive}>
                                        <input type='radio'/>
                                        <label>Undergoing Repairs</label>
                                      </div>

                                  </div>
                                </nav>
                                <table>
                                    <tr>
                                        <th>Plate Number</th>
                                        <th>Model</th>
                                        <th>Status</th>
                                        <th>Next ITP</th>
                                    </tr>
                                    {trucks.map((truck) => (
                                        <tr key={truck.id}>
                                            <td>{truck.plateNumber}</td>
                                            <td>{truck.model} {truck.brand}</td>
                                            <td
                                            className={
                                                truck.status === "AVAILABLE"
                                                ? styles.available
                                                : truck.status === "ION_ROUTE"
                                                ? styles.use
                                                : styles.repair
                                            }
                                            >
                                            {truck.status}
                                            </td>
                                            <td>{truck.nextServiceDate}</td>
                                        </tr>
                                    ))}
                                    
                                </table>
                                
                            </section>
                        </div>
        </div>
    </div>
  )
}

export default TrucksPage