# KYC Bharat

A simple React app for digital KYC onboarding, including document upload and face scan (liveness check).

## Features

- Document upload from your device
- Face scan using webcam (liveness check)
- Simple, modern UI
- Step-by-step onboarding flow

## Getting Started

### Prerequisites

- Node.js (v14 or above)
- npm

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/Makbook12/KYC-Bharat.git
   cd KYC-Bharat
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  components/
    DocumentUploadScreen.js
    FaceScanScreen.js
    KYCSelectionScreen.js
    OnboardingScreen.js
    SuccessScreen.js
  App.js
  index.js
  styles.css
public/
  index.html
```

## License

This project is licensed under the MIT License.
