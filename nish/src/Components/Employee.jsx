import React, { useState } from 'react'
import axios from "axios";

function Employee() {

    const [EmpId , setEmpId] = useState("");
    const [EmpName , setEmpName] = useState("");
    const [EmpEmail , setEmpEmail] = useState("");
    const [EmpPass , setEmpPass] = useState("");
    

    const sendData = async (e) =>{

      try {

        if(!EmpId || !EmpName || !EmpEmail || !EmpPass){
          alert("Please enter all fields...")
          return;
        }

        const { SendData } = await axios.post(
          "http://localhost:8000/addEmp",
          {
            EmpId,
            EmpName,
            EmpEmail,
            EmpPass
          },
          {
            withCredentials : "true",
            headers : {"Content-Type" : "application/json" },
          }
        ); 

        alert("Data saved successfully!!");
        
        setEmpId("");
        setEmpName("");
        setEmpEmail("");
        setEmpPass("");
        
      } catch (error) {
       
        alert("error")
      }
    }


  return (
    <>
      <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f2f2f2"
      }}
    >
      <form
        onSubmit={sendData}
        style={{
          background: "#fff",
          padding: "20px 30px",
          borderRadius: "8px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
          width: "300px"
        }}
      >
        <h2 style={{ textAlign: "center", color: "#333" }}>Employee Details</h2>

        <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
         Employee Id:
        </label>
        <input
          type="text"
          name="EmployeeId"
          placeholder="Enter Employee ID"
          value={EmpId}
          onChange={(e)=> setEmpId(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />

        <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
          Employee Name:
        </label>
        <input
          type="text"
          name="EmployeeName"
          placeholder="Enter Employee name"
          value={EmpName}
          onChange={(e)=> setEmpName(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />

        <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
          Employee Email:
        </label>
        <input
          type="text"
          name="EmployeeEmail"
          placeholder="Enter Emloyee Email"
          value={EmpEmail}
          onChange={(e)=> setEmpEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />

        <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
          Emp Password:
        </label>
        <input
          type="password"
          name="Password"
          placeholder="Enter age"
          value={EmpPass}
          onChange={(e)=> setEmpPass(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />

        
        

        <button
          type="submit"
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </form>
    </div>
    </>
  )
}

export default Employee