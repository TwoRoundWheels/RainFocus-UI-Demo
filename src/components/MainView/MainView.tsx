import './mainview.scss';
import personPortal from '../../assets/PersonPortal.png'
import AttendeeRegistrationCard from '../AttendeeRegistrationCard/AttendeeRegistrationCard';
import addIcon from '../../assets/AddIcon.png';
import computerIcon from '../../assets/computer.png';

function MainView() {
  return (
    <div className="mainview">
        <div className="mainview-header">
            <h2>Event setup guide</h2>
            <p>See the available list of modules below. We suggest that you start with the attendee module.</p>
        </div>

        <div className="attendee-title">
            <img src={personPortal} alt="Attendee Icon" />
            <h2>Attendee</h2>   
        </div>

        <div className="attendee-module-step-text">
            <strong>Step 1:</strong><span>Base settings.</span>
        </div>
        <div className="base-settings-container">
            <div>
                <h3 className="base-setting-item-title">General</h3>
                <p className="base-setting-item-text">Define Attendee types & attributes</p>
            </div>
            <div>
                <h3 className="base-setting-item-title">Title</h3>
                <p className="base-setting-item-text">Description that explains the value goes here. Description that explains the value goes here.</p>
            </div>

            <div>
                <h3 className="base-setting-item-title">Title</h3>
                <p className="base-setting-item-text">Description that explains the value goes here. Description that explains the value goes here.</p>
            </div>
        </div>
        <div className="attendee-module-step-text">
            <strong>Step 2:</strong><span>Build registration workflows.</span>
        </div>
        
        <div>
            <div className="attendee-workflows-container">
                <AttendeeRegistrationCard />
                <AttendeeRegistrationCard />
                <AttendeeRegistrationCard />
                <div className="add-registration-card">
                    <a href="#">
                        <img className="add-icon" src={addIcon} alt="Add Icon" />
                        <p className="add-registration-text">Add Registration Workflow</p>
                    </a>
                </div>
            </div>
        </div>

        <div className="attendee-module-step-text">
            <strong>Step 3:</strong><span>Design post-registration experiences.</span>
        </div>
            <div className="attendee-portal-card">
            <a href="#">
                <span className="title"><img src={computerIcon} alt="Computer Icon" /><h3>Attendee Portal</h3></span>
                <p className="attendee-portal-text">Manage the portal that attendees will see after they've registered for your event.</p>
            </a>
        </div>
    </div>
  )
}

export default MainView;