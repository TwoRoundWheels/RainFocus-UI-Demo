import './attendee-registration-card.scss';
import logicArrow from '../../assets/LogicArrow.png';

function AttendeeRegistrationCard() {
  return (
    <div className="attendee-registration-card">
        <a className="attendee-registration-anchor" href="#">
          <span className="title"><img src={logicArrow} alt="Logic Arrow" /><h3>Attendee Registration</h3></span>
          <p className="attendee-registration-text">Start by creating a general registration workflow</p>
        </a>
    </div>
  );
}

export default AttendeeRegistrationCard;