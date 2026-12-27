import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Appointment({ selectedDoctor, setSelectedDoctor }) {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [reason, setReason] = useState('')

  const [submittedAppointment, setSubmittedAppointment] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    const token = sessionStorage.getItem('token')
    const role = sessionStorage.getItem('role')

    // Check Patient Login
    if (!token || role !== 'PATIENT') {
      alert('Please login as a patient before booking an appointment.')
      navigate('/login')
      return
    }

    try {
      setLoading(true)

      const appointmentData = {
        patientName: name.trim(),
        patientEmail: email.trim(),
        doctorName: selectedDoctor,
        specialization: specialization,
        appointmentDate: date,
        appointmentTime: `${time}:00`,
        reason: reason.trim()
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/appointments/book`,
        appointmentData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      console.log('Appointment API Response:', response.data)

      setSubmittedAppointment(response.data)

      setName('')
      setEmail('')
      setSelectedDoctor('')
      setSpecialization('')
      setDate('')
      setTime('')
      setReason('')

    } catch (error) {
      console.error('Appointment booking error:', error)

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        'Appointment booking failed. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="appointment">

      <p className="section-tag">BOOK YOUR VISIT</p>

      <h1>Book Your Appointment</h1>

      <p className="form-description">
        Fill in your details to request an appointment.
      </p>

      {submittedAppointment && (
        <div className="confirmation-card">

          <h2>✓ Appointment Booked Successfully!</h2>

          <p>Your appointment details:</p>

          <p>
            <strong>Patient:</strong> {submittedAppointment.patientName}
          </p>

          <p>
            <strong>Email:</strong> {submittedAppointment.patientEmail}
          </p>

          <p>
            <strong>Doctor:</strong> {submittedAppointment.doctorName}
          </p>

          <p>
            <strong>Date:</strong> {submittedAppointment.appointmentDate}
          </p>

          <p>
            <strong>Time:</strong> {submittedAppointment.appointmentTime}
          </p>

          <p>
            <strong>Status:</strong> {submittedAppointment.status}
          </p>

          <button
            type="button"
            onClick={() => setSubmittedAppointment(null)}
          >
            Book Another Appointment
          </button>

        </div>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <select
          value={selectedDoctor}
          onChange={(event) => setSelectedDoctor(event.target.value)}
          required
        >
          <option value="">Select Doctor</option>
          <option value="Dr. Rahul Sharma">Dr. Rahul Sharma</option>
          <option value="Dr. Priya Patil">Dr. Priya Patil</option>
        </select>

        <select
          value={specialization}
          onChange={(event) => setSpecialization(event.target.value)}
          required
        >
          <option value="">Select Specialization</option>
          <option value="Cardiology">Cardiology</option>
          <option value="General Medicine">General Medicine</option>
          <option value="Dermatology">Dermatology</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          min={new Date().toLocaleDateString('en-CA')}
          required
        />

        <input
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          required
        />

        <textarea
          placeholder="Enter reason for appointment"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Booking...' : 'Submit Appointment'}
        </button>

      </form>
    </div>
  )
}

export default Appointment
