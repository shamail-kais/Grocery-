import React, { useState } from "react";
import Button from "./Customized_Components/Button.jsx";
import useFetchAxios from "../hooks/useFetchAxios.jsx";
import Popup from "./Customized_Components/PopUp.jsx";
import groceryImg from "../img/gocery.svg"

const Items = () => {
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [inputName, setIinputName] = useState("");
  const [inputPrice, setIinputPrice] = useState("");

  const { data = [], loading, error, deleteData,updateData,updateDataOnly } = useFetchAxios("/api/products", {
    page,
    limit: 5,
    token: null,
  });

  function handleProductNameInput (input){
    setIinputName(input);
  }

  function handleProductPriceInput(input){
    setIinputPrice(input);
  }


  if (loading)
    return (
      <p className="text-center my-80 mx-80 w-10 h-10 text-slate-300">
        <svg fill="hsl(228, 97%, 42%)" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {/* loader SVG */}
        </svg>
      </p>
    );

  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <div className="mx-auto p-4 max-w-6xl text-slate-100">
      {/* Header Area */}
      <div className="bg-zinc-900 rounded-2xl p-4 border border-zinc-800">
        <div className="flex flex-wrap gap-3 justify-center sm:justify-between">
          <Button>Add New Item</Button>
          <Button variant="secondary">Expiry Items</Button>
          <Button variant="danger">Delete Items</Button>
          <Button variant="outline">Search Items</Button>
        </div>
      </div>

      {/* Body Area */}
      <div className="mt-6">
        <h1 className="text-xl font-semibold mb-4 text-white">Products</h1>

        <div className="h-105 overflow-y-auto pr-2 space-y-3">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 justify-between hover:bg-zinc-700 transition"
            >
              {/* Image */}
              <div className="w-10 h-10 bg-zinc-700 rounded-lg flex items-center justify-center">
                <img
                  src={groceryImg || "file:///C:/Users/Kais/Downloads/groceries-svgrepo-com%20(1).svg"}
                  alt={item.name}
                  className="object-cover w-full h-full rounded-lg"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-semibold text-lg text-slate-100">{item.name}</h3>
                <p className="text-sm text-slate-400">Rs {item.sellingPrice || "N/A"}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setSelectedItem(item);
                    setIsEditOpen(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setSelectedItem(item);
                    setIsDeleteOpen(true);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-4 mt-6 text-slate-200">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-1 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="flex items-center">Page {page}</span>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-1 bg-zinc-800 border border-zinc-700 rounded hover:bg-zinc-700"
          >
            Next
          </button>
        </div>
      </div>

      {/* Edit Popup */}
      <Popup
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title={`Edit ${selectedItem?.name}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button
                onClick={async () => {
                    try {
                    await updateDataOnly(selectedItem.id, {
                        name: inputName,
                        sellingPrice:inputPrice,
                    });
                    alert("Item updated successfully!");
                    setIsEditOpen(false);
                    } catch (err) {
                    alert("Failed to update item");
                    }
                }}
                >
                Save
                </Button>
          </>
        }
      >
        <div className="flex flex-col gap-2">
          <label>Name:</label>
          <input onChange={(e)=>{handleProductNameInput(e.target.value)}}
            type="text"
            defaultValue={selectedItem?.name}
            className="p-2 rounded bg-zinc-800 border border-zinc-700"
          />
          <label>Price:</label>
          <input onChange={(e)=>{handleProductPriceInput(e.target.value)}}
            type="number"
            defaultValue={selectedItem?.sellingPrice}
            className="p-2 rounded bg-zinc-800 border border-zinc-700"
          />
        </div>
      </Popup>

      {/* Delete Popup */}
      <Popup
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title={`Delete ${selectedItem?.name}?`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                deleteData(selectedItem?.id);
                setIsDeleteOpen(false);
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p>Are you sure you want to delete <strong>{selectedItem?.name}</strong>?</p>
      </Popup>
    </div>
  );
};

export default Items;
