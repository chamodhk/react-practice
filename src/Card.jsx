import profilePic from "./assets/image.png"

function Card() {
    return (
        <div className="card">
            <img className="card-image" src = {profilePic} alt="profile picture"></img>
            <h2 className="card-title">Chamodh Nethsara</h2>
            <p className="card-text">I study for internships</p>
        </div>
    )
}


export default Card
