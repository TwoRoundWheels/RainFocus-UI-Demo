import './sidebar.scss';
import NavLogo from '../../assets/NavLogo.png';
import NavOrgLogo from '../../assets/NavOrg.png';
import SearchIcon from '../../assets/SearchIcon.png';
import circleIcon from '../../assets/Icon.png';
import circleIconActive from '../../assets/Icon-1.png';

function Sidebar({ mobileOpen = false, onClose }: { mobileOpen?: boolean, onClose?: () => void }) {

    let navLinks: NavItem[] = [
        { id: 1, name: "Guide" },
        { id: 2, name: "Attendees", status: "active" },
        { id: 3, name: "Content" },
        { id: 4, name: "Exhibitors" }
    ];

    let subNavLinks: NavItem[] = [
        { id: 21, name: "Attendees" },
        { id: 22, name: "Attendee types" },
        { id: 23, name: "Packages" },
        { id: 24, name: "Reg codes" },
        { id: 25, name: "Discounts" }
    ];

    interface NavItem {
        id: number;
        name: string;
        status?: string;
    }

    return (
    <div className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        {mobileOpen && (
            <button className="sidebar-close-button" onClick={onClose} aria-label="Close navigation">✕</button>
        )}
        <div className="sidebar-left">
            <div>
                <img src={NavLogo} alt="RainFocus Nav Logo" className="sidebar-logo" />
            </div>
            <div>
                <img src={NavOrgLogo} alt="Nav Org Logo" className="sidebar-org-logo" />
            </div>
            <button className="user-button">FL</button>
        </div>
        <div className="sidebar-right">
            <h3 className="sidebar-title">RainFocus Summit</h3>
            <p className="sidebar-details">Lehi, UT &bull; December 15th</p>
            <form>
                <input name="search" type="text" placeholder="Search" style={{"backgroundImage": `url(${SearchIcon})`}} className="sidebar-search" />
            </form>

            <div>
                <ul className="sidebar-nav-links">
                    {navLinks.map((link: NavItem) => (
                        <li key={link.id} className={`sidebar-nav-link ${link.status === 'active' ? 'active' : ''}`}>
                            <div className="nav-item-row">
                                <img src={link.status === 'active' ? circleIconActive : circleIcon} alt="" className="nav-icon" />
                                <span className="nav-text">{link.name}</span>
                            </div>
                            {link.status === 'active' && (
                                <ul className="sidebar-sub-nav-links">
                                    {subNavLinks.map((subLink: NavItem) => (
                                        <li key={subLink.id} className="sidebar-sub-nav-link">{subLink.name}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    </div>
  )
};

export default Sidebar;