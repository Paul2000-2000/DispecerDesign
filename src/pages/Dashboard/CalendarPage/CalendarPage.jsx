import React from 'react'

import styles from './CalendarPage.module.scss'

import NavbarLeft from '../../../views/Dashboard/NavbarLeft/NavbarLeft'

import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css';

import { useNavigate } from 'react-router';

const CalendarPage = () => {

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
                        <h3 className="upName">Calendar</h3>
                        <p className="upMessage">View scheduled trips, repairs, and inspections</p>
                    </div>
                    <div className="upHome" onClick={() => handleNavigateHome()}>
                          Home
                    </div>
             </div>
             <div className={styles.content}>
                <Calendar className={styles.calendar}/>
                <aside className={styles.modules}>
                  <section className={styles.dateNow}>
                      <p className={styles.date}>Sunday, November 30</p>
                      <p className={styles.message}>No events scheduled for this day.</p>
                  </section>
                  <section className={styles.event}>
                      <h4 className={styles.title}>Event Types</h4>
                      <ul className={styles.events}>
                        <li className={styles.element}>Trip</li>
                        <li className={styles.element}>Repair</li>
                        <li className={styles.element}>Inspection</li>
                        <li className={styles.element}>Meeting</li>
                      </ul>
                  </section>
                  <section className={styles.upcoming}>
                      <h4 className={styles.title}>UpComing</h4>
                      <ul className={styles.list}>
                        <li className={styles.elementList}>
                            <p className={styles.place}>Trip: LA → Phoenix</p>
                            <p className={styles.date}>2024-12-01</p>
                        </li>
                        <li className={styles.elementList}>
                            <p className={styles.place}>Trip: SF → Seattle</p>
                            <p className={styles.date}>2024-11-30</p>
                        </li>
                        <li className={styles.elementList}>
                            <p className={styles.place}>Engine Overhaul - GHI-9012</p>
                            <p className={styles.date}>2024-11-20</p>
                        </li>
                        <li className={styles.elementList}>
                            <p className={styles.place}>Trip: Denver → SLC</p>
                            <p className={styles.date}>2024-12-03</p>
                        </li>
                        <li className={styles.elementList}>
                            <p className={styles.place}>Tire Service - DEF-5678</p>
                            <p className={styles.date}>2024-12-05</p>
                        </li>
                      </ul>
                  </section>
                </aside>
             </div>
        </div>
       
    </div>
  )
}

export default CalendarPage