import React from 'react'

import axios from 'axios';
import { useState , useEffect } from 'react';

import NavbarLeft from '../../../views/Dashboard/NavbarLeft/NavbarLeft'
import Driver from '../../../components/Dashboard/TeamPage/Driver';
import Mechanic from '../../../components/Dashboard/TeamPage/Mechanic';
import Truck from '../../../components/Dashboard/TeamPage/Truck';

import styles from './TeamPage.module.scss'

import { FaTruck } from "react-icons/fa6";
import { MdCarRepair } from "react-icons/md";
import { RiTeamFill } from "react-icons/ri";

import { useNavigate } from 'react-router';

const TeamPage = () => {

    const navigate = useNavigate();
    const [trucks, setTrucks] = useState([]);
    const [drivers, setDrivers] = useState([]);

    const handleNavigateHome = () =>{
        navigate('/');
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
    <div className='pageDash'>
        <NavbarLeft/>
        <div className={styles.main}>
            <div className="up">
                    <div className="upTitle">
                        <h3 className="upName">Team</h3>
                        <p className="upMessage">View your drivers, mechanics, and trucks</p>
                    </div>
                    <div className="upHome" onClick={() => handleNavigateHome()}>
                          Home
                    </div>
             </div>
             <div className={styles.content}>
                <ul className={styles.headers}>
                    <li className={styles.headerS}>
                        <RiTeamFill className={styles.headerIcon}/>
                        <p className={styles.headerName}>Drivers</p>
                        <p className={styles.headerNumber}>3</p>
                    </li>
                    <li className={styles.header}>
                        <MdCarRepair className={styles.headerIcon}/>
                        <p className={styles.headerName}>Mechanics</p>
                        <p className={styles.headerNumber}>5</p>
                    </li>
                    <li className={styles.header}>
                        <FaTruck className={styles.headerIcon}/>
                        <p className={styles.headerName}>Trucks</p>
                        <p className={styles.headerNumber}>6</p>
                    </li>
                </ul>
                <div className={styles.elements}>

                    {
                        drivers.map (
                            driver => 
                            (
                                <Driver key={driver.id}
                                        id={driver.id}
                                        firstName ={driver.firstName}
                                        lastName ={driver.lastName}
                                        license ={driver.licenseNumber}
                                        status ={driver.active}
                                        phoneNumber ={driver.phoneNumber}
                                        employmentDate ={driver.employmentDate}/>
                            )
                        )
                    }

                    {
                        trucks.map (
                            truck => 
                            (
                                <Truck key={truck.id}
                                        id={truck.id}
                                        plateNumber ={truck.plateNumber}
                                        model ={truck.model}
                                        brand ={truck.brand}
                                        year ={truck.year}
                                        mileage ={truck.mileage}
                                        status ={truck.status}
                                        lastServiceDate={truck.lastServiceDate}/>
                            )
                        )
                    }
                    
                    {/* <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/>
                    <Mechanic/> */}
                     
                   
                </div>
             </div>
        </div>
    </div>
  )
}

export default TeamPage