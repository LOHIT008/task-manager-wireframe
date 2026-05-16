export default function TaskManagerWireframe() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center gap-8">
      <h1 className="text-3xl font-bold">Task Manager App Wireframe</h1>

      {/* Login Screen */}
      <div className="w-80 bg-white border-2 border-black rounded-xl p-4">
        <h2 className="text-xl font-semibold mb-4">Login Screen</h2>
        <div className="border border-black p-2 mb-3">Email</div>
        <div className="border border-black p-2 mb-3">Password</div>
        <button className="w-full border-2 border-black py-2 rounded-lg">
          Login
        </button>
      </div>

      {/* Home Screen */}
      <div className="w-80 bg-white border-2 border-black rounded-xl p-4">
        <h2 className="text-xl font-semibold mb-4">Home Screen</h2>

        <div className="border border-black p-2 mb-2">Task 1</div>
        <div className="border border-black p-2 mb-2">Task 2</div>
        <div className="border border-black p-2 mb-4">Task 3</div>

        <button className="w-full border-2 border-black py-2 rounded-lg">
          + Add Task
        </button>
      </div>

      {/* Add Task Screen */}
      <div className="w-80 bg-white border-2 border-black rounded-xl p-4">
        <h2 className="text-xl font-semibold mb-4">Add Task</h2>

        <div className="border border-black p-2 mb-3">Task Name</div>
        <div className="border border-black p-2 mb-3">Date</div>

        <button className="w-full border-2 border-black py-2 rounded-lg">
          Save Task
        </button>
      </div>

      {/* Profile Screen */}
      <div className="w-80 bg-white border-2 border-black rounded-xl p-4">
        <h2 className="text-xl font-semibold mb-4">Profile Screen</h2>

        <div className="border border-black p-2 mb-3">Username</div>
        <div className="border border-black p-2 mb-4">Settings</div>

        <button className="w-full border-2 border-black py-2 rounded-lg">
          Logout
        </button>
      </div>
    </div>
  );
}
