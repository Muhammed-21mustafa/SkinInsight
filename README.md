# 🧴 Skin Analysis App

[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Gemini](https://img.shields.io/badge/Gemini_AI-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://aistudio.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A smart skin analysis application developed using **React Native** and **Expo**, integrated with **Google AI Studio (Gemini Pro Vision)**. It analyzes photos uploaded or taken by users to provide skin type estimation and personalized skincare recommendations.

---

## 📱 Features

### 🔍 Smart Visual Skin Analysis
*   **Advanced AI:** Detailed skin analysis from photos using the Google Gemini API.
*   **Detailed Findings:** Detection of visual signs such as shine, uneven skin tone, visible pores, and fine lines.
*   **Severity Levels:** Classification of each finding as *Mild*, *Moderate*, or *Severe*.
*   **Skin Type Estimation:** Determination of the dominant skin type based on analyzed data.

### 💡 Personalized Care Recommendations
*   **Areas to Focus On:** Priority care regions that your skin needs the most.
*   **Active Ingredient Suggestions:** Specific active ingredients (e.g., Salicylic Acid, Niacinamide) for your skin concerns and their purposes.
*   **Scientific Approach:** Logical guidance based on basic dermatology principles.

### 📤 Ease of Use and Sharing
*   **Social Sharing:** Share analysis results visually on social media or messaging apps with a single click.
*   **Responsive Design:** A modern and user-friendly interface that works flawlessly on both iOS and Android devices.
*   **Scroll Support:** Optimized view to easily examine long and detailed analysis results.

---

## 🛠️ Technologies and Libraries

*   **Core:** React Native & Expo
*   **Artificial Intelligence:** Google AI Studio (Gemini API)
*   **Media:** `expo-image-picker` (Taking photos and selecting from gallery)
*   **Sharing:** `react-native-view-shot` (Capturing screenshots) & `expo-sharing` (File sharing)
*   **Design:** Vanilla React Native StyleSheet (Custom premium design)

---

## 📦 Installation and Running

### Prerequisites
*   **Node.js** (v16 or higher)
*   **npm** or **yarn**
*   **Expo Go** app on your phone to test physically (available on App Store or Play Store)

### Step-by-Step Installation

1.  **Clone the Project:**
    ```bash
    git clone <repository-url>
    cd cilt-analizi-app
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Configure API Key:**
    *   Get a free API key from [Google AI Studio](https://aistudio.google.com/).
    *   Create a `.env` file in the project root directory.
    *   Add your API key to the `.env` file with the following variable name:
        ```env
        EXPO_PUBLIC_GOOGLE_AI_STUDIO_API_KEY=YOUR_API_KEY_HERE
        ```
    *   *Note: Since the `.env` file is in `.gitignore`, your key will not be uploaded to GitHub.*

4.  **Start the Application:**
    ```bash
    npx expo start
    ```

5.  **Test on Device:**
    *   You can test the application live by scanning the **QR code** displayed in the terminal with your phone's camera (iOS) or the Expo Go app (Android).

---

## ⚙️ Project Structure

```text
cilt-analizi-app/
├── .expo/                # Expo cache files
├── assets/               # App icons and images
├── App.js                # Main application component (All logic and design here)
├── config.js             # API key configuration (Ignored by Git)
├── app.json              # Expo configuration file
├── package.json          # Dependencies and scripts
└── README.md             # This file
```

---

## 🔒 Security and Privacy

*   **Data Security:** Uploaded photos are not stored permanently on any server; they are processed instantly for analysis only.
*   **API Security:** Your API key is hidden in the application's source code and protected by `.gitignore`.

---

## ⚠️ Important Medical Disclaimer

This application is for **educational and informational purposes only**. The analysis and recommendations provided by the application **do not constitute a medical diagnosis or treatment advice**. For serious skin problems or conditions requiring treatment, please consult a specialist **dermatologist**.

---

## 📄 License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) License.

---

## 🤝 Contributing

1.  Fork this repository.
2.  Create a new feature branch (`git checkout -b feature/amazing-feature`).
3.  Commit your changes (`git commit -m 'Add amazing feature'`).
4.  Push to the branch (`git push origin feature/amazing-feature`).
5.  Open a Pull Request.
