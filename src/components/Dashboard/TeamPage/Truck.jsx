import React from 'react'

import styles from './Truck.module.scss'

const Truck = ({id ,plateNumber ,model ,brand ,year ,mileage ,status , lastServiceDate}) => {
  return (
    <div className={styles.element} key={id}>
        <section className={styles.elementInfo}>
            <div className={styles.info}>
                <h4 className={styles.name}>{plateNumber}</h4>
                <p className={styles.car}>{model} {brand} ({year})</p>
            </div>
            <p className={styles.status}>{status}</p>
        </section>
        <section className={styles.elementData}>
            <div className={styles.elementDiv}>
                <label className={styles.label}>Mileage</label>
                <p className={styles.value}>{mileage} km</p>
            </div>
            <div className={styles.elementDiv}>
                <label className={styles.label}>Last Service</label>
                <p className={styles.value}>{lastServiceDate}</p>
            </div>
        </section>
    </div>
  )
}

export default Truck
