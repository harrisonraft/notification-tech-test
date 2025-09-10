import React from "react";
import { Notification } from "../types/Notification";

const exampleNotifications: Array<Notification> = [
    { title: "Welcome!", description: "Thanks for joining our platform. Get started by exploring the dashboard." },
    { title: "New Message", description: "You have received a new message from Sarah Johnson." },
    { title: "System Update", description: "A system update will be performed tonight at 2:00 AM EST." },
    { title: "Payment Successful", description: "Your payment of $29.99 has been processed successfully." },
    { title: "Password Expiring", description: "Your password will expire in 3 days. Please update it in your settings." },
    { title: "File Upload Complete", description: "Your document 'quarterly-report.pdf' has been uploaded successfully." }
]

const getRandomNotification = (): Notification => {
    const randomIndex = Math.floor(Math.random() * exampleNotifications.length);
    return exampleNotifications[randomIndex];
}

export const RandomNotificationCreator = () => {
    const handleSendNotification = () => {
        const notification = getRandomNotification();

        // TODO: Create notification via NotificationService
    }

    return (
        <div style={{ marginBottom: '20px' }}>
            <button onClick={handleSendNotification}>
                Send Random Notification
            </button>
        </div>
    )
}
