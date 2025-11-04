interface IErrorMessage {
  key: string;
  reason: string;
  type: 'error' | 'validationError' | 'info';
}
export function getErrorMessage(response: any): Array<IErrorMessage> {
  let messages: Array<IErrorMessage> = [];
  if (!response) return [];
  var isError = response.isError;

  if (isError) {
    if (response.error.errors && response.error.errors.length > 0) {
      var validationErrors = response.error.errors;
      validationErrors.forEach((validationError: any) => {
        messages.push({
          key: validationError.name,
          reason: validationError.reason,
          type: 'validationError',
        });
      });
    } else if (response.error) {
      messages.push({
        key: response.error.errorCode,
        reason: response.error.title,
        type: 'error',
      });
    } else if (response.message) {
      messages.push({
        key: 'message',
        reason: response.message,
        type: 'info',
      });
    }
  }
  return messages;
}
