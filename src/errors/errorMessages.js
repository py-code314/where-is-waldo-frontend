/* Dictionary like look-up object for user friendly error messages */
export const ERROR_MESSAGES = {
  // Validation errors
  'Each scene ID must be a positive integer.':
    'A technical error occurred. Please try again.',
  'Session ID is required.': 'A technical error occurred. Please try again.',
  'Each session ID must be a positive integer.':
    'A technical error occurred. Please try again.',
  'Name is required.': 'Please enter your name.',
  'Name must be between 2 and 20 characters length.':
    'Your name should have at least 2 and not more than 20 characters. ',
  MISSING_FIELD: 'A technical error occurred. Please try again.',
  DATABASE_SCHEMA_ERROR: 'A technical error occurred. Please try again.',
  'Bad Input': 'We could not process the last click. Please try again.',
  DUPLICATE_ENTRY: "This game's score has already been submitted.",
  BAD_REQUEST: 'Please double check the URL and try again.',

  // Not found errors
  NOT_FOUND:
    'This game does not exist any more. Please choose a different one.',
  MISSING_RECORD:
    'This game does not exist any more. Please choose a different one.',

  // Database errors
  DATABASE_UNREACHABLE: 'Database error. Please try again.',
  DATABASE_TIMEOUT: 'Database error. Please try again.',
  TRANSACTION_ERROR: 'Database error. Please try again.',

  // Server or Network errors
  NETWORK_TIMEOUT: 'Server or Network error. Please try again later.',
  HOST_NOT_FOUND: 'Server or Network error. Please try again later.',
  CONNECTION_REFUSED: 'Server or Network error. Please try again later.',
  CONNECTION_LIMIT: 'Server or Network error. Please try again later.',
  API_ERROR: 'Server or Network error. Please try again later.',
}
