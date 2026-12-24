# Context-Aware Visual Privacy Assistant

## Project Overview
A simulated phone in the browser that will use real-time computer vision to detect shoulder
surfing and protect the sensitive parts of the screen.

**Status:** early front end. The phone, its home screen and opening an app work.
The apps themselves are still empty, and there is no camera or privacy protection yet.

## Prerequisites
* Node.js 22.13 or newer.

## How to Run
1. Open a terminal in the project directory.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the local server.
4. Open the localhost link it prints in Chrome or Edge.

Other commands: `npm run lint` checks the code, `npm run build` makes a production build.

## Repository Structure
* `src/components/` - the phone and its parts: status bar, home screen, app header and icons.
* `src/pages/` - the three phone apps.
* `src/images/` - the wallpaper and app icons.
* `src/App.css` - all styling.

## Build Plan
1. **Front end:** the phone, then the Bank, Messages and Privacy Assistant apps.
2. **Computer vision:** the camera and MediaPipe Face Landmarker.
3. **Defence logic:** deciding when someone is a threat, then the warning and the blur.
