import React from 'react'

const RightSIdeBar = () => {
  return (
    <div>
        <div className="flex flex-col items-center p-4 bg-slate-100 rounded-lg text-slate-900">
        <img
            src="https://media.licdn.com/dms/image/v2/D5603AQHHqFWCSS49rA/profile-displayphoto-shrink_200_200/B56ZbR5pKmHUAc-/0/1747278274478?e=2147483647&v=beta&t=u9wDnAMJUgjEFDti1YATOCqIg8jrYXsWaNvJUfQCFLI"
            alt="User"
            className="w-16 h-16 rounded-full mb-2"
        />
        <h3 className="font-semibold ">John Doe</h3>
        <p className="text-sm text-gray-600">Admin</p>
        </div>
        <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button className="p-2 rounded bg-blue-500 text-white hover:bg-blue-600">All Items</button>
                <button className="p-2 rounded bg-green-500 text-white hover:bg-green-600">Available</button>
                <button className="p-2 rounded bg-red-500 text-white hover:bg-red-600">Expired</button>
                </div>

            </div>
  )
}

export default RightSIdeBar