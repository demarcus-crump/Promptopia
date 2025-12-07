'use client';

import { useState, useEffect, useCallback } from 'react';

interface XPData {
    totalXP: number;
    todayXP: number;
    streak: number;
    lastEnhancementDate: string | null;
    enhancementsToday: number;
}

const DEFAULT_XP_DATA: XPData = {
    totalXP: 0,
    todayXP: 0,
    streak: 0,
    lastEnhancementDate: null,
    enhancementsToday: 0,
};

export function useXP() {
    const [xpData, setXPData] = useState<XPData>(DEFAULT_XP_DATA);
    const [showNotification, setShowNotification] = useState(false);
    const [lastAwardedXP, setLastAwardedXP] = useState(0);

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('promptopia-xp');
        if (saved) {
            try {
                const parsed = JSON.parse(saved) as XPData;
                const today = new Date().toDateString();

                // Reset daily stats if it's a new day
                if (parsed.lastEnhancementDate !== today) {
                    // Check if streak should continue (was yesterday)
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    const wasYesterday = parsed.lastEnhancementDate === yesterday.toDateString();

                    setXPData({
                        ...parsed,
                        todayXP: 0,
                        enhancementsToday: 0,
                        streak: wasYesterday ? parsed.streak : 0,
                    });
                } else {
                    setXPData(parsed);
                }
            } catch {
                // ignore parse errors
            }
        }
    }, []);

    // Save to localStorage when XP changes
    useEffect(() => {
        if (xpData.totalXP > 0) {
            localStorage.setItem('promptopia-xp', JSON.stringify(xpData));
        }
    }, [xpData]);

    const awardXP = useCallback((amount: number = 25) => {
        const today = new Date().toDateString();

        setXPData(prev => {
            // Check if this is first enhancement today
            const isNewDay = prev.lastEnhancementDate !== today;
            const newStreak = isNewDay ? prev.streak + 1 : prev.streak;

            // Streak bonus: 5 XP per day of streak
            const streakBonus = newStreak > 1 ? (newStreak - 1) * 5 : 0;
            const totalAwarded = amount + streakBonus;

            setLastAwardedXP(totalAwarded);
            setShowNotification(true);

            // Hide notification after 3 seconds
            setTimeout(() => setShowNotification(false), 3000);

            return {
                totalXP: prev.totalXP + totalAwarded,
                todayXP: (isNewDay ? 0 : prev.todayXP) + totalAwarded,
                streak: newStreak,
                lastEnhancementDate: today,
                enhancementsToday: (isNewDay ? 0 : prev.enhancementsToday) + 1,
            };
        });
    }, []);

    const getLevel = useCallback(() => {
        // Simple leveling: every 100 XP = 1 level
        return Math.floor(xpData.totalXP / 100) + 1;
    }, [xpData.totalXP]);

    const getProgressToNextLevel = useCallback(() => {
        return xpData.totalXP % 100;
    }, [xpData.totalXP]);

    return {
        xpData,
        awardXP,
        showNotification,
        lastAwardedXP,
        getLevel,
        getProgressToNextLevel,
    };
}


// Types for component
export interface XPNotificationProps {
    show: boolean;
    amount: number;
    streak: number;
}

export interface XPDisplayProps {
    totalXP: number;
    level: number;
    progress: number;
    todayXP: number;
    streak: number;
}
