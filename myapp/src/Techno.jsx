const Frontend = ({ title, eventDate, liveDateTime }) => {
  return (
    <>
      {/*  */}

      <div className="container mt-3 d-flex justify-content-center align-content-center  align-items-center min-vh-100">

        <div className="card cbody" style={{ width: "18rem" }}>
          <img className="card-img-top bp" src="bp.jpg" alt="Card image" />
          <div className="card-body">
            <h4 className="card-title" style={{ textAlign: "center" }}>Black panther</h4>
            <p className="card-text" style={{ textAlign: "center" }}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit, laboriosam.</p>

            {/* Event Date & Time */}
            <p className="card-text" style={{ textAlign: "center" }}><strong>Event Date & Time:</strong> <br />
              {eventDate}</p>

            {/* Live Date & Time */}
            <p className="card-text" style={{ textAlign: "center" }}><strong>Live Date Time:</strong> <br /> {liveDateTime}</p>
          </div>
        </div>

        <br />

      </div>


{/* <button onClick={this.demo1}>1</button>
<button onClick={()=>this.demo1()}>2</button> */}




      {/*  */}
    </>
  )
}
export default Frontend;

