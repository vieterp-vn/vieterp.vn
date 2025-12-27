import Link from 'next/link'

export default function NotFound() {
  return (
    <html lang="vi">
      <body className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-navy-700 mb-4">404</h1>
          <p className="text-gray-600 mb-6">Trang không tồn tại</p>
          <Link
            href="/"
            className="bg-navy-700 text-white px-6 py-3 rounded-lg hover:bg-ocean-500 transition-colors"
          >
            Về trang chủ
          </Link>
        </div>
      </body>
    </html>
  )
}
