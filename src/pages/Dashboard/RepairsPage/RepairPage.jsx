import React from 'react'

import NavbarLeft from '../../../views/Dashboard/NavbarLeft/NavbarLeft';
import Repair from '../../../components/Dashboard/RepairPage/Repair';


import styles from './RepairPage.module.scss';

import { useNavigate } from 'react-router';

const RepairPage = () => {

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
                        <h3 className="upName">Repairs</h3>
                        <p className="upMessage">Track maintenance and repair history</p>
                    </div>
                    <div className="upHome" onClick={() => handleNavigateHome()}>
                          Home
                    </div>
             </div>
             <div className={styles.content}>
                <section className={styles.upContent}>
                    <input type='text' 
                           className={styles.search}
                           placeholder='Search repairs...'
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
                <div className={styles.repairs}>
                    <Repair/>
                    <Repair/>
                    <Repair/>
                    <Repair/>
                    <Repair/>
                </div>
             </div>
        </div>
    </div>
  )
}

export default RepairPage