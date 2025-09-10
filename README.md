# Frontend Engineer Technical Assessment

This is a technical assessment focused on building a notification system. The assessment is designed to be completed in approximately 45-60 minutes.

## Getting Started

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Begin implementing the notification system according to the requirements below

## Requirements

### Step 1: Core Notification System

Build a notification system with the following features:

**Notification API Requirements:**
- Create a notification API that can send/create notifications
- Support removing existing notifications
- Component should display a maximum of 3 notifications at a time

**UI Component Requirements:**
- Create a component that receives and displays notifications
- Each notification should have a dismiss button for manual removal
- Don't worry about styling - focus on functionality

**Integration:**
- The notification component should be usable in an app shell

## Expected Flow

```
[Button Click, in app.tsx]
          │
          ▼
┌──────────────────────┐
│  NotificationService │ ◄─── API to create notification
│                      │
│  • Manages queue     │ ◄─── API to dismiss notification  
│  • Max 3 visible     │
│                      │
└──────────┬───────────┘
           │ Notifies with changes to items that should be displayed
           │ (either when new item ready to display, or item dismissed)
           ▼
┌──────────────────────┐
│ NotificationRenderer │
│                      │
│ • Displays up to 3   │
│ • Shows dismiss btn  │
└──────────────────────┘
```

## Technical Constraints

✅ **Allowed:**
- Utility libraries (lodash, rxjs, etc.)
- AI assistance for specific implementation details

❌ **Not Allowed:**
- State management libraries (Redux, MobX, etc.)
- Full AI-generated workflows or agentic tools

## Extra steps, discuss if time allows

### Extend the notification system to support:
- Auto-dismiss notifications on a timer
- Auto-dismiss notifications when a promise resolves

### Implement support for different notification types:
- **Info**: Standard notification
- **Image**: Accepts an image URL and displays it in the notification
- **Error**: Displays with a red background (or error styling)
