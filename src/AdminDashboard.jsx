
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'

function AdminDashboard() {

  const location = useLocation()
  const navigate = useNavigate()

  const admin = location.state?.admin
  const token = sessionStorage.getItem('token')
  const role = sessionStorage.getItem('role')

  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [contactMessages, setContactMessages] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Doctor form states
  const [doctorId, setDoctorId] = useState(null)
  const [doctorName, setDoctorName] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [experience, setExperience] = useState('')
  const [qualification, setQualification] = useState('')
  const [savingDoctor, setSavingDoctor] = useState(false)

  // JWT Authorization Header
  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }

  // Fetch dashboard data
  async function fetchDashboardData() {
    try {
      setLoading(true)
      setError('')

      const [
        patientResponse,
        doctorResponse,
        appointmentResponse,
        contactMessageResponse
      ] = await Promise.all([
         axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/patients`, authConfig),
         axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/doctors`, authConfig),
         axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/appointments`, authConfig),
         axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/contact/messages`, authConfig)
      ])

      setPatients(patientResponse.data)
      setDoctors(doctorResponse.data)
      setAppointments(appointmentResponse.data)
      setContactMessages(contactMessageResponse.data)

    } catch (err) {
      console.error('Dashboard error:', err)
      setError(
        'Unable to load dashboard data. Please check your login and backend.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Check Admin Login
  useEffect(() => {
    if (!token || role !== 'ADMIN') {
      navigate('/login', { replace: true })
      return
    }

    fetchDashboardData()
  }, [token, role, navigate])

  // Clear doctor form
  function clearDoctorForm() {
    setDoctorId(null)
    setDoctorName('')
    setSpecialization('')
    setExperience('')
    setQualification('')
  }

  // Add or Update Doctor
  async function handleDoctorSubmit(event) {
    event.preventDefault()

    const doctorData = {
      name: doctorName.trim(),
      specialization: specialization.trim(),
      experience: Number(experience),
      qualification: qualification.trim()
    }

    try {
      setSavingDoctor(true)

      if (doctorId === null) {
        await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/doctors`,
          doctorData,
          authConfig
        )

        alert('Doctor added successfully!')

      } else {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/doctors/${doctorId}`,
          doctorData,
          authConfig
        )

        alert('Doctor updated successfully!')
      }

      clearDoctorForm()
      await fetchDashboardData()

    } catch (err) {
      console.error('Doctor save error:', err)
      alert('Unable to save doctor. Please try again.')
    } finally {
      setSavingDoctor(false)
    }
  }

  // Edit Doctor
  function handleEditDoctor(doctor) {
    setDoctorId(doctor.id)
    setDoctorName(doctor.name)
    setSpecialization(doctor.specialization)
    setExperience(String(doctor.experience))
    setQualification(doctor.qualification)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Delete Doctor
  async function handleDeleteDoctor(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this doctor?'
    )

    if (!confirmDelete) return

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/doctors/${id}`,
        authConfig
      )

      alert('Doctor deleted successfully!')
      await fetchDashboardData()

    } catch (err) {
      console.error('Doctor delete error:', err)
      alert('Unable to delete doctor.')
    }
  }

  // Update Appointment Status
  async function updateAppointmentStatus(id, status) {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/${id}/status`,
        { status: status },
        authConfig
      )

      alert('Appointment status updated successfully!')
      await fetchDashboardData()

    } catch (err) {
      console.error('Appointment update error:', err)
      alert('Unable to update appointment status.')
    }
  }

  // Delete Appointment
  async function deleteAppointment(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this appointment?'
    )

    if (!confirmDelete) return

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/${id}`,
        authConfig
      )

      alert('Appointment deleted successfully!')
      await fetchDashboardData()

    } catch (err) {
      console.error('Appointment delete error:', err)
      alert('Unable to delete appointment.')
    }
  }

  // Delete Contact Message
async function deleteContactMessage(id) {

  const confirmDelete = window.confirm(
    'Are you sure you want to delete this contact message?'
  )

  if (!confirmDelete) return

  try {
    await axios.delete(
      `${import.meta.env.VITE_API_BASE_URL}/api/contact/messages/${id}`,
      authConfig
    )

    alert('Contact message deleted successfully!')

    await fetchDashboardData()

  } catch (err) {
    console.error('Contact message delete error:', err)
    alert('Unable to delete contact message.')
  }
}

  // Logout
  function handleLogout() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('role')
    navigate('/login', { replace: true })
  }

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <h2>HealthCare+ Admin</h2>

        <div>
          <Link to="/">Home</Link>

          <button
            type="button"
            onClick={handleLogout}
            style={{ marginLeft: '15px' }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-container">

        <h1>Admin Dashboard</h1>

        <p className="dashboard-subtitle">
          Manage your hospital activities from one place.
        </p>

        {loading && <p>Loading dashboard data...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>

            {/* Dashboard Statistics */}

            <div className="dashboard-stats">

              <div className="dashboard-card">
                <h3>Total Patients</h3>
                <h2>{patients.length}</h2>
              </div>

              <div className="dashboard-card">
                <h3>Total Doctors</h3>
                <h2>{doctors.length}</h2>
              </div>

              <div className="dashboard-card">
                <h3>Total Appointments</h3>
                <h2>{appointments.length}</h2>
              </div>

            </div>

            {/* Patient Management */}

            <div className="dashboard-section">

              <h2>Patient Management</h2>
              <p>View all registered patients.</p>

              {patients.length === 0 ? (
                <p>No patients registered yet.</p>
              ) : (

                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px'
                  }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Phone</th>
                      </tr>
                    </thead>

                    <tbody>
                      {patients.map((patient) => (
                        <tr key={patient.id}>
                          <td style={{ padding: '12px' }}>{patient.id}</td>
                          <td style={{ padding: '12px' }}>{patient.name}</td>
                          <td style={{ padding: '12px' }}>{patient.email}</td>
                          <td style={{ padding: '12px' }}>{patient.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              )}

            </div>

            {/* Doctor Management */}

            <div className="dashboard-section">

              <h2>Doctor Management</h2>
              <p>Add, update and manage doctor information.</p>

              {/* Doctor Form */}

              <form
                onSubmit={handleDoctorSubmit}
                style={{
                  marginTop: '20px',
                  padding: '20px',
                  background: '#f4fafa',
                  borderRadius: '10px'
                }}
              >

                <h3>
                  {doctorId === null ? 'Add New Doctor' : 'Edit Doctor'}
                </h3>

                <label>Doctor Name</label>
                <input
                  type="text"
                  placeholder="Enter doctor name"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '10px 0'
                  }}
                />

                <label>Specialization</label>
                <input
                  type="text"
                  placeholder="Enter specialization"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '10px 0'
                  }}
                />

                <label>Experience (Years)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '10px 0'
                  }}
                />

                <label>Qualification</label>
                <input
                  type="text"
                  placeholder="Enter qualification"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    margin: '10px 0'
                  }}
                />

                <button type="submit" disabled={savingDoctor}>
                  {savingDoctor
                    ? 'Saving...'
                    : doctorId === null
                      ? 'Add Doctor'
                      : 'Update Doctor'}
                </button>

                {doctorId !== null && (
                  <button
                    type="button"
                    onClick={clearDoctorForm}
                    style={{ marginLeft: '10px' }}
                  >
                    Cancel Edit
                  </button>
                )}

              </form>

              {/* Doctor List */}

              <h3 style={{ marginTop: '25px' }}>
                All Doctors
              </h3>

              {doctors.length === 0 ? (
                <p>No doctors available.</p>
              ) : (

                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px'
                  }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Specialization</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Experience</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Qualification</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {doctors.map((doctor) => (
                        <tr key={doctor.id}>
                          <td style={{ padding: '12px' }}>{doctor.id}</td>
                          <td style={{ padding: '12px' }}>{doctor.name}</td>
                          <td style={{ padding: '12px' }}>{doctor.specialization}</td>
                          <td style={{ padding: '12px' }}>{doctor.experience} years</td>
                          <td style={{ padding: '12px' }}>{doctor.qualification}</td>

                          <td style={{ padding: '12px' }}>
                            <button
                              type="button"
                              onClick={() => handleEditDoctor(doctor)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteDoctor(doctor.id)}
                              style={{ marginLeft: '8px' }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              )}

            </div>

            {/* Contact Messages Management */}

<div className="dashboard-section contact-messages-section">

  <div className="contact-messages-header">
    <div>
      <h2>Contact Messages</h2>
      <p>Messages received from website visitors.</p>
    </div>

    <div className="message-count">
      {contactMessages.length} Messages
    </div>
  </div>

  {contactMessages.length === 0 ? (
    <div className="no-messages">
      <h3>No Messages Yet</h3>
      <p>New contact messages will appear here.</p>
    </div>
  ) : (

    <div className="contact-messages-grid">

      {contactMessages.map((contact) => (

        <div className="contact-message-card" key={contact.id}>

          <div className="contact-message-top">
            <div className="contact-avatar">
              {contact.name?.charAt(0).toUpperCase()}
            </div>

            <div className="contact-sender">
              <h3>{contact.name}</h3>
              <p>{contact.email}</p>
            </div>
          </div>

          <div className="contact-message-content">
            <h4>{contact.subject}</h4>
            <p>{contact.message}</p>
          </div>

          <div className="contact-message-footer">

          <span>Message ID: #{contact.id}</span>

          <div className="contact-message-actions">

          <span className="message-status">Received</span>

           <button
            type="button"
            className="delete-message-btn"
            onClick={() => deleteContactMessage(contact.id)}
          >
           Delete
         </button>
         </div>
         
         </div>
         
         </div>

      ))}

    </div>

  )}

</div>

            {/* Appointment Management */}

            <div className="dashboard-section">

              <h2>Appointment Management</h2>
              <p>View and manage all patient appointments.</p>

              {appointments.length === 0 ? (
                <p>No appointments available.</p>
              ) : (

                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px'
                  }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Patient</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Doctor</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Specialization</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Time</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {appointments.map((appointment) => (
                        <tr key={appointment.id}>
                          <td style={{ padding: '12px' }}>{appointment.id}</td>
                          <td style={{ padding: '12px' }}>{appointment.patientName}</td>
                          <td style={{ padding: '12px' }}>{appointment.doctorName}</td>
                          <td style={{ padding: '12px' }}>{appointment.specialization}</td>
                          <td style={{ padding: '12px' }}>{appointment.appointmentDate}</td>
                          <td style={{ padding: '12px' }}>{appointment.appointmentTime}</td>
                          <td style={{ padding: '12px' }}>{appointment.status}</td>

                          <td style={{ padding: '12px' }}>
                            <select
                              value={appointment.status || 'PENDING'}
                              onChange={(e) =>
                                updateAppointmentStatus(
                                  appointment.id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="PENDING">Pending</option>
                              <option value="APPROVED">Approved</option>
                              <option value="COMPLETED">Completed</option>
                              <option value="REJECTED">Rejected</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => deleteAppointment(appointment.id)}
                              style={{ marginLeft: '8px' }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              )}

            </div>

            {/* Refresh Dashboard */}

            <button
              type="button"
              onClick={fetchDashboardData}
              style={{ marginTop: '20px' }}
            >
              Refresh Dashboard
            </button>

          </>
        )}

      </div>

    </div>
  )
}

export default AdminDashboard
