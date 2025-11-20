# IPO Application

A modern, responsive React application for browsing and viewing IPO (Initial Public Offering) listings with detailed information.

## Features

- **IPO List Page**: Browse all available IPOs with key information in a clean table format
- **IPO Details Page**: View comprehensive details including timeline and company information
- **Responsive Design**: Fully functional on desktop, tablet, and mobile devices
- **Modern UI**: Clean design using Sora font family with smooth animations

## Tech Stack

- **React 18** - UI framework
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and development server
- **CSS3** - Styling with CSS Grid and Flexbox

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── IPOCard.jsx     # IPO card component for list view
│   └── IPOCard.css
├── pages/              # Page components
│   ├── IPOListPage.jsx # Main listing page
│   ├── IPOListPage.css
│   ├── IPODetailsPage.jsx # Individual IPO details
│   └── IPODetailsPage.css
├── data/
│   └── ipoData.js      # Mock IPO data
├── App.jsx             # Main app component with routing
├── App.css
├── main.jsx           # Application entry point
└── index.css          # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## Key Features Implemented

### 1. IPO List Page
- Table header with column labels
- IPO cards displaying:
  - Company logo and name
  - Issue dates
  - Issue size
  - Price range
  - Minimum investment and lot size
- Click on any card to view details

### 2. IPO Details Page
- Breadcrumb navigation (Home > Market watch)
- Back button for easy navigation
- Download button for IPO documents
- Company header with logo
- Comprehensive IPO details grid:
  - Issue size and price range
  - Minimum amount and lot size
  - Issue dates and listing information
  - Listing gains
- Visual timeline showing IPO stages with progress indicators
- About the company section

### 3. Responsive Design
- **Desktop (>968px)**: Multi-column grid layout
- **Tablet (768px-968px)**: 2-column details grid, vertical timeline
- **Mobile (<768px)**: Single column layout, stacked components

## Design Decisions

- **Font**: Sora font family from Google Fonts for modern, clean typography
- **Colors**: Professional color palette using CSS variables for easy theming
- **Layout**: CSS Grid and Flexbox for responsive, flexible layouts
- **Animations**: Subtle hover effects and transitions for better UX
- **Icons**: SVG icons for scalability and customization

## Data Structure

The application uses a mock data structure in `src/data/ipoData.js` with the following fields:
- Basic IPO information (name, logo, dates, pricing)
- Detailed information (timeline, company description)
- Status tracking (Listed/Upcoming)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Integration with real IPO API
- User authentication and watchlist
- Advanced filtering and search
- IPO comparison feature
- Real-time updates

## Author

Developed as part of a frontend development assignment.

## License

This project is created for educational and interview purposes.
