import React from "react";

function ExpenseItem({ expence, deleteExpense }) {
  return (
    <div className="flex flex-col items-center justify-between p-4 border border-gray-200 rounded md:flex-row bg-gray-50">
      <div className="flex flex-col justify-between w-full md:flex-row md:items-center">
        <div className="mb-3 md:mb-0">
          <h3 className="text-xl font-bold text-blue-600">
            {expence.description}
          </h3>
                    <p className="text-gray-600">Personne: {expence.personne}</p>

          <p className="text-gray-600">Montant: {expence.amount} €</p>
          <p className="text-gray-600">Date: {expence.date}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 text-white bg-green-500 rounded hover:bg-green-600">
            Modifier
          </button>
          <button
            className="px-3 py-2 text-white bg-red-500 rounded hover:bg-red-600"
            onClick={() => deleteExpense(expence.description)}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExpenseItem;
