
# SunoSuraksha 🛡️

### Your Voice-First Digital Scam Safety Assistant

SunoSuraksha is a voice-first web prototype designed to help people identify suspicious digital messages, calls, and payment requests.

It aims to make basic digital safety guidance accessible to elderly people, rural communities, small shop owners, and first-time smartphone users.

## Problem

Many people in India receive suspicious calls and messages involving fake KYC updates, OTP requests, fraudulent payment links, and urgent account warnings. Understanding these threats can be difficult, especially for people who are less comfortable with digital technology.

## Solution

SunoSuraksha allows users to describe a suspicious situation using their voice or text. It analyses the description using a rule-based risk assessment system and presents safety guidance.

## Core Features

- Voice input using browser speech recognition.
- Text input as an alternative.
- Multiple language options.
- Rule-based risk assessment.
- High, Medium, and Low risk indicators.
- Safety recommendations.
- Spoken guidance using browser text-to-speech.
- Example scam scenarios.
- Recent assessment history.

## Technology Stack

- React
- JavaScript
- Vite
- CSS
- Web Speech API
- Docker
- Nginx

## Run Locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Run with Docker

Requirements: Docker Desktop with Docker Compose.

```bash
docker compose up --build
```

Open:

http://localhost:3000

To stop:

```bash
docker compose down
```

## Privacy and Safety

- The prototype does not require banking credentials.
- Never enter or share OTPs, PINs, passwords, CVVs, or other sensitive financial information.
- Risk assessments are experimental and rule-based.
- SunoSuraksha cannot guarantee scam detection or replace official reporting channels.

## Limitations

Speech recognition and speech synthesis depend on browser and device support. Language availability and recognition accuracy may vary. The current prototype uses keyword-based rules rather than a trained AI scam detection model.

## Project Theme

Everyday Access for All

## Project Status

Working prototype developed for the Build for Bharat challenge.
