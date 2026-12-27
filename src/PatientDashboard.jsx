import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'

function PatientDashboard() {

  const location = useLocation()
  const navigate = useNavigate()

  const patient = location.state?.patient

  const token = sessionStorage.getItem('token')
  const role = sessionStorage.getItem('role')

  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // JWT Authorization Header
  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }

  // Fetch Patient Appointments
  async function fetchAppointments() {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/patient/me`,
        authConfig
      )

      setAppointments(response.data)

    } catch (err) {
      console.error('Appointment loading error:', err)
      setError('Unable to load appointments.')

    } finally {
      setLoading(false)
    }
  }

  // Check Patient Login
  useEffect(() => {

    if (!token || role !== 'PATIENT' || !patient?.email) {
      navigate('/login', { replace: true })
      return
    }

    fetchAppointments()

  }, [token, role, patient?.email, navigate])

  // Cancel Appointment
  async function cancelAppointment(id) {

    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (!confirmCancel) return

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/patient/me/${id}`,
        authConfig
      )

      alert('Appointment cancelled successfully!')

      await fetchAppointments()

    } catch (err) {
      console.error('Appointment cancellation error:', err)

      alert(
        err.response?.data ||
        'Unable to cancel appointment. Please try again.'
      )
    }
  }

  // Today's Date
  const today = new Date().toISOString().split('T')[0]

  // Upcoming Appointments
  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.appointmentDate >= today &&
      appointment.status?.toUpperCase() !== 'COMPLETED'
  )

  // Completed Appointments
  const completedAppointments = appointments.filter(
    (appointment) =>
      appointment.status?.toUpperCase() === 'COMPLETED'
  )

  // Logout
  function handleLogout() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('role')
    navigate('/login', { replace: true })
  }

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">

        <h2>HealthCare+</h2>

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

        <h1>
          Welcome, {patient?.name || 'Patient'}!
        </h1>

        <p className="dashboard-subtitle">
          Manage your appointments and health information.
        </p>

        {/* Dashboard Statistics */}

        <div className="dashboard-stats">

          <div className="dashboard-card">
            <h3>Total Appointments</h3>
            <h2>{appointments.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Upcoming Appointments</h3>
            <h2>{upcomingAppointments.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Completed Appointments</h3>
            <h2>{completedAppointments.length}</h2>
          </div>

        </div>

        {/* My Appointments */}

        <div className="dashboard-section">

          <h2>My Appointments</h2>

          {loading && <p>Loading appointments...</p>}

          {error && <p>{error}</p>}

          {!loading && appointments.length === 0 && !error && (
            <p>No appointments available yet.</p>
          )}

          {!loading && appointments.map((appointment) => (

            <div className="dashboard-card" key={appointment.id}>

              <h3>{appointment.doctorName}</h3>

              <p>
                Specialization: {appointment.specialization}
              </p>

              <p>
                Date: {appointment.appointmentDate}
              </p>

              <p>
                Time: {appointment.appointmentTime}
              </p>

              <p>
                Status: {appointment.status}
              </p>

              {appointment.status?.toUpperCase() === 'PENDING' && (
                <button
                  type="button"
                  onClick={() => cancelAppointment(appointment.id)}
                >
                  Cancel Appointment
                </button>
              )}

            </div>

          ))}

          <Link to="/#appointment" className="dashboard-button">
            Book New Appointment
          </Link>

        </div>

        {/* My Profile */}

        <div className="dashboard-section">

          <h2>My Profile</h2>

          <p>Name: {patient?.name || 'Not available'}</p>

          <p>Email: {patient?.email || 'Not available'}</p>

          <p>Phone: {patient?.phone || 'Not available'}</p>

        </div>

      </div>

    </div>
  )
}

export default PatientDashboard
