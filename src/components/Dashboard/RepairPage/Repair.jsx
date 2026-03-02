import React from 'react'

import styles from './Repair.module.scss';


import { MdCarRepair } from "react-icons/md";

const RepairPage = () => {
  return (
                    <div className={styles.repair}>
                        <div className={styles.item}>
                            <MdCarRepair className={styles.itemIcon}/>
                            <div className={styles.itemInfo}>
                                <h2 className={styles.title}>R001</h2>
                                <p className={styles.status}>SCHEDULED</p>
                                <p className={styles.message}>Engine overhaul and transmission service</p>
                                <div className={styles.info}>
                                    <p className={styles.truck}>GHI-9012</p>
                                    <p className={styles.mechanic}>Robert Miller</p>
                                    <p className={styles.date}>11/20/2024</p>
                                </div>
                            </div>    
                        </div>
                        <div className={styles.parts}>
                            <h4 className={styles.partsTitle}>Parts Used</h4>
                            <ul className={styles.list}>
                                <li className={styles.listItems}>Oil filter</li>
                                <li className={styles.listItems}>Transmission fluid</li>
                                <li className={styles.listItems}>Gaskets</li>
                            </ul>
                        </div>
                        <div className={styles.costTotal}>
                            <h4 className={styles.costTitile}>Cost</h4>
                            <p className={styles.cost}>$4500</p>
                        </div>
                  </div>
  )
}

export default RepairPage