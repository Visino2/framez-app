# 📱 Framez - Social Media Mobile App

A fully functional mobile social application built with React Native (Expo), featuring user authentication and post sharing capabilities.

## 🚀 Features

- ✅ User authentication (Sign up, Login, Logout)
- ✅ Persistent sessions (stay logged in)
- ✅ Create posts with text and images
- ✅ Real-time feed of all posts
- ✅ User profile with personal posts
- ✅ Delete your own posts
- ✅ Responsive and clean UI design
- ✅ Runs on Android and iOS via Expo Go

## 🛠️ Tech Stack

- **Framework**: React Native (Expo)
- **State Management**: Zustand
- **Backend**: Local storage with expo-secure-store (originally planned for Convex)
- **Navigation**: React Navigation
- **Image Handling**: expo-image-picker
- **Language**: TypeScript

## 📦 Installation

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Expo Go app on your mobile device

### Setup Steps

1. **Clone the repository**
```bash
git clone Visino2/framez-app
cd framez
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Run on your device**
- Download Expo Go from App Store (iOS) or Google Play (Android)
- Scan the QR code shown in your terminal or browser
- The app will load on your device

## 📱 Usage

### Demo Credentials
For quick testing, you can use:
- **Email**: demo@framez.app
- **Password**: demo123

Or create your own account by clicking "Sign Up"

### Features Walkthrough

1. **Authentication**
   - Sign up with email, password, and name
   - Login with existing credentials
   - Sessions persist across app restarts

2. **Create Posts**
   - Tap the "+ Create" button on the Feed screen
   - Add text content (up to 500 characters)
   - Optionally add an image from your gallery
   - Tap "Post" to share

3. **View Feed**
   - See all posts from all users
   - Pull down to refresh
   - Posts show author name, avatar, timestamp, and content

4. **Profile**
   - View your profile information
   - See your post count
   - Browse all your posts
   - Delete posts by tapping the × button

5. **Logout**
   - Tap "Logout" on the Profile screen
   - Confirm to log out

## 🏗️ Project Structure

```
framez-app/
├── src/
│   ├── components/
│   │   ├── PostCard.tsx          # Post display component
│   │   └── CreatePostModal.tsx   # Modal for creating posts
│   ├── screens/
│   │   ├── LoginScreen.tsx       # Authentication screen
│   │   ├── FeedScreen.tsx        # Main feed display
│   │   └── ProfileScreen.tsx     # User profile & posts
│   ├── store/
│   │   ├── authStore.ts          # Authentication state
│   │   └── postsStore.ts         # Posts state management
│   └── navigation/
│       └── AppNavigator.tsx      # Tab navigation setup
├── App.tsx                        # Root component
├── app.json                       # Expo configuration
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🎨 Design Inspiration

The UI design is inspired by Instagram, featuring:
- Clean, modern interface
- Card-based post layout
- Tab navigation
- Modal-based post creation
- Smooth animations and transitions

## 🔧 Configuration

### Customization

You can customize the app by modifying:

1. **Colors**: Update hex color codes in StyleSheet definitions
2. **Avatar Service**: Change the `ui-avatars.com` URL in authStore.ts
3. **Post Limits**: Modify character limits in CreatePostModal.tsx

### Environment Setup

No environment variables are required as the app uses local storage.

## 🚢 Deployment

### Appetize.io Hosting

1. Build your app:
```bash
npx expo export:web
```

2. Upload to [appetize.io](https://appetize.io/)

3. Follow Appetize's instructions for hosting

### Alternative: Expo Publishing

```bash
npx expo publish
```

## 🧪 Testing

The app has been tested on:
- ✅ iOS Simulator
- ✅ Android Emulator
- ✅ Real devices via Expo Go

### Test Scenarios
- User registration and login
- Session persistence
- Post creation with/without images
- Feed refresh
- Profile viewing
- Post deletion
- Logout flow

## 🐛 Troubleshooting

### Common Issues

**App won't load on Expo Go**
- Ensure your device and computer are on the same network
- Restart the Expo development server
- Clear Expo Go cache

**Images not uploading**
- Grant camera roll permissions when prompted
- Check that expo-image-picker is installed correctly

**Posts not appearing**
- Pull down on the feed to refresh
- Check that you're logged in
- Verify SecureStore is working

## 📝 Future Enhancements

Potential features for future versions:
- [ ] Post likes and comments
- [ ] Follow/unfollow users
- [ ] Image filters
- [ ] Push notifications
- [ ] Direct messaging
- [ ] Story feature
- [ ] Video posts
- [ ] Search functionality

## 👨‍💻 Development

### Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## 📄 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- Expo team for the amazing framework
- React Navigation for smooth navigation
- Zustand for simple state management

---

**Built with ❤️ using React Native and Expo**

For questions or issues, please open an issue on GitHub.
