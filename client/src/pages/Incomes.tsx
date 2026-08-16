import { useState, useEffect } from "react";
import type { WithId } from "mongodb";
import type { Income } from "@exchange/types";
import type { PageProps } from "../App";
export default function IncomesPage({apiService}: PageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [incomes, setIncomes] = useState<WithId<Income>[]>([]);


    useEffect(() => {
        document.title = 'Przychody';

        async function loadData() {
        }
    })
}