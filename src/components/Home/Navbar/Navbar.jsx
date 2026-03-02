import React from 'react'

import styles from './Navbar.module.scss';

import { FaTruck } from "react-icons/fa6";

import { CiMenuBurger } from "react-icons/ci";

import { useNavigate } from 'react-router';

const Navbar = ( { active , setActive }) => {

    const navigate = useNavigate();

    const handleNavigateHome = () =>
        {
            navigate('/');
        }
    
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

  return (
                        <nav className={styles.navbar}>
                            <div className={styles.title}>
                                <FaTruck className={styles.icon}/>
                                <h2 className={styles.name}>
                                    FleetMaster Pro
                                </h2>
                            </div>
                            <ul className={styles.list}>
                                <li className={styles.tab} onClick={() => handleNavigateHome()}>
                                    Home
                                </li>
                                <li className={styles.tab} onClick={() => handleTrucksPage()}>
                                    Trucks Management
                                </li>
                                <li className={styles.tab} onClick={() => handleDriversPage()}>
                                    Drivers Management
                                </li>
                                <li className={styles.tab} onClick={() => handleRepairPage()}>
                                    Repairs Status
                                </li>
                                <li className={styles.tab} onClick={() => handleInventoryPage()}>
                                    Inventory Parts
                                </li>
                            </ul>
                            <CiMenuBurger className={styles.menu} onClick={() => setActive(!active)}/>
    </nav>
  )
}

export default Navbar