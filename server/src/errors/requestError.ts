export class RequestError extends Error {

    constructor(m: string) {
        super(m);
        this.name = "Request Error";
    }
}