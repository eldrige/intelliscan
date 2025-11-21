# BreastScan AI

A modern medical breast imaging analysis platform built with Next.js 14, featuring AI-powered scan analysis, patient management, and comprehensive reporting.

## Features

- 🔐 **Secure Authentication** - NextAuth.js with credentials provider
- 📊 **Dashboard** - Overview of patients, scans, and pending reviews
- 👥 **Patient Management** - Complete patient directory with search functionality
- 🔬 **AI Scan Analysis** - Upload and analyze ultrasound images with AI
- 📋 **Detailed Reports** - Comprehensive analysis results with lesion characteristics, anatomical observations, and vascular assessment
- 🎨 **Beautiful UI** - Pink/rose themed, fully responsive design
- ⚡ **Performance** - Server-side rendering with React Suspense
- 🛡️ **Type Safety** - Full TypeScript support with Zod validation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: Zustand / React Context
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd scanner
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Update `.env.local` with your configuration:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

- **Email**: admin@breastscan.ai
- **Password**: admin123

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/             # Login page
│   ├── dashboard/         # Main dashboard
│   ├── patients/[id]/     # Patient detail pages
│   │   ├── scan/          # Scan upload page
│   │   └── results/       # Analysis results page
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── dashboard/         # Dashboard-specific components
│   ├── patient/           # Patient-related components
│   ├── scan/              # Scan upload components
│   └── results/           # Results display components
├── lib/                   # Utility functions and configs
│   ├── api.ts             # API client functions
│   ├── auth.ts            # NextAuth configuration
│   ├── types.ts           # TypeScript interfaces
│   ├── utils.ts           # Helper functions
│   └── mockData.ts        # Mock data for development
└── hooks/                 # Custom React hooks
```

## Pages & Routes

- `/login` - Authentication page
- `/dashboard` - Main dashboard with stats and patient directory
- `/patients/[id]` - Patient detail page with scan history
- `/patients/[id]/scan` - Upload new scan page
- `/patients/[id]/results/[scanId]` - Analysis results page

## Color Theme

- **Primary**: Pink-500 (#ec4899), Rose-500 (#f43f5e)
- **Background**: Gradient from pink-50 via white to rose-50
- **Cards**: White/80 with backdrop-blur-xl and border-pink-100
- **Shadows**: shadow-pink-200/50

## API Integration

The application expects scan analysis responses in the following format:

```json
{
  "prediction": "Benign" | "Malignant",
  "confidence": 0.0-1.0,
  "message": "Analysis complete message",
  "mask_url": "/path/to/mask.png",
  "masked_image_url": "/path/to/masked.png",
  "detailed_analysis": {
    "lesion_characteristics": "string",
    "anatomical_observations": "string",
    "vascular_assessment": "string",
    "notable_findings": ["string array"],
    "summary": "string"
  }
}
```

## Development

### Mock Data

The application includes mock data for development:
- 10 sample patients with varying scan histories
- Sample analysis results for testing

Mock data is located in `src/lib/mockData.ts`.

### Building for Production

```bash
pnpm build
pnpm start
```

## Security Notes

- This is a demo application. In production:
  - Use strong NEXTAUTH_SECRET
  - Implement proper password hashing
  - Add rate limiting
  - Use HTTPS
  - Implement proper HIPAA compliance measures
  - Add input sanitization
  - Implement proper file upload validation

## License

This project is for demonstration purposes.
