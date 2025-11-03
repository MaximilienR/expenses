import React, { useState } from "react";

function ExpenseItem({ expence, deleteExpense, updateExpense }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...expence });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = () => {
    updateExpense(expence.description, formData);
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col items-center justify-between p-4 border border-gray-200 rounded md:flex-row bg-gray-50">
      {isEditing ? (
        <div className="flex flex-col w-full gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded md:w-1/5"
            placeholder="Description"
          />
          <input
            type="text"
            name="personne"
            value={formData.personne}
            onChange={handleChange}
            className="w-full p-2 border rounded md:w-1/5"
            placeholder="Personne"
          />
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full p-2 border rounded md:w-1/5"
            placeholder="Montant"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 border rounded md:w-1/5"
          />
          <div className="flex gap-2">
            <button
              className="px-3 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
              onClick={handleUpdate}
            >
              Sauvegarder
            </button>
            <button
              className="px-3 py-2 text-white bg-gray-400 rounded hover:bg-gray-500"
              onClick={() => setIsEditing(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      ) : (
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
            <button
              className="px-3 py-2 text-white bg-green-500 rounded hover:bg-green-600"
              onClick={() => setIsEditing(true)}
            >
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
      )}
    </div>
  );
}

export default ExpenseItem;
