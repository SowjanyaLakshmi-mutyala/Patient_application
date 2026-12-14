import { useEffect, useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

function Register() {
    let [patient, setPatient] = useState({
        name: "",
        weight: "",
        gender: "",
        age: "",
        email: "",
        password: "",
        disease: "",
        doctorId: null
    })

    let [doctor, setDoctor] = useState([])
    let [message,setMessage] = useState("")

    useEffect(() => {
        async function getDoctorDetails() {
            let resp = await axios.get('https://api-bdti.onrender.com/doctors')
            setDoctor(resp.data)
        }
        getDoctorDetails()
    }, [])

    console.log(patient)

    function handleData(e) {
        setPatient((prevData) => ({
            ...prevData, [e.target.name]: e.target.value
        }))
    }

    let nav = useNavigate();

    let handleSubmit = async (e) => {
      try{  e.preventDefault();
        let resp = await axios.post('https://api-bdti.onrender.com/patients/', patient);
        alert('Patient Details Added Successfully....')
        localStorage.setItem("users",JSON.stringify(patient));
        setTimeout(()=>{
        nav('/login')
    },5000)
}catch(error)
{
    console.error(error);
    setMessage("Something Went Wrong!!!");
}
    }

    return (
        <>
            <form className="w-50 m-auto border border-5 rounded mt-5 p-5" onSubmit={handleSubmit}>
                <h1 className="text-center">Patient Registration</h1>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Patient Name</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Enter your Name" name="name" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Weight</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Enter your Weight" name="weight" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Gender</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Enter your Gender" name="gender" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Age</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Enter your Age" name="age" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Email</label>
                    <input type="email" className="form-control" id="formGroupExampleInput" placeholder="Enter your Email" name="email" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Password</label>
                    <input type="password" className="form-control" id="formGroupExampleInput" placeholder="Enter your Password" name="password" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Disease</label>
                    <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Enter your Disease" name="disease" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <select className="form-select" name="doctorId" onChange={handleData}>
                        <option value="">Select a Doctor</option>
                        {
                            doctor.map((d) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))
                        }
                    </select>
                </div>
                <div className="mb-3">
                    <button className="btn btn-primary">Register</button>
                </div>
            </form>
        </>
    )
}

export default Register;