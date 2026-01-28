export default function Header() {
  return (
    <header className="bg-gray-900 text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Confidential Banner */}
        <div className="bg-red-600 text-white text-center py-2 text-sm font-bold">
          ⚠️ CONFIDENTIAL — FOR INTERNAL USE ONLY
        </div>

        {/* Main Header */}
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">Aramco Deal — Task List</h1>
          <p className="text-gray-300 text-sm">
            Comprehensive Due Diligence & Verification Checklist
          </p>
        </div>
      </div>
    </header>
  )
}
