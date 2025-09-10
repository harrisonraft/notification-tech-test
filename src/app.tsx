import React from "react";
import { RandomNotificationCreator } from "./components/RandomNotificationCreator";

export const App = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Notification System Test</h1>

            <RandomNotificationCreator />

            <div>
                <h2>Notifications</h2>
                {/* TODO: Add NotificationRenderer component here */}
            </div>
        </div>
    )
}
