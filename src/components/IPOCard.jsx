import { Link } from 'react-router-dom';
import './IPOCard.css';

/**
 * IPOCard Component
 * Displays a single IPO card with company info and key metrics
 * Clicking the card navigates to the detailed view
 */
function IPOCard({ ipo }) {
    return (
        <Link to={`/ipo/${ipo.id}`} className="ipo-card">
            {/* Company Information Section */}
            <div className="ipo-company-info">
                <div className="ipo-logo">{ipo.logo}</div>
                <div className="ipo-company-details">
                    <h3 className="ipo-company-name">{ipo.companyName}</h3>
                    <p className="ipo-issue-date">{ipo.issueDate}</p>
                </div>
            </div>

            {/* IPO Metrics - Aligned with table header columns */}
            <div className="ipo-info-item">
                <p className="ipo-info-value">{ipo.issueSize}</p>
            </div>
            <div className="ipo-info-item">
                <p className="ipo-info-value">{ipo.priceRange}</p>
            </div>
            <div className="ipo-info-item">
                <p className="ipo-info-value">{ipo.minInvestment}</p>
                <p className="ipo-info-sublabel">{ipo.lotSize}</p>
            </div>
        </Link>
    );
}

export default IPOCard;
