export class DbError extends Error {
    
    constructor(m: string) {
        super(m);
        this.name = 'Database Error';
    }
}