import React from "react";
import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, deleteExpense }) {
  // Calcul du total des dépenses
  const total = expenses.reduce((acc, exp) => acc + Number(exp.amount), 0);

  return (
    <div className="flex flex-col gap-4">
      {expenses.length === 0 ? (
        <p>Aucune dépense à afficher</p>
      ) : (
        expenses.map((exp) => (
          <ExpenseItem
            key={exp.description}
            expence={exp}
            deleteExpense={deleteExpense}
          />
        ))
      )}

      {/* Affichage du total */}
      <div className="p-4 mt-4 text-lg font-semibold text-center text-gray-100 bg-blue-600 ">
        Total des dépenses : {total.toFixed(2)} €
      </div>
    </div>
  );
}

export default ExpenseList;
