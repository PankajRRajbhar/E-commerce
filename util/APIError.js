module.exports = class APIError extends Error {
    constructor({status, message, data}) {
        super(message);
        this.message = message;
        this.status = status || 422;
        if(data) {
            if(Array.isArray(data) && data.length) {
                this.data = data;
                return;
            } 
            if(typeof data === "string") this.data = Array.isArray(data) && data.length ? data : [data];
            this.data = [];
        } else {
            this.data = [message];
        }
    }

}