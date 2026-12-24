function Doctor(props) {
  return (
    <div className="doctor-card">

      <img
        src={props.image}
        alt={props.name}
        className="doctor-profile-image"
      />

      <h2>{props.name}</h2>

      <p>Specialization: {props.specialization}</p>

      <p className="doctor-qualification">
        Qualification: {props.qualification}
      </p>

      <p>Experience: {props.experience}</p>

      <p className="doctor-rating">
        ⭐ {props.rating} / 5.0
      </p>

      <p className="doctor-reviews">
       {props.reviews}+ Patient Reviews
      </p>

      <p>Consultation Fee: ₹{props.fee}</p>

      <p className="doctor-availability">
        ● Available for Consultation
      </p>

      <button onClick={() => props.onBookClick(props.name)}>
        Book Appointment
      </button>

    </div>
  )
}

export default Doctor
