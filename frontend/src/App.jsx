
import React, { useState, useEffect } from "react";
import api from "./api";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [services, setServices] = useState([]);
  const [caregivers, setCaregivers] = useState([]);
  const [patients, setPatients] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [credentials, setCredentials] = useState({ email:"", password:"" });
  const [registerData, setRegisterData] = useState({
    name:"", email:"", password:"", role:"customer"
  });

  const [patientForm, setPatientForm] = useState({
    name:"", age:"", medicalNeeds:""
  });

  const mockRatings = [
    {name:"Rahul Sharma", rating:4.9},
    {name:"Priya Singh", rating:4.8},
    {name:"Amit Kumar", rating:4.7}
  ];

  const fetchData = async () => {
    try {
      const s = await api.get("/services");
      setServices(s.data);

      if(localStorage.getItem("token")){
        const p = await api.get("/patients/my-patients");
        const b = await api.get("/bookings/my-bookings");
        const c = await api.get("/users/caregivers");

        setPatients(p.data);
        setBookings(b.data);
        setCaregivers(c.data);
      }
    } catch(err){
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const login = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post("/auth/login", credentials);

    localStorage.setItem("token", res.data.token);

    setIsLoggedIn(true);

    fetchData();
  } catch (err) {
    console.error(err);

    alert("Login Failed");
  }
};

  const register = async (e) => {
  e.preventDefault();

  try {
    await api.post("/auth/register", registerData);

    alert("Registered Successfully");
  } catch (err) {
    console.error(err);

    alert("Registration Failed");
  }
};

  const createPatient = async () => {
  try {
    console.log("Creating patient...");

    const res = await api.post("/patients", patientForm);

    console.log(res.data);

    alert("Patient Created Successfully");

    fetchData();
  } catch (err) {
    console.error(err);

    alert("Backend not connected");
  }
};

  const createBooking = async (serviceId) => {
  try {
    if (!selectedPatient) {
      alert("Please select a patient first");
      return;
    }

    await api.post("/bookings", {
      patientId: selectedPatient,
      serviceId: serviceId,
      scheduleDate: new Date(),
    });

    alert("Booking Created Successfully");
    fetchData();
  } catch (err) {
    console.error(err);
    alert("Booking Failed");
  }
};

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-red-600 text-white text-center p-2">
        Emergency Support Available 24/7
      </div>

      <nav className="bg-blue-900 text-white p-4 flex justify-between">
        <h1 className="font-bold text-2xl">Care24</h1>
        <div>Home | Services | Caregivers | Contact</div>
      </nav>

      <section className="bg-blue-700 text-white text-center py-20">
        
        <h1 className="text-5xl font-bold">Elderly Nursing & Healthcare Assistance</h1>
        <p className="mt-4">Trusted home healthcare for senior citizens.</p>
      </section>

      <section className="grid md:grid-cols-4 gap-4 p-6">
        <div className="bg-white p-4 rounded shadow"><h2>{services.length}</h2><p>Services</p></div>
        <div className="bg-white p-4 rounded shadow"><h2>{caregivers.length}</h2><p>Caregivers</p></div>
        <div className="bg-white p-4 rounded shadow"><h2>{patients.length}</h2><p>Patients</p></div>
        <div className="bg-white p-4 rounded shadow"><h2>{bookings.length}</h2><p>Bookings</p></div>
      </section>

      {!isLoggedIn && (
        <div className="grid md:grid-cols-2 gap-6 p-6">
          <form onSubmit={login} className="bg-white p-6 rounded shadow">
            <h2 className="font-bold text-xl mb-3">Login</h2>
            <input className="border p-2 w-full mb-2" placeholder="Email"
              onChange={(e)=>setCredentials({...credentials,email:e.target.value})}/>
            <input className="border p-2 w-full mb-2" type="password" placeholder="Password"
              onChange={(e)=>setCredentials({...credentials,password:e.target.value})}/>
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
          </form>

          <form onSubmit={register} className="bg-white p-6 rounded shadow">
            <h2 className="font-bold text-xl mb-3">Register</h2>
            <input className="border p-2 w-full mb-2" placeholder="Name"
              onChange={(e)=>setRegisterData({...registerData,name:e.target.value})}/>
            <input className="border p-2 w-full mb-2" placeholder="Email"
              onChange={(e)=>setRegisterData({...registerData,email:e.target.value})}/>
            <input className="border p-2 w-full mb-2" placeholder="Password"
              onChange={(e)=>setRegisterData({...registerData,password:e.target.value})}/>
            <button className="bg-green-600 text-white px-4 py-2 rounded">Register</button>
          </form>
        </div>
      )}

      <section className="p-6 bg-white m-6 rounded shadow">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p>We connect families with verified caregivers, nurses and physiotherapists.</p>
      </section>

      <section className="bg-blue-50 py-16 px-6">
  <h2 className="text-4xl font-bold text-center mb-10">
    Why Choose Care24
  </h2>

  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {[
      "Verified Caregivers",
      "24/7 Support",
      "Affordable Pricing",
      "Safe Home Care",
      "Fast Response",
      "Trusted Healthcare"
    ].map((item,index)=>(
      <div key={index} className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-bold text-xl">{item}</h3>
      </div>
    ))}
  </div>
