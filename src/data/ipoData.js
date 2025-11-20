/**
 * Mock IPO Data
 * In a production app, this would be fetched from an API
 * Each IPO contains basic info and optional detailed info for the details page
 */
export const ipoList = [
    {
        id: 'go-air',
        companyName: 'GO AIR',
        logo: '✈️',
        issueDate: '4th - 7th Oct 2022',
        issueSize: '₹3600 Crores',
        priceRange: '₹50-60',
        minInvestment: '₹50,000',
        lotSize: '100 Shares/5 Lots',
        listedOn: '15 Dec 22',
        listedPrice: '₹150',
        listingGains: '₹10 (10.0%)',
        issueDates: '12 Dec - 15 Dec 22',
        fullName: 'GO AIR Private Limited',
        status: 'Listed',
        detailedInfo: {
            issueSizeRange: '₹3,600 - 3,700 Cr.',
            priceRange: '₹100 - 200',
            minimumAmount: '₹50,000',
            lotSize: '150 shares/lots',
            issueDates: '4th - 7th Oct 2022',
            timeline: [
                { stage: 'Bidding starts', date: '4 Oct 2022', completed: true },
                { stage: 'Bidding ends', date: '7 Oct 2022', completed: true },
                { stage: 'Allotment finalization', date: '10 Oct 2022', completed: true },
                { stage: 'Refund initiation', date: '11 Oct 2022', completed: true },
                { stage: 'Demat transfer', date: '12 Oct 2022', completed: true },
                { stage: 'Listing date', date: '15 Dec 2022', completed: true }
            ],
            about: `GO AIR is a leading aviation company in India, providing affordable air travel services across domestic and international routes. The company has established itself as a reliable player in the aviation sector with a strong fleet of modern aircraft and a commitment to customer satisfaction.

GO AIR has demonstrated consistent growth in passenger numbers and route expansion. The company focuses on operational efficiency, cost management, and delivering quality service to its customers. With strategic investments in technology and infrastructure, GO AIR continues to strengthen its position in the competitive aviation market.`
        }
    },
    {
        id: 'bajaj-energy',
        companyName: 'BAJAJ ENERGY',
        logo: '⚡',
        issueDate: '4th - 7th Oct 2022',
        issueSize: '₹3600 Crores',
        priceRange: '₹50-60',
        minInvestment: '₹50,000',
        lotSize: '100 Shares/5 Lots',
        listedOn: '15 Dec 22',
        listedPrice: '₹150',
        listingGains: '₹10 (10.0%)',
        issueDates: '12 Dec - 15 Dec 22',
        fullName: 'BAJAJ ENERGY Private Limited',
        status: 'Listed',
        detailedInfo: {
            issueSizeRange: '₹3,600 - 3,700 Cr.',
            priceRange: '₹100 - 200',
            minimumAmount: '₹50,000',
            lotSize: '150 shares/lots',
            issueDates: '4th - 7th Oct 2022',
            timeline: [
                { stage: 'Bidding starts', date: '4 Oct 2022', completed: true },
                { stage: 'Bidding ends', date: '7 Oct 2022', completed: true },
                { stage: 'Allotment finalization', date: '10 Oct 2022', completed: true },
                { stage: 'Refund initiation', date: '11 Oct 2022', completed: true },
                { stage: 'Demat transfer', date: '12 Oct 2022', completed: true },
                { stage: 'Listing date', date: '15 Dec 2022', completed: true }
            ],
            about: `BAJAJ ENERGY is a prominent player in the renewable energy sector, specializing in solar and wind power generation. The company has made significant contributions to India's clean energy transition with large-scale projects across multiple states.

With a strong focus on sustainability and innovation, BAJAJ ENERGY leverages cutting-edge technology to maximize energy efficiency and minimize environmental impact. The company has built partnerships with government agencies and private enterprises to expand its renewable energy portfolio and contribute to India's energy security.`
        }
    },
    {
        id: 'oyo',
        companyName: 'OYO',
        logo: '🏨',
        issueDate: 'To be announced',
        issueSize: '₹3600 Crores',
        priceRange: '₹50-60',
        minInvestment: '₹50,000',
        lotSize: '100 Shares/5 Lots',
        listedOn: '15 Dec 22',
        listedPrice: '₹150',
        listingGains: '₹10 (10.0%)',
        issueDates: '12 Dec - 15 Dec 22',
        fullName: 'OYO Private Limited',
        status: 'Upcoming',
        detailedInfo: {
            issueSizeRange: '₹3,600 - 3,700 Cr.',
            priceRange: '₹100 - 200',
            minimumAmount: '₹50,000',
            lotSize: '150 shares/lots',
            issueDates: '12 Dec - 15 Dec 22',
            timeline: [
                { stage: 'Bidding starts', date: '12 Dec 2023', completed: true },
                { stage: 'Bidding ends', date: '15 Dec 2023', completed: true },
                { stage: 'Allotment finalization', date: '18 Dec 2023', completed: true },
                { stage: 'Refund initiation', date: '18 Dec 2023', completed: true },
                { stage: 'Demat transfer', date: '18 Dec 2023', completed: true },
                { stage: 'Listing date', date: '21 Dec 2023', completed: true }
            ],
            about: `Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur deleniti rem odio enim sit corporis galisum magna et sequi maxime. Aut incidunt adipisci ut fuga necessitatibus aut inventore enim. Et atque autem sed tempora omnis qui corrupti explicabo sit quia reprehenderit nam esse dolorem qui delectus odio ea temporibus ratione. Et voluptates autem totam consequuntur non doloribus omnis non repellendus harum.

Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur deleniti rem odio enim sit corporis galisum et quisquam magni et sequi maxime. Aut incidunt adipisci ut fuga necessitatibus aut inventore enim. Et atque autem sed tempora omnis qui corrupti explicabo sit quia reprehenderit nam esse dolorem qui delectus odio ea temporibus ratione. Et voluptates autem totam consequuntur non doloribus omnis non repellendus harum. Lorem ipsum dolor sit amet.`
        }
    }
];
