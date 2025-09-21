import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import PopUp from './popUp';

 function App() {

const [name, setName] = useState('');
const [phone, setPhone] = useState('');
const [age, setAge] = useState(21);
const [showPopup, setShowPopup] = useState(false);

const handleNameChange = (e) => setName(e.target.value);
const handlePhoneChange = (e) => setPhone(e.target.value);
const handleAgeChange = (e) => setAge(Number(e.target.value));
   
const isFormValid = name !== '' && phone !== '' && age >= 18;

const handleSubmitClick = (e) => {
  e.preventDefault();
   setShowPopup(true);
  
};

  return (
    <div className="App">
      <div className="loan-container">
        <h2 className="loan-title">Requesting for Loan</h2>
        <form className="loan-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" value={name} onChange={handleNameChange} />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number:</label>
            <input type="tel" id="phone" name="phone" value={phone}  onChange={handlePhoneChange} />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age:</label>
            <input type="number" id="age" name="age" min={18} value={age}  onChange={handleAgeChange} />
          </div>
          <div className="form-group">
            <label htmlFor="employee">Are you an employee?</label>
            <input type="checkbox" id="employee" name="employee" />
          </div>
          <div className="form-group">
            <label htmlFor="salary">Salary:</label>
            <select id="salary" name="salary">
              <option value="greater">Greater than 500$</option>
              <option value="smaller">Smaller than 500$</option>
              <option value="equal">Equal 500$</option>
            </select>
          </div>
          <button
            className={isFormValid ? "submit-btn" : "submit-btn disabled-btn"}
            type="submit"
            disabled={!isFormValid}
            onClick={handleSubmitClick}
          >
            Submit
          </button>
        </form>
  <PopUp show={showPopup} onClose={() => setShowPopup(false)} age={age} name={name} phone={phone} />

      </div>
    </div>
  );
}
export default App;
