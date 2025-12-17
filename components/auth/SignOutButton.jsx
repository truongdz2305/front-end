// apps/web/components/auth/SignOutButton.jsx
'use client';
import { signOut } from 'next-auth/react';

export default function SignOutButton({ className = '' }) {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className={className}
    >
      Đăng xuất
    </button>
  );
}
