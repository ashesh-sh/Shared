import moment from 'moment';

export const formatDateToYYYYMMDDWithTime = (inputDate: string): string => {
  const parsedDate = new Date(inputDate);
  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, '0'); // Adding 1 because months are zero-based
  const day = String(parsedDate.getDate()).padStart(2, '0');
  const hours = String(parsedDate.getHours()).padStart(2, '0');
  const minutes = String(parsedDate.getMinutes()).padStart(2, '0');
  const seconds = String(parsedDate.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const isOlderThanThreshold = (inputDate: Date | string, thresholdMinutes: number) => {
  const now = moment();
  const inputMoment = moment(inputDate);
  const diffInMinutes = now.diff(inputMoment, 'minutes');
  return thresholdMinutes >= diffInMinutes;
};

export const generateTimestamp = (minute: number): number => {
  const now = new Date();
  const tenMinutesLater = new Date(now.getTime() + minute * 60 * 1000);
  return tenMinutesLater.getTime();
};

export const generateCurrentTimestamp = (): number => new Date().getTime();
