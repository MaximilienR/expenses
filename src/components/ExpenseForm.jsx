import React, { useState } from "react";

function ExpenseForm({ addExpense }) {
  // initialiser une variable pour stocker les valeurs d'une dépense
  const [expense, setExpense] = useState({
    personne:"",
    description: "",
    amount: "",
    date: "",
  });

  // méthodes pour récupérer les changements dans les inputs

  const handleChangePersonne = (e) => {
    setExpense({ ...expense, personne: e.target.value });
  }
  const handleChangeDescription = (e) => {
    setExpense({ ...expense, description: e.target.value });
  };

  const handleChangeAmount = (e) => {
    setExpense({ ...expense, amount: e.target.value });
  };

  const handleChangeDate = (e) => {
    setExpense({ ...expense, date: e.target.value });
  };

  // méthode pour soumettre un formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    if (expense.personne && expense.description && expense.amount && expense.date) {
      addExpense(expense);
      setExpense({
        personne:"",
        description: "",
        amount: "",
        date: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-6">
      <input 
        type="text"
        name="personne"
        placeholder="Nom de la personne"
        className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={expense.personne}
        onChange={handleChangePersonne}
      />
      <input
        type="text"
        name="description"
        placeholder="Description de la dépense"
        className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={expense.description}
        onChange={handleChangeDescription}
      />
      <input
        type="number"
        name="amount"
        placeholder="Montant (€)"
        className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={expense.amount}
        onChange={handleChangeAmount}
      />
      <input
        type="date"
        name="date"
        className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={expense.date}
        onChange={handleChangeDate}
      />
      <button
        type="submit"
        className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
      >
        Ajouter Dépense
      </button>
    </form>
  );
}

export default ExpenseForm;
