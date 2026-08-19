import PropTypes from 'prop-types'
import PropType from 'prop-types'

function Student (props) {
    return (
        <div className="student">
            <p> Name: {props.name} </p>
            <p> Age: {props.age} </p>
            <p> Stduent : {props.isStudent ? "yes" : "no" }</p>
        </div>
    ) 
}

Student.proptTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}
export default Student 