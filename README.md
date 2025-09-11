# Frontend Engineer Technical Assessment

This is a technical assessment focused on building a notification system. The assessment is designed to be completed in approximately 45-60 minutes.

## Getting Started

1. Install dependencies: `npm install`
    * This requires node 20.19+, or 22.12+
2. Start the development server: `npm run dev`
3. Begin implementing the notification system according to the requirements below

## Requirements

### Step 1: Core Notification System

We need a notification system to allow us to display notifications to users. This system should support being used from both
components in the UI, and from non-UI code (services, utilities, etc.). This means that we need a JavaScript-first API, instead
of a component only solution.

**Core requirements:**

**Notification API Requirements:**
- Create a notification API that can send/create notifications
- Support removing notifications

**UI Requirements:**
- Create a component that receives and displays notifications
- Each notification should have a dismiss button for manual removal
- Limit the number of visible notifications to 3 at any time
- Don't worry about styling - focus on functionality

**Integration:**
- Place the notification renderer component inside app.tsx

## Expected Flow

```
[Button Click, in components/RandomNotificationCreator.tsx]
          │
          ▼
┌──────────────────────┐
│   NotificationAPI    │ ◄─── API to create notification 
│                      │ ◄─── API to dismiss notification
└──────────┬───────────┘
           │ Notifies with changes to items that should be displayed
           │ (either when new item ready to display, or item dismissed)
           ▼
┌──────────────────────┐
│ NotificationRenderer │
│                      │
│ • Displays up to 3   │
└──────────────────────┘
```

## Technical Constraints

✅ **Allowed:**
- Utility libraries (lodash, rxjs, etc.)
- AI assistance for specific implementation details, or copilot-style IDE integration

❌ **Not Allowed:**
- State management libraries (Redux, MobX, etc.)
- Full AI-generated workflows or agentic tools
