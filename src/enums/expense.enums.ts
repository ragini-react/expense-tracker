export enum ExpenseCategory {
  FOOD = 1,
  TRANSPORT = 2,
  ENTERTAINMENT = 3,
  SHOPPING = 4,
  BILLS = 5,
  HEALTHCARE = 6,
  EDUCATION = 7,
  TRAVEL = 8,
  OTHERS = 9
}

export enum ExpenseStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc'
}

export enum SortBy {
  DATE = 'date',
  AMOUNT = 'amount',
  CATEGORY = 'category',
  CREATED_AT = 'createdAt'
}

export enum FileType {
  PDF = 'pdf',
  IMAGE = 'image',
  DOCUMENT = 'document'
}

export enum Currency {
  INR = 'INR',
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP'
}
