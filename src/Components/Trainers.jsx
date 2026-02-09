import React from 'react'
  import "./styles/Trainers.css"
import  { trainerData } from "../Data/Data";
const Trainers = () => {
  return (
   <section className='trainers reveal' id='trainers'>
   <h2 className='section-title'> Meet Out Trainers </h2>
   <div className='trainers-grid'>
    {
      trainerData.map((trainer) => (
        <div className='trainer-card' key={trainer.id}>
        <img className='trainer-img'   src={trainer.img} alt="" />
        <h3 >{trainer.name}</h3>
        <p>{trainer.role}</p>
        </div>
      ))
    }
   </div>
   </section>
  )
}

export default Trainers
