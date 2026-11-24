const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const now = new Date();

const startOfToday = new Date(now);
startOfToday.setUTCHours(0, 0, 0, 0);

const startOf1YearAgo = new Date(now);
startOf1YearAgo.setUTCFullYear(startOf1YearAgo.getUTCFullYear() - 1);

export const resolveTime = (time) => {
  const parsed = new Date(time);
  if (parsed >= startOfToday) {
    return `Today @ ${convert(parsed)}`;
  } else if (parsed > startOf1YearAgo) {
    return `${months[parsed.getUTCMonth()]} ${parsed.getUTCDate()} ` +
            `@ ${convert(parsed)}`;
  } else {
    return 'More than a year ago';
  }
};

const convert = (parsed) => {
  const hours = parsed.getUTCHours();
  const minutes = parsed.getUTCMinutes();
  if (hours > 12) {
    return `${hours - 12}:${minutes}pm`;
  } else if (hours === 12) {
    return `${hours}:${minutes}pm`;
  } else {
    return `${hours}:${minutes}am`;
  }
};
