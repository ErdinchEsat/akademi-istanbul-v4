/**
 * Avatar utility functions
 * DRY principle - reusable avatar logic
 */

/**
 * Get initials from name
 * @param name - User's name
 * @returns First letter uppercase or 'A' as fallback
 */
export const getInitials = (name?: string): string => {
    if (!name || name.trim().length === 0) return 'A';
    return name.charAt(0).toUpperCase();
};

/**
 * Get avatar background color based on name
 * Consistent color for same name
 * @param name - User's name
 * @returns Tailwind color class
 */
export const getAvatarColor = (name?: string): string => {
    const colors = ['bg-indigo-100', 'bg-purple-100', 'bg-pink-100', 'bg-blue-100', 'bg-green-100'];

    if (!name) return colors[0];

    const charCode = name.charCodeAt(0);
    const index = charCode % colors.length;
    return colors[index];
};

/**
 * Get avatar text color based on background
 * @param name - User's name
 * @returns Tailwind text color class
 */
export const getAvatarTextColor = (name?: string): string => {
    const colors = ['text-indigo-600', 'text-purple-600', 'text-pink-600', 'text-blue-600', 'text-green-600'];

    if (!name) return colors[0];

    const charCode = name.charCodeAt(0);
    const index = charCode % colors.length;
    return colors[index];
};
