import { useEffect, useRef } from "react";
import { useStore } from "@nanostores/react";
import { vehicleStore } from "../stores/vehicleStore";

const MILESTONES = [50, 60, 70, 80, 90, 100];

/**
 * NotificationManager
 * 
 * Monitors vehicle battery level while charging and sends browser notifications
 * at specific milestones (50%, 60%, 70%, 80%, 90%, 100%).
 */
export default function NotificationManager() {
    const {
        battery_level,
        charging_status,
        vin,
        customizedVehicleName,
        marketingName,
        target_soc,
        remaining_charging_time
    } = useStore(vehicleStore);

    // Track notified levels to avoid duplicate notifications within the same charging session
    const lastNotifiedMilestone = useRef(-1);
    const wasCharging = useRef(false);
    const lastVin = useRef(vin);

    // Reset state when car (VIN) changes - handled in useEffect to avoid mutations during render
    useEffect(() => {
        if (vin !== lastVin.current) {
            console.log(`[Notification] Vehicle changed to ${vin}. Resetting state.`);
            lastNotifiedMilestone.current = -1;
            wasCharging.current = false;
            lastVin.current = vin;
        }
    }, [vin]);

    // Use customizedVehicleName if available, fallback to marketingName, then VIN
    const vehicleDisplayName = customizedVehicleName || marketingName || vin || "Vehicle";

    // Request permission on mount
    useEffect(() => {
        if (typeof window === "undefined" || !("Notification" in window)) return;

        if (Notification.permission === "default") {
            // Small delay to ensure it doesn't pop up immediately on first load
            // and potentially gets blocked by some browsers' aggressive anti-spam
            const timer = setTimeout(() => {
                Notification.requestPermission();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        if (typeof window === "undefined" || !vin || battery_level === null) return;

        // Normalize charging status (can be boolean or numeric 1=Charging)
        const isCharging = charging_status === 1 || charging_status === true;
        const currentLevel = Math.floor(Number(battery_level));

        // Milestones including the target SOC if it exists
        const dynamicMilestones = [...MILESTONES];
        if (target_soc && target_soc > 0 && !dynamicMilestones.includes(target_soc)) {
            dynamicMilestones.push(target_soc);
            dynamicMilestones.sort((a, b) => a - b);
        }

        // If we just started charging, initialize to the current milestone to prevent
        // immediate notifications for levels already reached (e.g. plug in at 75% -> no 70% alert).
        if (isCharging && !wasCharging.current) {
            const initialMilestone = [...dynamicMilestones].reverse().find(m => currentLevel >= m);
            lastNotifiedMilestone.current = initialMilestone !== undefined ? initialMilestone : -1;
            console.log(`[Notification] Charging started at ${currentLevel}%. Initial milestone: ${lastNotifiedMilestone.current}`);
        }

        // If we stopped charging, reset so we can notify again next session
        if (!isCharging && wasCharging.current) {
            console.log(`[Notification] Charging stopped for ${vin}.`);
            lastNotifiedMilestone.current = -1;
        }

        wasCharging.current = isCharging;

        // Only notify while charging
        if (!isCharging) return;

        // Find the highest milestone we have reached
        const reachedMilestone = [...dynamicMilestones].reverse().find(m => currentLevel >= m);

        if (reachedMilestone !== undefined && reachedMilestone > lastNotifiedMilestone.current) {
            sendNotification(reachedMilestone, vehicleDisplayName);
            lastNotifiedMilestone.current = reachedMilestone;
        }
    }, [battery_level, charging_status, vin, vehicleDisplayName, target_soc]);

    const formatTime = (mins) => {
        if (!mins || mins <= 0) return "";
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        if (h > 0) return `${h}h ${m}m remaining`;
        return `${m}m remaining`;
    };

    const sendNotification = (level, name) => {
        if (typeof window === "undefined" || !("Notification" in window)) return;

        if (Notification.permission === "granted") {
            const timeStr = formatTime(remaining_charging_time);
            const targetStr = target_soc ? ` (target ${target_soc}%)` : "";
            const isTargetReached = target_soc && level >= target_soc;

            let title = `🔋 Battery ${name}: ${level}%`;
            let body = `Vehicle is charging and has reached ${level}%${targetStr}.`;

            if (isTargetReached) {
                title = `✅ ${name}: Target SOC reached!`;
                body = `Battery reached ${level}% (target ${target_soc}%). ${timeStr ? "Finalizing..." : "Ready to go."}`;
            } else if (timeStr) {
                body += ` Estimated ${timeStr} completion.`;
            }

            console.log(`[Notification] Sending: ${title}`);

            const options = {
                body: body,
                icon: "/favicon.ico",
                badge: "/favicon.ico",
                tag: `battery-notification-${vin}`, // Use same tag to replace old notifications
                renotify: true
            };

            try {
                new Notification(title, options);
            } catch (err) {
                console.warn("Failed to send notification:", err);
            }
        }
    };

    return null; // Headless component
}