</section>
      <section className="p-6">
  <h2 className="text-2xl font-bold mb-4">
    Select Patient
  </h2>

  <select
    value={selectedPatient}
    onChange={(e) => setSelectedPatient(e.target.value)}
    className="border p-2 rounded w-full"
  >
    <option value="">Select Patient</option>

    {patients.map((patient) => (
      <option
        key={patient._id}
        value={patient._id}
      >
        {patient.name}
      </option>
    ))}
  </select>
  <section className="py-16 px-6">
<h2 className="text-4xl font-bold text-center mb-10">
Services We Provide
</h2>

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
{[
"Nursing Care",
"Elderly Attendant",
"Physiotherapy",
"Post Hospital Care",
"Medication Support",
"Companionship"
].map((service,index)=>(
<div key={index} className="bg-white shadow rounded-xl p-6">
<h3 className="font-bold text-xl">{service}</h3>
<p className="mt-2 text-gray-600">
Professional home healthcare service.
</p>
</div>
))}
</div>
</section>
</section>
      <section className="p-6">
  <h2 className="text-3xl font-bold mb-4">Services</h2>

  <div className="mb-4">
    <select
      value={selectedPatient}
      onChange={(e) => setSelectedPatient(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="">Select Patient</option>

      {patients.map((p) => (
        <option key={p._id} value={p._id}>
          {p.name}
        </option>
      ))}
    </select>
  </div>

  {services.map((s) => (
    <div
      key={s._id}
      className="bg-white p-4 rounded shadow mb-3"
    >
      <h3 className="text-xl font-bold">{s.name}</h3>

      <p>{s.description}</p>

      <button
        onClick={() => createBooking(s._id)}
        className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Book Service
      </button>
    </div>
  ))}
</section>

      <section className="p-6">
        <h2 className="text-3xl font-bold mb-4">Patient Profile</h2>
        <div className="bg-white p-4 rounded shadow">
          <input className="border p-2 w-full mb-2" placeholder="Name"
            onChange={(e)=>setPatientForm({...patientForm,name:e.target.value})}/>
          <input className="border p-2 w-full mb-2" placeholder="Age"
            onChange={(e)=>setPatientForm({...patientForm,age:e.target.value})}/>
          <textarea className="border p-2 w-full mb-2" placeholder="Medical Needs"
            onChange={(e)=>setPatientForm({...patientForm,medicalNeeds:e.target.value})}/>
          <button onClick={createPatient} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </section>

      <section className="p-6">
        <h2 className="text-3xl font-bold mb-4">Caregiver Profiles & Ratings</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {mockRatings.map((c,i)=>(
            <div key={i} className="bg-white p-4 rounded shadow">
              <h3>{c.name}</h3>
              <p>⭐ {c.rating}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="p-6">
        <h2 className="text-3xl font-bold mb-4">Service Tracking & History</h2>
        {bookings.map(b=>(
          <div key={b._id} className="bg-white p-3 rounded shadow mb-2">
            {b.serviceId?.name} - {b.status}
          </div>
        ))}
      </section>

      <section className="p-6">
        <h2 className="text-3xl font-bold">Caregiver Features</h2>
        <ul className="list-disc pl-6">
          <li>Availability Management</li>
          <li>Accept / Reject Requests</li>
          <li>Care Notes</li>
          <li>Earnings History</li>
        </ul>
      </section>
      


      <section className="p-6">
        <h2 className="text-3xl font-bold">Admin Dashboard (Mock)</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">Manage Users</div>
          <div className="bg-white p-4 rounded shadow">Verify Caregivers</div>
          <div className="bg-white p-4 rounded shadow">Analytics</div>
        </div>
      </section>

      <section className="p-6 bg-blue-50">
        <h2 className="text-3xl font-bold mb-4">Care Process Timeline</h2>
        <ol className="list-decimal pl-6">
          <li>Register</li>
          <li>Create Patient Profile</li>
          <li>Select Service</li>
          <li>Book Caregiver</li>
          <li>Track Service</li>
        </ol>
      </section>
      <section className="max-w-7xl mx-auto py-12 px-6">
  <div className="grid md:grid-cols-6 gap-4">
    {[
      ["125+", "Caregivers"],
      ["500+", "Patients"],
      ["1200+", "Bookings"],
      ["98%", "Satisfaction"],
      ["24/7", "Support"],
      ["15+", "Services"],
    ].map((item, i) => (
      <div key={i} className="bg-white rounded-xl shadow p-5 text-center">
        <h3 className="text-3xl font-bold text-blue-700">{item[0]}</h3>
        <p>{item[1]}</p>
      </div>
    ))}
  </div>
</section>
      <section className="py-16">
<h2 className="text-4xl font-bold text-center mb-10">
What Families Say
</h2>

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
{[
"Excellent nursing support.",
"Very professional caregivers.",
"Easy booking process."
].map((item,index)=>(
<div key={index} className="bg-white shadow rounded-xl p-6">
<p>"{item}"</p>
<p className="font-bold mt-4">★★★★★</p>
</div>
))}
</div>
</section>
      <section className="bg-gray-50 py-16 px-6">
<h2 className="text-4xl font-bold text-center mb-10">
Frequently Asked Questions
</h2>

<div className="max-w-4xl mx-auto space-y-4">
<div className="bg-white p-5 rounded shadow">
How do I book a caregiver?
</div>

<div className="bg-white p-5 rounded shadow">
Are caregivers verified?
</div>

<div className="bg-white p-5 rounded shadow">
Can I schedule recurring visits?
</div>
</div>
</section>

      <section className="bg-blue-50 py-16">
<h2 className="text-4xl font-bold text-center mb-10">
Long Term Care Plans
</h2>

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
{[
"Monthly Plan",
"Quarterly Plan",
"Annual Plan"
].map((plan,index)=>(
<div key={index} className="bg-white rounded-xl shadow p-6">
<h3 className="font-bold text-xl">{plan}</h3>
<p>Regular health monitoring and caregiver visits.</p>
</div>
))}
</div>
</section>
     <section className="py-16 px-6">
<h2 className="text-4xl font-bold text-center mb-10">
Health Tips
</h2>

<div className="grid md:grid-cols-4 gap-6">
{[
"Stay Hydrated",
"Daily Exercise",
"Medication Safety",
"Healthy Diet"
].map((tip,index)=>(
<div key={index} className="bg-green-50 p-6 rounded-xl">
<h3 className="font-bold">{tip}</h3>
</div>
))}
</div>
</section>

      <section className="p-6">
        <h2 className="text-3xl font-bold">Contact Us</h2>
        <p>Email: support@care24.com</p>
      </section>
    </div>
  );
  
}
