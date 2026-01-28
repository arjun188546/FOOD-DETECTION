# API Architecture & Data Flow

This document explains the API calls and technical architecture of the Food Detection App.

## 1. Current Architecture: Frontend-Only
Currently, the application follows a **Direct Client-to-API** architecture. This means the mobile app communicates directly with Google's servers.

```mermaid
graph LR
    User([User]) --> App[Mobile App / Expo]
    App -->|Local API| Camera[Device Camera/Gallery]
    App -->|Secure HTTPS| Gemini[Gemini 2.5 Flash API]
    Gemini -->|JSON Result| App
    App -->|Display| User
```

### API Call Breakdown
| Service | Type | Provider | Purpose |
| :--- | :--- | :--- | :--- |
| **Gemini Generative AI** | External (Network) | Google Cloud | Analyzes image and returns nutritional JSON data. |
| **Expo Image Picker** | Native (Local) | Expo SDK | Accesses device camera or photo library. |
| **Expo File System** | Native (Local) | Expo SDK | Reads image data to convert to Base64 (needed for Gemini). |

---

## 2. The Gemini API Implementation
The core API logic resides in [`src/services/geminiService.ts`](file:///d:/genyus/food-detection-app/src/services/geminiService.ts).

### Data Flow:
1. **Input:** The app converts a local image URI into a **Base64** string.
2. **Request:** A `POST` request is sent to `https://generativelanguage.googleapis.com/...` using the `@google/generative-ai` library.
3. **Payload:** Includes the User Prompt and the raw Image Data.
4. **Response:** Returns a typed JSON containing `foodName`, `calories`, `ingredients`, etc.

---

## 3. Future Architecture: Frontend + Backend (Recommended)
If you decide to scale the app to thousands of users, it is better to move the Gemini logic to a **Secondary Backend**.

```mermaid
graph TD
    App[Mobile App] -->|Upload Image| Server[Node.js/Python Backend]
    Server -->|Validation| DB[(Database)]
    Server -->|Secret Key| Gemini[Gemini API]
    Gemini --> Server
    Server -->|Processed Data| App
```

### Why use a Backend?
1. **Security:** Your `GEMINI_API_KEY` stays hidden on the server, not in the mobile app bundle.
2. **Cost Control:** You can add rate-limiting to prevent users from spamming the API and increasing your costs.
3. **Caching:** If multiple users scan the exact same "Big Mac" image, the backend can return a cached result instead of paying for a new Gemini scan.
4. **Data Persistence:** You can save user history to a database.

---

## Summary
*   **Currently:** The app is **serverless** and talks directly to Google Gemini from the **Frontend**.
*   **Best for:** Rapid prototyping, small groups (like your 3-user group), and simplicity.
*   **Next Step:** If security or high-volume scaling is a concern, implement a **Backend** to act as a bridge.
