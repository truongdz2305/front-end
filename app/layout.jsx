// apps/web/app/layout.jsx
import '../styles/globals.css';

import ClientProviders from '../components/ClientProviders';
import CartProvider from '../components/cart/CartProvider';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export const metadata = {
  title: 'Mushroom Shop',
  description: 'Cửa hàng nấm – Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      {/* Tailwind v4: không cần className trên html */}
      <body className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        {/* NextAuth SessionProvider + (nếu có) ThemeProvider… đặt trong ClientProviders */}
        <ClientProviders>
          {/* Toàn bộ giỏ hàng (context + localStorage) */}
          <CartProvider>
            {/* Header luôn ở trên */}
            <Header />
            {/* Nội dung trang sẽ giãn ra để đẩy Footer xuống đáy */}
            <main className="flex-1">{children}</main>
            {/* Footer mọi trang */}
            <Footer />
          </CartProvider>
        </ClientProviders>
      </body>
    </html>
  );
}
