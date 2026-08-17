export const expensesCategoriesDictionary: Map<string, string> = new Map([
    ['null', '----'],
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
    ['null', '----'],
    ['Work', 'Praca',],
    ['Sale', 'Sprzedaż'],
    ['Other', 'Inne']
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