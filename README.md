# Video Gallery App

A modern video sharing platform built with Next.js 15, featuring user authentication, video uploads, and a responsive gallery interface.

## 🚀 Features

- **User Authentication**: Secure login/register with NextAuth.js
- **Video Upload**: Drag-and-drop video uploads with ImageKit integration
- **Video Gallery**: Responsive grid layout displaying uploaded videos
- **Social Login**: Google, GitHub, and Discord authentication
- **Real-time Updates**: Automatic gallery refresh after uploads
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose
- **File Storage**: ImageKit
- **Password Hashing**: bcryptjs
- **Development**: ESLint, Turbopack

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB database
- ImageKit account
- Google/GitHub/Discord OAuth apps (for social login)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd my-app
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Set up environment variables
Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# NextAuth
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# ImageKit
NEXT_PUBLIC_PUBLIC_KEY=your_imagekit_public_key
NEXT_PUBLIC_URL_ENDPOINT=your_imagekit_url_endpoint

# OAuth Providers (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret
```

### 4. Run the development server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📁 Project Structure

```
my-app/
├── app/                    # Next.js 13+ app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── video/         # Video management endpoints
│   ├── components/        # Reusable UI components
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   └── page.tsx          # Homepage
├── lib/                   # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── api-client.ts     # API client utilities
│   └── db.ts             # Database connection
├── models/               # Mongoose models
│   ├── user.ts           # User schema
│   └── video.ts          # Video schema
└── public/               # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Usage

### For Users
1. **Register/Login**: Create an account or sign in with social providers
2. **Upload Videos**: Click "Choose File" and select a video (max 100MB)
3. **Submit**: Click "Submit" to upload your video
4. **Browse**: View all uploaded videos in the gallery

### For Developers
- The app uses server-side rendering for the homepage
- Client-side authentication with NextAuth.js
- File uploads handled by ImageKit with progress tracking
- MongoDB for data persistence with Mongoose ODM

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes
- File type validation
- File size limits

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

---

Built with ❤️ using Next.js and modern web technologies.
