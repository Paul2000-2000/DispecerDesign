import React from 'react'

import { useNavigate } from 'react-router';

import styles from './ResponsiveList.module.scss';

import { IoMdClose } from "react-icons/io";

const ResponsiveList = ( { active , setActive }) => {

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
    <ul className={styles.listResp}>
                            <IoMdClose className={styles.close} onClick={() => setActive(!active)}/>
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
  )
}

export default ResponsiveList