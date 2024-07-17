// if minutes greater than 59 then show in hours if hours greater than 24 then show days if days greater than 6 than snow week ago if week>4 then show month ago if month>12 then show year ago if year>1 then show years ago

export const dateTimeFormat = (date) => {
  const now = new Date();
  const diffTime = Math.floor((now - new Date(date)) / 60000);

  const diffDays = Math.floor(diffTime / (60 * 24));

  const diffHours = Math.floor(diffTime / 60);

  const diffMonths = Math.floor(diffTime / (30 * 24 * 60));

  const diffYears = Math.floor(diffTime / (60 * 24 * 30 * 12));

  if (diffYears > 1) {
    return `${diffYears} years ago`;
  }

  if (diffMonths >= 12) {
    return `year ago`;
  }

  if (diffMonths >= 1) {
    return `${diffMonths} months ago`;
  }

  if (diffDays > 6) {
    return `${Math.floor(diffDays / 7)} weeks ago`;
  }

  if (diffDays > 1 || diffHours > 24) {
    return `${diffDays} days ago`;
  }

  if (diffHours > 24) {
    return `${Math.floor(diffHours / 24)} days ago`;
  }

  if (diffHours > 1 || diffTime > 59) {
    return `${diffHours} hours ago`;
  }

  if (diffTime > 0) {
    return `${diffTime} minutes ago`;
  }

  return `Now`;
};
