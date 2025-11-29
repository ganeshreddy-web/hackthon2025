export const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const formatFeedback = (feedback: string): string => {
    return feedback.trim().replace(/\s+/g, ' ');
};

export const formatProjectTitle = (title: string): string => {
    return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
};