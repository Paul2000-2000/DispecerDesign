import React from 'react'

import NavbarLeft from '../../../views/Dashboard/NavbarLeft/NavbarLeft';
import Cards from '../../../components/Dashboard/MainPage/Cards';
import ActiveTrips from '../../../components/Dashboard/MainPage/ActiveTrips';


import { RiArrowDropDownLine } from "react-icons/ri";
import { FaRegClock } from "react-icons/fa";
import { CiDollar } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import { GiRoad } from "react-icons/gi";
import { RiTeamFill } from "react-icons/ri";
import { MdCarRepair } from "react-icons/md";

import styles from './MainPage.module.scss'

import { useNavigate } from 'react-router';


const MainPage = () => {

    const navigate = useNavigate();

    const handleNavigateHome = () =>{
        navigate('/');
    }


  return (
        <div className='pageDash'>
            <NavbarLeft/>
            <div className={styles.main}>
              <div className="up">
                  <div className="upTitle">
                      <h3 className="upName">Dashboard</h3>
                      <p className="upMessage">Welcome back! Here's your fleet overview.</p>
                  </div>
                  <div className="upHome" onClick={() => handleNavigateHome()}>
                        Home
                  </div>
              </div>
              <div className={styles.content}>
                  <Cards/>
                  <div className={styles.overview}>
                        <section className={styles.revenue}>
                            <nav className={styles.header}>
                                <h3 className={styles.title}>Revenue Overview</h3>
                                <div className={styles.time}>
                                    <p className={styles.week}>This week</p>
                                    <RiArrowDropDownLine className={styles.timeIcon}/>
                                </div>
                            </nav>
                            <ul className={styles.overviewCards}>
                                <li className={styles.overviewCard}>
                                    <div className={styles.info}>
                                        <CiDollar className={styles.infoIcon}/>
                                        <label className={styles.label}>Total Revenue</label>
                                    </div>
                                    <p className={styles.number}>$18,980</p>
                                </li>
                                <li className={styles.overviewCard}>
                                    <div className={styles.info}>
                                        <FaArrowTrendUp className={styles.infoIcon}/>
                                        <label className={styles.label}>Completed Trips</label>
                                    </div>
                                    <p className={styles.number}>2</p>
                                </li>
                                <li className={styles.overviewCard}>
                                    <div className={styles.info}>
                                        <FaRegClock className={styles.infoIcon}/>
                                        <label className={styles.label}>Avg. Trip Time</label>
                                    </div>
                                    <p className={styles.number}>8.5h</p>
                                </li>
                            </ul>
                        </section>
                        <aside className={styles.activity}>
                            <h3 className={styles.title}>Recent Activity</h3>
                            <ul className={styles.activityList}>
                                <li className={styles.activityItem}>
                                    <GiRoad className={styles.activityIcon}/>
                                    <div className={styles.info}>
                                        <p className={styles.description}>Trip to Timisoara</p>
                                        <p className={styles.time}>2 hours ago</p>
                                    </div>
                                </li>
                                <li className={styles.activityItem}>
                                    <GiRoad className={styles.activityIcon}/>
                                    <div className={styles.info}>
                                        <p className={styles.description}>Trip to Bucuresti</p>
                                        <p className={styles.time}>5 hours ago</p>
                                    </div>
                                </li>
                                <li className={styles.activityItem}> 
                                    <RiTeamFill className={styles.activityIcon}/>
                                    <div className={styles.info}>
                                        <p className={styles.description}>New driver</p>
                                        <p className={styles.time}>1 day ago</p>
                                    </div>
                                </li>
                                <li className={styles.activityItem}> 
                                    <MdCarRepair className={styles.activityIcon}/>
                                    <div className={styles.info}>
                                        <p className={styles.description}>Vechicle repaired</p>
                                        <p className={styles.time}>2 days ago</p>
                                    </div>
                                </li>
                            </ul>
                        </aside>
                  </div>
                  <ActiveTrips/>
              </div>
            </div>
        </div>
    
  )
}

export default MainPage