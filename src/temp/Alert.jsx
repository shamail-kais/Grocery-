import { useState, useEffect } from "react"

export default function Alert() {
  const [open, setOpen] = useState(false)

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", handleEsc)
    return () => window.removeEventListener("keydown", handleEsc)
  }, [])

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
      >
        Delete Repository
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          
          {/* Dialog Box */}
          <div className="bg-white w-100 rounded-lg shadow-lg p-6">
            
            {/* Title */}
            <h2 className="text-lg font-semibold text-gray-900">
              Verification Required
            </h2>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-2">
              To continue, please enter your password.
            </p>

            {/* Input */}
            <input
              type="password"
              placeholder="••••••••"
              className="mt-4 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
