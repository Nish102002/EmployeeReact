import React, { useState } from "react";
import axios from "axios";

function A() {

      const [firstname,setfirstname]=useState("");
      const [middlename,setmiddlename]=useState("");
      const [lastname,setlastname]=useState("");
      const [age,setAge]=useState("");
      const [mobile,setMobile]=useState("");

      const sendData=async (e)=>{
        try{
            if(!firstname||!middlename||!lastname||!age||!mobile){
                alert("Enter all fields....");
                return;
            }

            const {sendData}=await axios.post(
                "http://localhost:8000/addInfo",
                {
                    firstname,
                    middlename,
                    lastname,
                    age,
                    mobile
                },
                {
                    withCredentials:"true",
                   headers :{"Content-Type":"application/json"},
                }
            );
            alert("Data stored successfully...");
            setfirstname("");
            setmiddlename("");
            setlastname("");
            setAge("");
            setMobile("");
        }
        catch(error){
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
          onSubmit={sendData }
          style={{
            background: "#fff",
            padding: "20px 30px",
            borderRadius: "8px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            width: "300px"
          }}
        >
          <h2 style={{ textAlign: "center", color: "#333" }}>Contact Us</h2>

          <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
            First Name:
          </label>
          <input
            type="text"
            name="firstName"
            placeholder="Enter first name"
            value={firstname }
            onChange={(e)=>{e.setfirstname(e.target.value)} }
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "4px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />

          <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
            Middle Name:
          </label>
          <input
            type="text"
            name="middleName"
            placeholder="Enter middle name"
            value={middlename }
            onChange={(e)=>{setmiddlename(e.target.value)} }
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "4px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />

          <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
            Last Name:
          </label>
          <input
            type="text"
            name="lastName"
            placeholder="Enter last name"
            value={lastname }
            onChange={(e)=>{setlastname(e.target.value)} }
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "4px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />

          <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
            Age:
          </label>
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            value={ age}
            onChange={(e)=>{setAge(e.target.value)} }
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "4px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          />

          <label style={{ display: "block", marginTop: "10px", color: "#555" }}>
            Mobile Number:
          </label>
          <input
            type="tel"
            name="mobile"
            placeholder="10-digit mobile number"
            value={ mobile}
            onChange={(e)=>{setMobile(e.target.value)} }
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
  );
}

export default A;