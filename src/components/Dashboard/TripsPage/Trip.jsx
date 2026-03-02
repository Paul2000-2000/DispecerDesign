import React from 'react'

import { GiRoad } from "react-icons/gi";

import styles from './Trip.module.scss';

const Trip = () => {
  return (
    <div className={styles.trip}>
                        <div className={styles.info}>
                            <div className={styles.infoT}>
                                <GiRoad className={styles.infoIcon}/>
                                <div className={styles.text}>
                                    <p className={styles.truck}>TR001</p>
                                    <p className={styles.driver}>Marcus Johnson</p>
                                </div>
                            </div>
                            <p className={styles.status}>In Progress</p>
                        </div>
                        <div className={styles.locations}>
                            <p className={styles.origin}>Los Angeles, CA</p>
                            <p className={styles.destination}>Phoenix, AZ</p>
                        </div>
                        <div className={styles.characteristics}>
                            <p className={styles.date}>12/1/2024</p>
                            <p className={styles.km}>372 km</p>
                        </div>
    </div>
  )
}

export default Trip