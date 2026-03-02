import React from 'react'

import { useNavigate } from 'react-router-dom';

import styles from './NavbarLeft.module.scss';

import { FaTruck } from "react-icons/fa6";
import { MdOutlineDashboard } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { RiTeamFill } from "react-icons/ri";
import { GiRoad } from "react-icons/gi";
import { MdCarRepair } from "react-icons/md";
import { IoIosArrowBack } from "react-icons/io";

const NavbarLeft = () => {

    const navigate = useNavigate();

    const handleNavigateCalendar = () =>{
        navigate('/calendar');        
    }

    const handleNavigateDasboard = () =>{
        navigate('/dashboard');        
    }

    const handleNavigateTeam = () =>{
        navigate('/team');        
    }

    const handleNavigateTrips = () =>{
        navigate('/trips');        
    }

    const handleNavigateRepairs = () =>{
        navigate('/repairDash');
    }

  return (
    <nav className={styles.navbar}>
        <div className={styles.title}>
            <FaTruck className={styles.icon}/>
            <h2 className={styles.name}>
                FleetPro
            </h2>
        </div>
        <ul className={styles.list}>
            <li className={styles.item} onClick={() => handleNavigateDasboard()}>
                <MdOutlineDashboard className={styles.itemIcon}/>
                <p className={styles.itemName}>Dashboard</p>
            </li>
            <li className={styles.item} onClick={() => handleNavigateCalendar()}>
                <FaCalendarAlt className={styles.itemIcon}/>
                <p className={styles.itemName}>Calendar</p>
            </li>
            <li className={styles.item} onClick={() => handleNavigateTeam()}>
                <RiTeamFill className={styles.itemIcon}/>
                <p className={styles.itemName}>Team</p>
            </li>
            <li className={styles.item} onClick={() => handleNavigateTrips()}>
                <GiRoad className={styles.itemIcon}/>
                <p className={styles.itemName}>Trips</p>
            </li>
            <li className={styles.item} onClick={() => handleNavigateRepairs()}>
                <MdCarRepair className={styles.itemIcon}/>
                <p className={styles.itemName}>Repairs</p>
            </li>
        </ul>
        <div className={styles.options}> 
            <div className={styles.option}> 
                <IoIosArrowBack className={styles.icon}/>
                <p className={styles.name}>Collapse</p>
            </div>
        </div>
    </nav>
  )
}

export default NavbarLeft