import React, { useState } from 'react'
import {toast} from 'react-toastify'
const BMICalculater = () => {
  const [height,setHeight] = useState("");
   const [weight, setWeight] = useState("");
    const [gender,setGender] = useState("");
     const [bmi,setBmi] = useState("");

     const calculateBMI = (e)=>{
      e.preventDefault();

      if(!height || !weight || !gender){
        toast.error("Please Enter a Valid height,weight and gender.");
        return;
        
      }
      const heightInMeter = height / 100;
      const bmiValue = (weight / (heightInMeter * heightInMeter)).toFixed(2);
      setBmi(bmiValue);

      if(bmiValue < 18.5){
        toast.warning("You Are Underweight.Consider seeking Advised From a Healthcare Provider.")
      }

            else if(bmiValue >= 18.5 && bmiValue < 24.5){
        toast.success("You Have Normal weight.Keep Maintaining A Healthy Lifestyle.")
      }

      
            else if(bmiValue >= 25 && bmiValue < 29.9){
        toast.warning("You Are  Overweight.Consider seeking Advised From a Healthcare Provider.")
      }
      else{
         toast.error("You Are In The Obese Range .It is recommended to seek  for advise fron a healthcare specialist.")
      }
      
     };


     
  return (
    <section className='bmi'>
      <h1>BMI CALCULATER</h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={calculateBMI}>
            <div>
              <label >Height (cm)</label>
              <input type="number" value={height}
               onChange={(e)=>setHeight(e.target.value)}
                required/>
            </div>
             <div>
              <label >Weight (kg)</label>
              <input type="number" value={weight}
               onChange={(e)=>setWeight(e.target.value)}
                required/>
            </div>
              <div>
              <label >Gender</label>
             <select value={gender} onChange={(e)=>setGender(e.target.value)}>
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
             </select>
            </div>
            <button type='submit'>Calculate BMI</button>
          </form>
          
        </div>
        <div>
          <img src="/bmi.jpg" alt="bmiImage"  width={655}/>
        </div>
      </div>
    </section>
  )
}

export default BMICalculater
