import React from 'react'

import { useState , useEffect } from 'react';
import axios from 'axios';

import { useNavigate } from 'react-router';

import styles from './RepairsPage.module.scss';


import { CgProfile } from "react-icons/cg";
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";


import Navbar from '../../../components/Home/Navbar/Navbar';
import ResponsiveList from '../../../components/Home/ResponsiveList/ResponsiveList';

const RepairsPage = () => {

    
    const [active, setActive] = useState();

    const [state, setState] = useState("trucks");
    const [mechanics, setMechanics] = useState([]);
    const navigate = useNavigate();

    const handleAddMechanic = () =>{
        navigate('/addMechanicPage');
    }

    const handleEditMechanic = (id) =>{
        navigate(`/editMechanicPage/${id}`);
      }
    
    const handleDeleteMechanic = async (id) =>{
    
        try{
    
          const response = await axios.delete(`http://localhost:8080/deleteMechanic/${id}`);
          if (response.status == 204){
            alert('Driver deleted successfully');
            setMechanics(prev => prev.filter(mechanic => mechanic.id !== id));
            console.log('Mechanic deleted successfully');
          }
          
        } catch(err){
    
          alert('Failed to delete mechanic' , err);
          console.log(err);
    
        }
       
      }

    useEffect(() => {
    
        const fetchMechanics = async () =>{
    
          try{
    
            const response = await axios.get("http://localhost:8080/getMechanics");
            if (response.status == 200)
                {
                    setMechanics(response.data);
                    console.log("Mechanics are: " , response.data);
                } 
    
        } catch(err){
    
            alert('Failed to fetch Mechanics' , err);
            console.log(err);
    
        }
    
        }
    
        fetchMechanics();
    
      }, [])

  

  return (
    <div className="page">
        <div className="pageContent">
                {
                    !active ? 
                    <div className={styles.noResp}>
                        <Navbar active={active} setActive={setActive}/>
                        <div className={styles.statistics}>
                            <aside className={styles.modules}>
                                <h3 className={styles.title}>Modules</h3>
                                <p className={styles.item} onClick={() => setState("trucks")}>Truck Modules</p>
                                <p className={styles.item} onClick={() => setState("mechanics")}>Mechanic Modules</p>
                            </aside>
                            {
                                state == "trucks" ? <section className={styles.modulesInfo}>
                                <nav className={styles.info}>
                                      <h2 className={styles.title}>Repair Status Filter</h2>
                                      <div className={styles.status}>
                                          <div className={styles.active}>
                                            <input type='radio'/>
                                            <label>Active</label>
                                          </div>
                                          <div className={styles.inactive}>
                                            <input type='radio'/>
                                            <label>In Progress</label>
                                          </div>
                                          <div className={styles.inactive}>
                                            <input type='radio'/>
                                            <label>Completed</label>
                                          </div>
    
                                      </div>
                                    </nav>
                                    <h2 className={styles.title}>Repair Status Overview</h2>
                                    <table>
                                        <tr>
                                            <th>Truck ID</th>
                                            <th>Mechanic Assigned</th>
                                            <th>Repair Status</th>
                                            <th>Cost Estimate</th>
                                            
                                        </tr>
                                        <tr>
                                            <td>TRK-12345</td>
                                            <td>Alex Johnson</td>
                                            <td>In Progress</td>
                                            <td>1200$</td>
                                            
                                        </tr>
                                        <tr>
                                            <td>TRK-15345</td>
                                            <td>Emily Davis</td>
                                            <td>Completed</td>
                                            <td>1500$</td>
                                            
                                        </tr>
                                        <tr>
                                            <td>TRK-12875</td>
                                            <td>Michael Smith</td>
                                            <td>Active</td>
                                            <td>800$</td>
                                            
                                        </tr>
                                        <tr>
                                            <td>TRK-18295</td>
                                            <td>Dorny Marby</td>
                                            <td>In Progress</td>
                                            <td>600$</td>
                                        
                                        </tr>
                                        <tr>
                                            <td>TRK-85345</td>
                                            <td>Jack Anderson</td>
                                            <td>Completed</td>
                                            <td>550$</td>
                                            
                                        </tr>
                                    </table>
                                    <h3 className={styles.titleAnalysis}>Average Repair Time Analysis</h3>
                                </section>

                                :
                            <section className={styles.modulesInfo}>
                                <nav className={styles.info}>
                                  <h2 className={styles.title}>Mechanic List</h2>
                                  <div className={styles.status}>
                                      <button className={styles.add} onClick={() => handleAddMechanic()}>Add Mechanic</button>
                                      <div className={styles.active}>
                                        <input type='radio'/>
                                        <label>Active</label>
                                      </div>
                                      <div className={styles.inactive}>
                                        <input type='radio'/>
                                        <label>Inactive</label>
                                      </div>

                                  </div>
                                </nav>
                                <table>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Phone Number</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                    {mechanics.map((mechanic) => (
                                        <tr key={mechanic.id}>
                                            <td>M{mechanic.id}</td>
                                            <td>{mechanic.lastName} {mechanic.firstName} </td>
                                            <td>{mechanic.phoneNumber}</td>
                                            <td
                                            className={
                                                mechanic.active
                                                ? styles.available
                                                : styles.repair
                                            }
                                            >
                                            {mechanic.active ? "Active" : "Inactive"}
                                            </td>
                                            <td>
                                              <div className={styles.actions}>
                                                <CgProfile className={styles.action} onClick={() => handleEditMechanic(mechanic.id)}/>
                                                <FaRegCalendarAlt className={styles.action}/>
                                                <IoMdClose className={styles.action} onClick={() => handleDeleteMechanic(mechanic.id)}/>
                                              </div>
                                            </td>
                                        </tr>
                                    ))}
                                   
                                </table>
                                
                            </section>

                            }
                           
                        </div>
                    </div>

                    : <ResponsiveList active={active} setActive={setActive}/>

                }
           
        </div>
    </div>
  )
}

export default RepairsPage