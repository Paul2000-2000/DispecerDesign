import React from 'react'

import { useState } from 'react';

import styles from './InventoryPage.module.scss';

import Navbar from '../../../components/Home/Navbar/Navbar';
import ResponsiveList from '../../../components/Home/ResponsiveList/ResponsiveList';

const InventoryPage = () => {

  const [active, setActive] = useState(false);

  return (
    <div className="page">
        <div className="pageContent">
                {
                    !active ? 
                    <div className={styles.noResp}>
                        <Navbar active={active} setActive={setActive}/>
                        <div className={styles.statistics}>
                            <aside className={styles.modules}>
                                <h3 className={styles.title}>Inventory Categories</h3>
                                <p className={styles.item}>All Parts</p>
                                <p className={styles.item}>Engines</p>
                                <p className={styles.item}>Transmissions</p>
                                <p className={styles.item}>Brakes</p>
                                <p className={styles.item}>Suspension</p>
                            </aside>
                            <section className={styles.modulesInfo}>
                                <h2 className={styles.title}>Available Parts</h2>
                                <table>
                                    <tr>
                                        <th>Part Name</th>
                                        <th>Stock Level</th>
                                        <th>Usage</th>
                                        <th>Order</th>
                                        <th>History</th>
                                        
                                    </tr>
                                    <tr>
                                        <td>Engine Oil Filter</td>
                                        <td>15 units</td>
                                        <td>Trucks</td>
                                        <td><button className={styles.order}>Order</button></td>
                                        <td><button className={styles.view}>View</button></td>
                                        
                                    </tr>
                                    <tr>
                                        <td>Brake Pad Set</td>
                                        <td>40 units</td>
                                        <td>Trucks</td>
                                        <td><button className={styles.order}>Order</button></td>
                                        <td><button className={styles.view}>View</button></td>
                                        
                                    </tr>
                                    <tr>
                                        <td>Transmission Fluid</td>
                                        <td>5 units</td>
                                        <td>Trucks</td>
                                        <td><button className={styles.order}>Order</button></td>
                                        <td><button className={styles.view}>View</button></td>
                                    </tr>
                                    
                                </table>
                            </section>
                        </div>
                    </div>

                    : <ResponsiveList active={active} setActive={setActive}/>

                }
           
        </div>
    </div>
  )
}

export default InventoryPage