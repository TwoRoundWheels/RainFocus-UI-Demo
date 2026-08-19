import './header.scss'
import logoImage from '../../assets/Logo.png';

type HeaderProps = {
    onToggleSidebar?: () => void,
    isSidebarOpen?: boolean
}

function Header({ onToggleSidebar }: HeaderProps) {
    return (
        <header className="page-header">
            <button className="hamburger-button" onClick={onToggleSidebar} aria-label="Toggle navigation">
                <span className="hamburger-line" />
                <span className="hamburger-line" />
                <span className="hamburger-line" />
            </button>

            <div className='header-container'>
                <div className='logo'>
                    <img src={logoImage} alt="RainFocus Logo" />
                </div>
                <div className='header-details-text'>
                    <h1 className="header-title">RainFocus Summit</h1>
                    <p className='header-details'>December 15th</p>
                    <p className='header-details'>Lehi, Utah</p>
                </div>
                <button className='header-edit-button'>Edit Event</button>
            </div>
        </header>
    )
};

export default Header;