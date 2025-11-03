import React, { useState } from "react";
import ExpenseItem from "./components/ExpenseItem.jsx";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newExpense, setNewExpense] = useState({
    description: "",
    personne: "",
    amount: "",
    date: "",
  });

  const deleteExpense = (description) => {
    setExpenses(expenses.filter((e) => e.description !== description));
  };

  const updateExpense = (description, updatedData) => {
    setExpenses(
      expenses.map((e) =>
        e.description === description ? { ...e, ...updatedData } : e
      )
    );
  };

  const addExpense = () => {
    if (
      !newExpense.description ||
      !newExpense.personne ||
      !newExpense.amount ||
      !newExpense.date
    ) {
      alert("⚠️ Merci de remplir tous les champs !");
      return;
    }
    setExpenses([...expenses, newExpense]);
    setNewExpense({ description: "", personne: "", amount: "", date: "" });
    setShowForm(false);
  };

  return (
    <div className="max-w-3xl p-6 mx-auto">
      <h1 className="mb-4 text-2xl font-bold text-center">💰 Mes Dépenses</h1>

      <div className="mb-4 text-center">
        <button
          className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Annuler" : "Ajouter une dépense"}
        </button>
      </div>

      {showForm && (
        <div className="p-4 mb-4 space-y-2 border rounded bg-gray-50">
          <input
            type="text"
            placeholder="Description"
            value={newExpense.description}
            onChange={(e) =>
              setNewExpense({ ...newExpense, description: e.target.value })
            }
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Personne"
            value={newExpense.personne}
            onChange={(e) =>
              setNewExpense({ ...newExpense, personne: e.target.value })
            }
            className="w-full p-2 border rounded"
          />
          <input
            type="number"
            placeholder="Montant (€)"
            value={newExpense.amount}
            onChange={(e) =>
              setNewExpense({ ...newExpense, amount: e.target.value })
            }
            className="w-full p-2 border rounded"
          />
          <input
            type="date"
            value={newExpense.date}
            onChange={(e) =>
              setNewExpense({ ...newExpense, date: e.target.value })
            }
            className="w-full p-2 border rounded"
          />
          <button
            onClick={addExpense}
            className="px-4 py-2 text-white bg-green-500 rounded hover:bg-green-600"
          >
            Ajouter
          </button>
        </div>
      )}

      {expenses.length === 0 ? (
        <p className="text-center text-gray-500">Aucune dépense pour le moment.</p>
      ) : (
        <>
          <div className="space-y-3">
            {expenses.map((exp) => (
              <ExpenseItem
                key={exp.description}
                expence={exp}
                deleteExpense={deleteExpense}
                updateExpense={updateExpense}
              />
            ))}
          </div>

          {/* 💵 TOTAL DES DÉPENSES */}
          <div className="pt-4 mt-6 text-right border-t">
            <h2 className="text-xl font-semibold">
              Total :{" "}
              {expenses
                .reduce((total, e) => total + parseFloat(e.amount || 0), 0)
                .toFixed(2)}{" "}
              €
            </h2>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
