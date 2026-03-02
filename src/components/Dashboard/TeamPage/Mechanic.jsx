import React from 'react'

import styles from './Mechanic.module.scss'

const Mechanic = () => {
  return (
    <div className={styles.element}>
        <section className={styles.elementChara}>
            <p className={styles.abbreviation}>MJ</p>
            <div className={styles.elementInfo}>
                <h4 className={styles.name}>Robert Miller</h4>
                <p className={styles.license}>Engine & Transmission</p>
                <p className={styles.status}>on trip</p>
            </div>
        </section>
        <section className={styles.elementAct}>
            <div className={styles.info}>
                <p className={styles.phone}>+1 555-0101</p>
                <p className={styles.trips}>298 repairs</p>
            </div>
            <p className={styles.rate}>4.5</p>
        </section>
    </div>
  )
}

export default Mechanic