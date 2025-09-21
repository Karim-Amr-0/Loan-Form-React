import { useState } from 'react';
import React from 'react';

 function PopUp({show, onClose,name, phone, age}) {

 if(!show) return null;

    return (  
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              background: '#fff',
              padding: '2rem 2.5rem',
              borderRadius: '16px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
              textAlign: 'center'
            }}>
              <h3 style={{color: '#2d6cdf'}}>{ (age>100 || age<18)? 
              "Not Valid Age!" : 
             ( phone.length > 15|| phone.length < 10) ? "Invalid Phone Number!":
             name.length < 3 ? "Name is too short!" :              
             name.length > 30 ? "Name is too long!" :
                "Form is done successfully!"
              }</h3>
              <button className="submit-btn" onClick={ onClose} style={{marginTop: '1rem'}}>Close</button>
            </div>
          </div>
        );

 }

 export default PopUp;