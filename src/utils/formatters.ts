export const formatFileSize = (sizeInKb: number): string => {
  if (sizeInKb < 1024) {
    return `${sizeInKb} KB`;
  }

  const sizeInMb = sizeInKb / 1024;
  if (sizeInMb < 1024) {
    return `${sizeInMb.toFixed(2)} MB`;
  }

  const sizeInGb = sizeInMb / 1024;
  return `${sizeInGb.toFixed(2)} GB`;
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.substring(0, maxLength)}...`;
};
