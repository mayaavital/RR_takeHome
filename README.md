# Product Documentation

I chose to implement a specialized pallet wrapping and validation workflow in order to support Dick's sporting good's unique routing guide requirements around distributing firearms. I know that Retail Ready does have a tool for creating custom workflows -- this is a reflection of what that might look like on the tablet/mobile side in the warehouse.

## Why is the Firearm packing workflow important:

Failure to comply with the firearm guidelines leads to high ticket chargeback fees:

— mixing firearms with other SKUs: up to $500 per pallet.

— missing or incorrect firearm label: $250–$500 per shipment.

— unsecured or improperly wrapped firearms: variable, $250 minimum.

## What are the Rules for Packing Fire arms?:

Firearms and ammunition must be packed on separate pallets from all other merchandise.

1)Each firearm carton must have a bright green 4”x4” firearm label applied on the upper right corner near the UCC-128 label.

2)The pallet itself must carry a matching placard (also bright green) on all four sides of the pallet load for DC personnel to identify it visually at receiving.

3)Firearm pallets must be fully shrink-wrapped with opaque black or dark stretch film, not the standard clear plastic wrap & a pallet top is required.

4)Each pallet must be banded or strapped securely using plastic strapping — metal banding is not permitted.

# Limitations & next steps

I planned to implement the front end with dummy data, then implement the backend with Flask and Rest endpoints. I got a little carried away with the frontend and ran out of time for implementing a backend database so sorry it's not as full stack as you might have wanted it to be.

My plan for Backend would've been:

A json file with data for a few fake orders and then a json file with all the steps in the workflow: carton packing rules, pallet rules, wrapping rules (assuming this is similar to how you pair the web creation tools & build the specific workflows)

then I would use various REST endpoints to get data from the backend and connect to the front end to display things like order ID, the instructions for each step, and perform qr and barcode validation. Then I would be able to use post/put to update status of the tasks and validation throughout the flow.

I also wanted to use an api for computer vision -- like openCV but again time constraints.

# Mobile App - React Native with Flask Backend

This project has been converted from a web application to a mobile application using React Native (Expo) and Flask.

## Project Structure

- `client/` - React Native mobile app (Expo)
- `server/` - Flask backend API

## Setup Instructions

### 1. Backend Setup -- I learned this on youtube video like a week ago so apologies if it breaks

```bash
cd server
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install flask flask-cors
python main.py
```

The server will run on `http://10.128.132.150:8080`

### 2. Mobile App Setup

```bash
cd client
npm install
```

### 3. Running the Mobile App

#### Option 1: Expo Go (Recommended for testing)

1. Install Expo Go app on your phone from App Store/Google Play
2. Run: `npx expo start`
3. Scan the QR code with your phone

## other options might not work with the expo-camera library

#### Option 2: iOS Simulator

```bash
npm run ios
```

#### Option 3: Android Emulator

```bash
npm run android
```

#### Option 4: Web (for development)

```bash
npm run web
```
