# Password Generator

A modern, customizable password generator built with React and Vite that helps users create secure, random passwords with various options.

## Overview

This is a web-based rabdom password generator application that provides an intuitive user interface for creating strong, random passwords. The application offers real-time password generation with customizable parameters including length, numbers, and special characters. Built with React 19 and styled with Tailwind CSS, it provides a responsive and modern user experience.

## Purpose

The primary purpose of this application is to:

- **Generate secure passwords**: Create random, strong passwords to enhance security across various accounts and services
- **Customization**: Allow users to customize password characteristics based on specific requirements (e.g., length, character types)
- **User-friendly interface**: Provide an easy-to-use interface with instant feedback
- **Quick access**: Enable users to quickly copy generated passwords for immediate use

## Features

- 🔐 **Random Password Generation**: Generates cryptographically random passwords
- 📏 **Adjustable Length**: Customize password length from 8 to 36 characters using a range slider
- 🔢 **Numbers Toggle**: Option to include/exclude numeric characters (0-9)
- ✨ **Special Characters Toggle**: Option to include/exclude special characters (!@#$%^&\*()\_+)
- 📋 **Copy to Clipboard**: One-click copy functionality for generated passwords
- 🎨 **Modern UI**: Clean, dark-themed interface built with Tailwind CSS
- ⚡ **Real-time Updates**: Password automatically regenerates when options change
- 📱 **Responsive Design**: Works seamlessly across different screen sizes

## Tech Stack

- **React 19**: Frontend framework for building the user interface
- **Vite**: Next-generation frontend build tool for fast development
- **Tailwind CSS 4**: Utility-first CSS framework for styling
- **JavaScript (ES6+)**: Modern JavaScript with hooks and functional components

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository** (if applicable):

```bash
git clone <repository-url>
cd passwordGenerator
```

2. **Install dependencies**:

```bash
npm install
```

3. **Run the development server**:

```bash
npm run dev
```

4. **Open in browser**:
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Execution Flow

### Application Architecture

1. **Component Initialization**

   - App component mounts with default state values
   - Initial password length: 8 characters
   - Numbers allowed: enabled by default
   - Special characters allowed: enabled by default

2. **Password Generation Logic**

   ```
   Start
     ↓
   Initialize character set (a-z, A-Z)
     ↓
   Check if numbers are allowed → Add digits (0-9)
     ↓
   Check if special chars are allowed → Add special characters (!@#$%^&*()_+)
     ↓
   Loop from 0 to password length:
     - Generate random index
     - Select character at random index
     - Append to password string
     ↓
   Update password state
     ↓
   Display to user
   ```

3. **React Hooks Flow**

   - **useState**: Manages state for length, numberAllowed, characterAllowed, and password
   - **useCallback**: Memoizes the `generatePassword` function to optimize performance
   - **useEffect**: Triggers password regeneration whenever dependencies change (length, numberAllowed, characterAllowed)

4. **User Interaction Flow**
   ```
   User adjusts settings (length slider or checkboxes)
     ↓
   State updates (setLength, setNumberAllowed, setCharacterAllowed)
     ↓
   useEffect detects dependency change
     ↓
   generatePassword() is called
     ↓
   New password is generated and displayed
     ↓
   User clicks "copy" button
     ↓
   Password is copied to clipboard (ready to use)
   ```

## Usage

1. **Adjust Password Length**: Use the range slider to set desired password length (8-36 characters)
2. **Toggle Numbers**: Check/uncheck the "Numbers" checkbox to include or exclude numeric characters
3. **Toggle Special Characters**: Check/uncheck the "Characters" checkbox to include or exclude special symbols
4. **Copy Password**: Click the "copy" button to copy the generated password to your clipboard
5. **Automatic Generation**: The password regenerates automatically whenever you change any setting

## Project Structure

```
passwordGenerator/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Component-specific styles
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles
│   └── assets/          # Static assets (images, icons)
├── public/              # Public assets
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation

```

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

