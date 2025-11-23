# SomaliAI Gen

A next-generation AI image generation platform built for the Somali community, powered by Google's Gemini 2.5 Flash model.

## Features

- **Text-to-Image Generation**: Create stunning visuals from text prompts.
- **Local Focus**: Optimized for Somali cultural themes and landscapes.
- **Modern UI**: Beautiful, responsive interface with Dark Mode support.
- **Gallery**: Explore community-generated artwork.
- **Bilingual Support**: (Planned) Support for Somali and English prompts.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI Model**: Google Gemini 2.5 Flash
- **Icons**: Lucide React

## Run Locally

**Prerequisites:** Node.js (v18+)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory and add your API key:
   ```env
   API_KEY=your_gemini_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

This project is optimized for deployment on Vercel, Netlify, or any static hosting service.

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder.
   *Note: Make sure to set the `API_KEY` environment variable in your deployment settings.*

