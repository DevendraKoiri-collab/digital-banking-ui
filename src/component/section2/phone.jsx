import React from "react";

const Phone = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100">
      <div className="relative w-[320px] h-[600px] rounded-[45px] bg-black p-3 shadow-2xl rotate-6">

        {/* Screen */}
        <div className="relative h-full w-full rounded-[35px] bg-white overflow-hidden">

          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20"></div>

          {/* Status Bar */}
          <div className="flex justify-between items-center px-6 pt-4 text-sm font-semibold">
            <span>9:41</span>
            <div className="flex gap-2">
              <span>📶</span>
              <span>📡</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Content */}
          <div className="px-5 mt-10">

            <h1 className="text-3xl font-bold">
              Hi, Alex 👋
            </h1>

            <p className="text-gray-500 mt-1">
              Welcome Back!
            </p>

            {/* Card */}
            <div className="mt-8 rounded-3xl bg-blue-600 text-white p-6">

              <p className="text-sm">Total Balance</p>

              <h1 className="text-4xl font-bold mt-3">
                $24,560
              </h1>

              <div className="flex justify-between mt-10">
                <p>•••• 4567</p>

                <p className="font-bold">
                  VISA
                </p>
              </div>

            </div>

            {/* Quick Actions */}

            <h2 className="font-semibold mt-8">
              Quick Actions
            </h2>

            <div className="grid grid-cols-4 gap-3 mt-4">

              <div className="bg-gray-100 rounded-2xl h-20 flex flex-col justify-center items-center">
                💸
                <p className="text-xs mt-2">
                  Send
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl h-20 flex flex-col justify-center items-center">
                📄
                <p className="text-xs mt-2">
                  Bills
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl h-20 flex flex-col justify-center items-center">
                💳
                <p className="text-xs mt-2">
                  Card
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl h-20 flex flex-col justify-center items-center">
                ➕
                <p className="text-xs mt-2">
                  More
                </p>
              </div>

            </div>

            {/* Transactions */}

            <h2 className="font-semibold mt-8">
              Recent Transactions
            </h2>

            <div className="mt-5 space-y-4">

              <div className="flex justify-between">
                <span>Amazon</span>
                <span>-$99</span>
              </div>

              <div className="flex justify-between">
                <span>Netflix</span>
                <span>-$15</span>
              </div>

              <div className="flex justify-between">
                <span>Salary</span>
                <span className="text-green-600">
                  +$2500
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Power Button */}
        <div className="absolute -right-1 top-40 w-1 h-20 bg-gray-700 rounded-full"></div>

        {/* Volume Buttons */}
        <div className="absolute -left-1 top-32 w-1 h-14 bg-gray-700 rounded-full"></div>

        <div className="absolute -left-1 top-50 w-1 h-10 bg-gray-700 rounded-full"></div>

      </div>
    </div>
  );
};

export default Phone;