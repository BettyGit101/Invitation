import "./InvitationForm.css";
import React, { useState, useRef } from "react";
import invitation from '../assets/invitation.jpg';

const InvitationForm = () => {
  const nameRef = useRef(null);
  const notesRef = useRef(null);
  const numOfGuestsRef = useRef(null);

  const [isComming, setIsComming] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const formData = {
      name: nameRef.current.value,
      guests:isComming? numOfGuestsRef.current.value: 0,
      message:notesRef.current.value,
      timestamp: new Date()
    }

    try {
      await fetch('https://script.google.com/macros/s/AKfycbwyzo6IK3byrFa5AHNliWTlZ9PBWMG1bfGv8L3CVuHCycCJqmTq2qAGEAjUlX8coN16/exec', {
        method: 'POST',
        mode: "no-cors",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

    } catch (error) {
      alert('Please try again later...')
    }
  }

  return (
    <div className="invitation-container">
      <img src={invitation} alt="origianl invitation"/>
      <form className="invitation-form" onSubmit={handleSubmit}>
        <h2>טופס אישור הגעה</h2> 

        {isSubmitted && <h3>תודה על המענה {nameRef.current.value}</h3>}
        {!isSubmitted && 
          <>
            <label>:שם המוזמן </label>
            <input type="text" ref={nameRef} required/>
            
            <label>?האם תגיעו לארוע</label>
            <div className="form-isComming">
              <div>
                <label htmlFor="yes">כן</label>
                <input checked={isComming} type="radio" name="comming" value="yes" onChange={() => setIsComming(true)} /> 
              </div>
              <div>
                <label htmlFor="no">לא</label>
                <input checked={!isComming} type="radio" name="comming" value="no" onChange={() => setIsComming(false)} />
              </div>
            </div>
          
            {isComming && 
            (<div>
              <label>?כמה מגיעים</label>
              <input type="number" ref={numOfGuestsRef} min="0" max="10"/>
            </div>
            )}

            <label>?האם יש משהו חשוב שנדע</label>
            <textarea ref={notesRef}/>

          <button type="submit">שלח</button>
        </>
        }

      </form>
    </div>
  )
}

export default InvitationForm;