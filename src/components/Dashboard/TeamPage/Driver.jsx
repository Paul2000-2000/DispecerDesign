import React from 'react'

import styles from './Driver.module.scss'

const Driver = ( { id,  firstName , lastName , license , status , phoneNumber , employmentDate }) => {
  return (
    <div className={styles.element} key={id}>
        <section className={styles.elementChara}>
            <p className={styles.abbreviation}>{firstName[0]}{lastName[0]}</p>
            <div className={styles.elementInfo}>
                <h4 className={styles.name}>{firstName} {lastName}</h4>
                <p className={styles.license}>{license}</p>
                <p className={styles.status}>{status}</p>
            </div>
        </section>
        <section className={styles.elementAct}>
            <div className={styles.info}>
                <p className={styles.phone}>+4{phoneNumber}</p>
                <p className={styles.trips}>248 trips completed</p>
                <p className={styles.start}>Joined {employmentDate}</p>
            </div>
            <p className={styles.rate}>4.5</p>
        </section>
    </div>
  )
}

export default Driver