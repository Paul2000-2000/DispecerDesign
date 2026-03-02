import React from 'react'

import styles from './Cards.module.scss'

import { GiRoad } from "react-icons/gi";
import { RiTeamFill } from "react-icons/ri";
import { MdCarRepair } from "react-icons/md";

const Cards = () => {
  return (
    <ul className={styles.cards}>
        <li className={styles.card}>
            <div className={styles.stats}>
                <label className={styles.label}>Active Trips</label>
                <p className={styles.value}>2</p>
                <p className={styles.message}>+2 from yesterday</p>
            </div>
            <GiRoad className={styles.cardIcon}/>
        </li>
        <li className={styles.card}>
            <div className={styles.stats}>
                <label className={styles.label}>Available Drivers</label>
                <p className={styles.value}>4</p>
                <p className={styles.message}>150 total drivers</p>
            </div>
            <RiTeamFill className={styles.cardIcon}/>
        </li>
        <li className={styles.card}>
            <div className={styles.stats}>
                <label className={styles.label}>Active Repairs</label>
                <p className={styles.value}>6</p>
                <p className={styles.message}>3 scheduled today</p>
            </div>
            <MdCarRepair className={styles.cardIcon}/>
        </li>
        <li className={styles.card}>
            <div className={styles.stats}>
                <label className={styles.label}>Pending Repairs</label>
                <p className={styles.value}>2</p>
                <p className={styles.message}>Watch pending</p>
            </div>
            <MdCarRepair className={styles.cardIcon}/>
        </li>
    </ul>
  )
}

export default Cards