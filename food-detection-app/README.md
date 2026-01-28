# Food Detection App - Setup Instructions

## Prerequisites
- Node.js installed
- Expo Go app on your mobile device (download from App Store or Play Store)
- Gemini API key from Google AI Studio (https://makersuite.google.com/app/apikey)

## Setup Steps

### 1. Configure API Key
Open the `.env` file and replace `your_api_key_here` with your actual Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 2. Install Additional Dependencies (if needed)
The project should have all dependencies installed. If you encounter issues, run:
```bash
npm install
```

### 3. Start the Development Server
```bash
npm start
```

### 4. Run on Your Device
After starting the server, you'll see a QR code in the terminal:
- **Android**: Scan with Expo Go app
- **iOS**: Scan with Camera app (will open in Expo Go)

Alternatively, press:
- `a` - Open on Android emulator/device
- `i` - Open on iOS simulator
- `w` - Open in web browser (limited functionality)

## Features
✅ Take photos with device camera
✅ Upload images from gallery
✅ AI-powered food detection using Gemini Vision
✅ Nutritional information display
✅ Ingredients list
✅ Calorie estimation
✅ Clean, modern dark-themed UI

## App Structure
```
food-detection-app/
├── src/
│   ├── navigation/      # Navigation setup
│   ├── screens/         # Home, Camera, Result screens
│   ├── services/        # Gemini API & Image picker
│   ├── utils/           # Image processing utilities
│   ├── types/           # TypeScript type definitions
│   └── styles/          # Theme and styling
├── .env                 # API key configuration
└── App.tsx             # Main app entry point
```

## Troubleshooting

### Camera not working
- Make sure you granted camera permissions when prompted
- Check if your device has a working camera

### Gallery not opening
- Grant photo library permissions when prompted
- Ensure you have photos in your gallery

### API errors
- Verify your Gemini API key is correct in `.env`
- Check your internet connection
- Ensure the API key has proper permissions

### Build errors
Try clearing cache and reinstalling:
```bash
npm start -- --clear
```

## Notes
- First launch will prompt for camera and photo library permissions
- Internet connection required for food detection (Gemini API)
- Works best with clear, well-lit photos of food
