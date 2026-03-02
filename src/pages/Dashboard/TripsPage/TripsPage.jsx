import React from 'react'

import styles from './TripsPage.module.scss'

import NavbarLeft from '../../../views/Dashboard/NavbarLeft/NavbarLeft'
import Trip from '../../../components/Dashboard/TripsPage/Trip'

import { useNavigate } from 'react-router'

const TripsPage = () => {

    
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
                        <h3 className="upName">Trips</h3>
                        <p className="upMessage">Monitor and track all transportation routes</p>
                    </div>
                    <div className="upHome"  onClick={() => handleNavigateHome()}>
                          Home
                    </div>
             </div>
             <div className={styles.content}>
                <section className={styles.upContent}>
                    <input type='text' 
                           className={styles.search}
                           placeholder='Search routes, drivers...'
                           />
                    <div className={styles.filters}>
                        <div className={styles.filters}>
                            All
                        </div>
                        <div className={styles.filter}>
                            In progress
                        </div>
                        <div className={styles.filter}>
                            Scheduled
                        </div>
                        <div className={styles.filter}>
                            Completed
                        </div>
                    </div>
                </section>
                <div className={styles.trips}>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                    <Trip/>
                </div>
             </div>
        </div>
    </div>
  )
}

export default TripsPage
