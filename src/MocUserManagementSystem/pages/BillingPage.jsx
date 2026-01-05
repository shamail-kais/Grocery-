import { useState, useEffect } from "react";
import Button from "./Customized_Components/Button";
import useFetchAxios from "../hooks/useFetchAxios";

const BillingPage = () => {
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [bill, setBill] = useState(null);
  const [billCount, setBillCount] = useState(1);

  const { data: products = [] } = useFetchAxios("/api/products");

  /* ---------------- ADD TO CART ---------------- */
  const addToCart = (product) => {
    const existing = cart.find((i) => i.id === product.id);

    if (existing) {
      setCart(
        cart.map((i) =>
          i.id === product.id
            ? {
                ...i,
                qty: i.qty + 1,
                total: (i.qty + 1) * i.price,
              }
            : i
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.sellingPrice || 0,
          qty: 1,
          total: product.sellingPrice || 0,
        },
      ]);
    }

    setBarcode("");
    setMatches([]);
    setSelectedIndex(0);
  };

  /* ---------------- BARCODE SEARCH ---------------- */
  useEffect(() => {
    if (!barcode) {
      setMatches([]);
      return;
    }

    const found = products.filter((p) =>
      p.barcode?.startsWith(barcode)
    );

    setMatches(found);
    setSelectedIndex(0);
  }, [barcode, products]);

  /* ---------------- KEYBOARD CONTROL ---------------- */
  const handleKeyDown = (e) => {
    if (!matches.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < matches.length - 1 ? prev + 1 : prev
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }

    if (e.key === "Enter") {
      e.preventDefault();
      addToCart(matches[selectedIndex]);
    }
  };

  /* ---------------- TOTAL ---------------- */
  const grandTotal = cart.reduce((sum, i) => sum + i.total, 0);

  /* ---------------- COMPLETE SALE ---------------- */
  const completeSale = () => {
    if (!cart.length) return alert("Cart is empty!");

    console.log("Sale completed:", { cart, grandTotal });

    const billNumber = `BILL-${new Date()
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", "")}-${String(billCount).padStart(4, "0")}`;

    setBill({
      billNumber,
      date: new Date().toLocaleString(),
      items: cart,
      total: grandTotal,
    });

    setBillCount((prev) => prev + 1);
    setCart([]);
    setBarcode("");
    setMatches([]);
  };

  return (
    <div className="p-4 bg-zinc-900 text-white rounded-xl max-w-6xl mx-auto space-y-4">
      {/* Barcode Input */}
      <input
        autoFocus
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Scan barcode / Enter code"
        className="w-full p-3 bg-zinc-800 rounded text-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
      />

      {/* Search Result */}
      {matches.length > 0 && (
        <div className="bg-zinc-800 border border-zinc-700 rounded">
          {matches.map((p, index) => (
            <div
              key={p.id}
              className={`p-3 flex justify-between cursor-pointer ${
                index === selectedIndex
                  ? "bg-sky-700"
                  : "hover:bg-zinc-700"
              }`}
              onClick={() => addToCart(p)}
            >
              <span>{p.name}</span>
              <span>Rs {p.sellingPrice}</span>
            </div>
          ))}
        </div>
      )}

      {/* Cart */}
      <div className="space-y-2">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-zinc-800 p-3 rounded"
          >
            <div>
              <div className="font-semibold">
                {item.name} × {item.qty}
              </div>
              <div className="text-slate-300">
                Rs {item.total}
              </div>
            </div>

            <Button
              variant="danger"
              onClick={() =>
                setCart(cart.filter((i) => i.id !== item.id))
              }
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      {/* Bill Preview */}
      {bill && (
        <div className="bg-white text-black p-4 rounded-lg mt-6 font-mono">
          <h2 className="text-center font-bold text-lg">
            GROCERY SHOP SYSTEM
          </h2>

          <div className="text-sm text-center mb-3">
            Bill No: {bill.billNumber} <br />
            {bill.date}
          </div>

          <hr className="border-dashed border-black my-2" />

          {bill.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.name} × {item.qty}
              </span>
              <span>Rs {item.total}</span>
            </div>
          ))}

          <hr className="border-dashed border-black my-2" />

          <div className="flex justify-between font-bold">
            <span>TOTAL</span>
            <span>Rs {bill.total}</span>
          </div>

          <p className="text-center text-xs mt-4">
            Thank you! Visit again 🙏
          </p>
        </div>
      )}

      {/* Total */}
      <div className="text-right text-2xl font-bold border-t border-zinc-700 pt-4">
        Grand Total: Rs {grandTotal}
      </div>

      {/* Complete Sale */}
      <Button className="w-full mt-4" onClick={completeSale}>
        Complete Sale
      </Button>
    </div>
  );
};

export default BillingPage;
