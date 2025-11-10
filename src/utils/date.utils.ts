import { DATE_FORMATS } from '../constants/app.constants';

export const formatDateToDDMMYYYY = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export const formatDateToYYYYMMDD = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
};

export const formatDateTime = (date: Date): string => {
  const formattedDate = formatDateToDDMMYYYY(date);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${formattedDate} ${hours}:${minutes}:${seconds}`;
};

export const parseDate = (dateString: string): Date => {
  return new Date(dateString);
};

export const isValidDate = (date: Date): boolean => {
  return date instanceof Date && !isNaN(date.getTime());
};

export const getCurrentDate = (): string => {
  return formatDateToYYYYMMDD(new Date());
};

export const getCurrentDateTime = (): string => {
  return new Date().toISOString();
};

export const getDateRange = (days: number): { from: string; to: string } => {
  const to = new Date();
  const from = new Date();
  from.setDate(from.getDate() - days);
  
  return {
    from: formatDateToYYYYMMDD(from),
    to: formatDateToYYYYMMDD(to)
  };
};

export const isDateInRange = (date: string, from: string, to: string): boolean => {
  const checkDate = new Date(date);
  const fromDate = new Date(from);
  const toDate = new Date(to);
  
  return checkDate >= fromDate && checkDate <= toDate;
};
