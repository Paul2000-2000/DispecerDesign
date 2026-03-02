import React from 'react'

import { useState , useEffect } from 'react';
import axios from 'axios';

import styles from './ActiveTrips.module.scss';

import { FaLongArrowAltRight } from "react-icons/fa";


const ActiveTrips = () => {

    const [trips , setTrips] = useState([]);

    useEffect(() => {

        const fetchTrips = () =>{
            try{
                const response = axios.get('http://localhost:8080/getAllCourses');
                if (response.status == 200)
                {
                    setTrips(response.data);
                    console.log('Fetch trips worked');
                }
            } catch(err)
                {

                    alert('Trips can not be fetched');
                    console.log('Trips can not be fetched' , err);
                }
        }
        fetchTrips();
    }, [])
    

  return (
                 <div className={styles.activeTrips}>
                        <nav className={styles.header}>
                                <h3 className={styles.title}>Active Trips</h3>
                                <div className={styles.action}>
                                    <p className={styles.view}>View All</p>
                                    <FaLongArrowAltRight className={styles.actionIcon}/>
                                </div>
                        </nav>
                        <ul className={styles.list}>
                            <li className={styles.element}>
                                <p className={styles.elementRoute}>Los Angeles, CA → Phoenix, AZ</p>
                                <p className={styles.elementDriver}>Marcus Johnson</p>
                                <p className={styles.elementTruck}>ABC-1234	</p>
                                <p className={styles.elementStatus}>In progress</p>
                                <p className={styles.elementRevenue}>$2,850</p>
                            </li>
                            <li className={styles.element}>
                                <p className={styles.elementRoute}>San Francisco, CA → Seattle, WA</p>
                                <p className={styles.elementDriver}>Emily Rodriguez</p>
                                <p className={styles.elementTruck}>DEF-5678</p>
                                <p className={styles.elementStatus}>In progress</p>
                                <p className={styles.elementRevenue}>$4,200</p>
                            </li>
                            <li className={styles.element}>
                                <p className={styles.elementRoute}>Denver, CO → Salt Lake City, UT</p>
                                <p className={styles.elementDriver}>Sarah Williams</p>
                                <p className={styles.elementTruck}>JKL-3456</p>
                                <p className={styles.elementStatus}>Scheduled</p>
                                <p className={styles.elementRevenue}>$3,100</p>
                            </li>
                            <li className={styles.element}>
                                <p className={styles.elementRoute}>Houston, TX → Dallas, TX</p>
                                <p className={styles.elementDriver}>Lisa Anderson</p>
                                <p className={styles.elementTruck}>JTC-2796</p>
                                <p className={styles.elementStatus}>Scheduled</p>
                                <p className={styles.elementRevenue}>$1,680</p>
                            </li>
                        </ul>
                  </div>
  )
}

export default ActiveTrips