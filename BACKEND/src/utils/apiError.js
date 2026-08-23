export default class ApiError extends Error{
     constructor(statusCode, message='Failed', errors =[]){
        super(message);
        this.success = false;
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
    }
}