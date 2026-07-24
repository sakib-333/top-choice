import dayjs from 'dayjs';

export function formatTime(timestamp: number): string  {
    return dayjs(timestamp).format('DD MMM YYYY, hh:mm:ss A')
}