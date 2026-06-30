import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const CreateAccount=()=>{
    let navigate=useNavigate();
    let [formData, setFormData]=useState({
        AccName:"",
        AccType:"Saving",
        InitialBalance:""

    })

    let handleChange=(e)=>{
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    let handleSubmit=(e)=>{
        e.preventDefault();
        axios.post(`http://localhost:3000/accounts`, { ...formData, InitialBalance:parseFloat(formData.InitialBalance)})
        .then((res)=>{
            console.log(res)
            toast.success("Account Created")
            setFormData({
                AccName:"",
                AccType:"Saving",
                InitialBalance:""

            });
            setTimeout(() => {
                navigate('/accounts');
            },3000);
        }).catch((err)=>{
            toast.error("Something went wrong")
        });
    }
    


    return(
        <section className="create-account">
         <aside className="create-account-header">
          <h2>Create Account</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="AccName">Enter Account Name:</label>
            <input type='text' id='AccName' placeholder="Enter Account Name" name='AccName' onChange={handleChange}/>
            <br/><br/>
            <label htmlFor="AccType">Select Account type</label>
            <select name='AccType' id='AccType' onChange={handleChange}>
                <option value="Saving">Saving</option>
                <option value="Current">Current</option>
                <option value="Crediet">Crediet</option>
            </select>
            <br/><br/>
            <label htmlFor="InitialBalance">Initial Balance</label>
            <input type="number" placeholder="Enter the Initial Balance" id="InitialBalance" name="InitialBalance" onChange={handleChange}/>
            <button type="submit">Create Account</button>
            <button type="reset">Reset</button>
          </form>
         </aside>
        </section>

    )
}
export default CreateAccount