export const expensesCategoriesDictionary: Map<string, string> = new Map([
    ['Food', 'Jedzenie'],
    ['Bills', 'Rachunki'],
    ['Entertainment', 'Rozrywka'],
    ['Transport', 'Transport'],
    ['Clothing', 'Odzież'],
    ['Education', 'Edukacja'],
    ['Health', 'Zdrowie'],
    ['Other', 'Inne']
]);


export const incomesCategoriesDictionary: Map<string, string> = new Map([
    ['Work', 'Praca',],
    ['Sale', 'Sprzedaż']
]);



export const translateExpenseCategory = (category: string) => {
    if (expensesCategoriesDictionary.has(category)) {
        return expensesCategoriesDictionary.get(category)
    } 
    return category;
}


export const translateIncomeCategory = (category: string) => {
    if (incomesCategoriesDictionary.has(category)) {
        return incomesCategoriesDictionary.get(category)
    } 
    return category;
}