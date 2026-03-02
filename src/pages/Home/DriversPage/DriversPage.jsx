import React from 'react'

import { useState , useEffect } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';

import styles from './DriversPage.module.scss';

import { CgProfile } from "react-icons/cg";
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";



import Navbar from '../../../components/Home/Navbar/Navbar';
import ResponsiveList from '../../../components/Home/ResponsiveList/ResponsiveList';



const DriversPage = () => {

    const [active, setActive] = useState(false);
    const navigate = useNavigate();
    const [drivers , setDrivers] = useState([]);

    const handleAddDriver = () =>{
      navigate('/addDriverPage');
  }

  const handleEditDriver = (id) =>{
    navigate(`/editDriverPage/${id}`);
  }

  const handleDeleteDriver = async (id) =>{

    try{

      const response = await axios.delete(`http://localhost:8080/deleteDriver/${id}`);
      if (response.status == 204){
        alert('Driver deleted successfully');
        setDrivers(prev => prev.filter(driver => driver.id !== id));
        console.log('Driver deleted successfully');
      }
      
    } catch(err){

      alert('Failed to delete driver' , err);
      console.log(err);

    }
   
  }

  useEffect(() => {
    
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

    fetchDrivers();

  }, [])
  
  

  return (
    <div className="page">
        <div className="pageContent">
        {
                    !active ? 
                    <div className={styles.noResp}>
                        <Navbar active={active} setActive={setActive}/>
                        <div className={styles.statistics}>
                            
                            <section className={styles.modulesInfo}>
                                <nav className={styles.info}>
                                  <h2 className={styles.title}>Driver List</h2>
                                  <div className={styles.status}>
                                      <button className={styles.add} onClick={() => handleAddDriver()}>Add Driver</button>
                                      <div className={styles.active}>
                                        <input type='radio'/>
                                        <label>Active</label>
                                      </div>
                                      <div className={styles.inactive}>
                                        <input type='radio'/>
                                        <label>Inactive</label>
                                      </div>

                                  </div>
                                </nav>
                                

                                <table>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Phone Number</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                    {drivers.map((driver) => (
                                        <tr key={driver.id}>
                                            <td>D{driver.id}</td>
                                            <td>{driver.lastName} {driver.firstName} </td>
                                            <td>{driver.phoneNumber}</td>
                                            <td
                                            className={
                                                driver.active
                                                ? styles.available
                                                : styles.repair
                                            }
                                            >
                                            {driver.active ? "Active" : "Inactive"}
                                            </td>
                                            <td>
                                              <div className={styles.actions}>
                                                <CgProfile className={styles.action} onClick={() => handleEditDriver(driver.id)}/>
                                                <FaRegCalendarAlt className={styles.action}/>
                                                <IoMdClose className={styles.action} onClick={() => handleDeleteDriver(driver.id)}/>
                                              </div>
                                            </td>
                                        </tr>
                                    ))}
                                    
                                    
                                </table>
                                
                            </section>

                            <aside className={styles.modules}>
                                <h3 className={styles.title}>Performance Metrics</h3>
                                <div className={styles.item}>
                                  <label className={styles.label}>Trips Completed</label>
                                  <p className={styles.number}>120</p>
                                </div>
                                <div className={styles.item}>
                                  <label className={styles.label}>Drivers Ratings</label>
                                  <p className={styles.number}>4.8/5</p>
                                </div>
                            </aside>
                        </div>
                    </div>

                    : <ResponsiveList active={active} setActive={setActive}/>

                }
        </div>
    </div>
  )
}

export default DriversPage