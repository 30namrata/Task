import { useParams, useNavigate } from 'react-router-dom';
import { ipoList } from '../data/ipoData';
import './IPODetailsPage.css';

/**
 * IPODetailsPage Component
 * Displays comprehensive information about a specific IPO
 * Shows details, timeline, and company information
 */
function IPODetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Find the IPO by ID from URL params
    const ipo = ipoList.find((item) => item.id === id);

    // Handle case when IPO is not found
    if (!ipo) {
        return (
            <div className="container">
                <div className="error-message">IPO not found</div>
            </div>
        );
    }

    return (
        <div className="ipo-details-page">
            <div className="container">
                {/* Breadcrumb Navigation */}
                <nav className="breadcrumb">
                    <span onClick={() => navigate('/')} className="breadcrumb-link">Home</span>
                    <span className="breadcrumb-separator">›</span>
                    <span className="breadcrumb-current">Market watch</span>
                </nav>

                {/* IPO Header */}
                <div className="ipo-header">
                    <button onClick={() => navigate(-1)} className="back-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <div className="ipo-header-content">
                        <div className="ipo-title-section">
                            <div className="ipo-logo-large">{ipo.logo}</div>
                            <div>
                                <h1 className="ipo-title">{ipo.companyName}</h1>
                                <p className="ipo-subtitle">{ipo.fullName}</p>
                            </div>
                        </div>

                        <div className="ipo-header-actions">
                            <button className="download-button">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12 18V12" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M9 15L12 18L15 15" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button className="apply-button">Apply now</button>
                        </div>
                    </div>
                </div>

                {/* IPO Details Card */}
                <div className="details-card">
                    <h2 className="section-title">IPO details</h2>

                    <div className="details-grid">
                        <div className="detail-item">
                            <p className="detail-label">Issue size</p>
                            <p className="detail-value">{ipo.detailedInfo?.issueSizeRange || ipo.issueSize}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Price range</p>
                            <p className="detail-value">{ipo.detailedInfo?.priceRange || ipo.priceRange}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Minimum amount</p>
                            <p className="detail-value">{ipo.detailedInfo?.minimumAmount || ipo.minInvestment}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Lot size</p>
                            <p className="detail-value">{ipo.detailedInfo?.lotSize || ipo.lotSize}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Issue dates</p>
                            <p className="detail-value">{ipo.detailedInfo?.issueDates || ipo.issueDates}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Listed on</p>
                            <p className="detail-value">{ipo.listedOn}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Listed price</p>
                            <p className="detail-value">{ipo.listedPrice}</p>
                        </div>
                        <div className="detail-item">
                            <p className="detail-label">Listing gains</p>
                            <p className="detail-value gain-positive">{ipo.listingGains}</p>
                        </div>
                    </div>
                </div>

                {/* IPO Timeline */}
                {ipo.detailedInfo?.timeline && (
                    <div className="timeline-card">
                        <h2 className="section-title">IPO timeline</h2>
                        <div className="timeline">
                            {ipo.detailedInfo.timeline.map((item, index) => (
                                <div key={index} className="timeline-item">
                                    <div className={`timeline-marker ${item.completed ? 'completed' : ''}`}>
                                        {item.completed && (
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </div>
                                    {index < ipo.detailedInfo.timeline.length - 1 && (
                                        <div className={`timeline-connector ${item.completed ? 'completed' : ''}`}></div>
                                    )}
                                    <div className="timeline-content">
                                        <p className="timeline-stage">{item.stage}</p>
                                        <p className="timeline-date">{item.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* About the Company */}
                {ipo.detailedInfo?.about && (
                    <div className="about-card">
                        <h2 className="section-title">About the company</h2>
                        <p className="about-text">{ipo.detailedInfo.about}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default IPODetailsPage;
