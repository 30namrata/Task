import { ipoList } from '../data/ipoData';
import IPOCard from '../components/IPOCard';
import './IPOListPage.css';

/**
 * IPOListPage Component
 * Main landing page showing all available IPOs in a table format
 */
function IPOListPage() {
    return (
        <div className="ipo-list-page">
            <div className="container">
                {/* Page Header */}
                <header className="page-header">
                    <h1>IPO List</h1>
                    <p className="page-subtitle">Browse through available and upcoming IPOs</p>
                </header>

                {/* IPO Table Container */}
                <div className="table-container">
                    {/* Table Header - Hidden on mobile */}
                    <div className="table-header">
                        <div className="header-cell">Company / Issue date</div>
                        <div className="header-cell">Issue size</div>
                        <div className="header-cell">Price range</div>
                        <div className="header-cell">Min invest(qty)</div>
                    </div>

                    {/* IPO Cards List */}
                    <div className="ipo-list">
                        {ipoList.map((ipo) => (
                            <IPOCard key={ipo.id} ipo={ipo} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IPOListPage;
