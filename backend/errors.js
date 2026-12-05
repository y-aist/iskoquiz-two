/* Makes an error that is safe to show to the student.
   status is the HTTP status code (400 = bad request, 500 = server problem). */
function makeError(status, message) {
  const error = new Error(message);
  error.status = status;
  error.showToStudent = true;
  return error;
}

module.exports = { makeError };
