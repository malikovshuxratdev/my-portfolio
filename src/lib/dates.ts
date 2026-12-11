/** Months between two YYYY-MM strings, inclusive of the start month. */
export function monthsBetween(start: string, end: string | null): number {
    const [sy, sm] = start.split('-').map(Number);
    const endDate = end ? end.split('-').map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1];
    const [ey, em] = endDate;
    return (ey - sy) * 12 + (em - sm) + 1;
}

// Browsers ship no Uzbek month names in Intl and print "2025 M02" instead, so spell them out.
const UZ_MONTHS = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

export function formatMonth(ym: string, locale: string): string {
    const [y, m] = ym.split('-').map(Number);
    if (locale.startsWith('uz')) return `${UZ_MONTHS[m - 1]} ${y}`;
    return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(y, m - 1, 1));
}
