// apps/web/app/(checkout)/checkout/success/Client.jsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function formatVND(v) {
  if (typeof v !== 'number') return '—';
  return v.toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  });
}

export default function Client() {
  const sp = useSearchParams();
  const router = useRouter();

  // Lấy orderId từ query; nếu thiếu, thử lấy từ localStorage (được set khi tạo checkout)
  const qId = useMemo(() => sp.get('orderId') || '', [sp]);
  const [orderId, setOrderId] = useState(qId);

  useEffect(() => {
    if (qId) setOrderId(qId);
    else {
      try {
        const last = localStorage.getItem('lastOrderId') || '';
        if (last) setOrderId(last);
      } catch {}
    }
  }, [qId]);

  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    let alive = true;

    const tick = async () => {
      try {
        // ✅ gọi thẳng /api/... (Next.js rewrite → http://localhost:4000)
        const res = await fetch(`/api/orders/${orderId}`, {
          credentials: 'include',
          cache: 'no-store',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!alive) return;
        setOrder(data);
        setError('');
      } catch (e) {
        if (!alive) return;
        setError(e?.message || 'Không lấy được trạng thái đơn hàng');
      }
    };

    tick();
    const iv = setInterval(tick, 2000);
    const stop = setTimeout(() => clearInterval(iv), 30000);

    return () => {
      alive = false;
      clearInterval(iv);
      clearTimeout(stop);
    };
  }, [orderId, router]);

  if (!orderId) {
    return (
      <main className="min-h-[60vh] bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-xl rounded-2xl border bg-white px-6 py-8 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Không tìm thấy mã đơn hàng
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Thiếu <code className="rounded bg-slate-100 px-1">orderId</code> trong
            URL và localStorage. Vui lòng quay lại giỏ hàng để đặt lại đơn.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="/cart"
              className="inline-flex items-center rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              Về giỏ hàng
            </a>
            <a
              href="/"
              className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Về trang chủ
            </a>
          </div>
        </div>
      </main>
    );
  }

  const isPaid =
    order?.status === 'paid' || order?.payment?.status === 'succeeded';
  const isPending =
    !isPaid &&
    (order?.status === 'pending_payment' ||
      order?.payment?.status === 'requires_payment');

  const statusBadgeClass = isPaid
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : isPending
    ? 'bg-amber-50 text-amber-700 border-amber-200'
    : 'bg-slate-50 text-slate-700 border-slate-200';

  const totalQty = Array.isArray(order?.items)
    ? order.items.reduce((s, it) => s + (it.qty || 0), 0)
    : undefined;

  const grandTotal =
    order?.totals?.grand ??
    order?.totals?.sub ??
    (Array.isArray(order?.items)
      ? order.items.reduce(
          (s, it) => s + (it.price || 0) * (it.qty || 0),
          0
        )
      : undefined);

  return (
    <main className="min-h-[70vh] bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        {/* breadcrumb nhỏ cho orderId */}
        <div className="text-xs text-slate-500">
          Đơn hàng{' '}
          <span className="font-mono text-slate-800 break-all">
            #{orderId}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          {/* Header trạng thái */}
          <div className="flex items-start gap-4">
            <div
              className={`mt-1 flex h-10 w-10 items-center justify-center rounded-full text-lg ${
                isPaid
                  ? 'bg-emerald-100 text-emerald-700'
                  : isPending
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {isPaid ? '✓' : isPending ? '⏳' : 'ℹ️'}
            </div>
            <div className="flex-1 space-y-2">
              <h1 className="text-xl sm:text-2xl font-semibold text-slate-900">
                {isPaid
                  ? 'Thanh toán thành công'
                  : 'Thanh toán đang được cập nhật'}
              </h1>
              <p className="text-sm text-slate-600">
                {isPaid
                  ? 'Cảm ơn bạn đã đặt hàng tại Mushroom Shop. Thông tin đơn được tóm tắt bên dưới.'
                  : 'Chúng tôi đang đồng bộ trạng thái từ cổng thanh toán. Nếu bạn đã thanh toán, đơn sẽ sớm chuyển sang trạng thái “Đã thanh toán”.'}
              </p>
              {error && (
                <p className="text-xs text-red-600">
                  Không tải được trạng thái mới nhất: {error}
                </p>
              )}
            </div>
          </div>

          {/* Tóm tắt đơn hàng */}
          {order ? (
            <>
              <div className="rounded-xl bg-slate-50 px-4 py-4 text-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-xs text-slate-500">Mã đơn</div>
                    <div className="font-mono font-semibold break-all">
                      #{order._id || orderId}
                    </div>
                  </div>
                  <div className="space-y-0.5 text-right">
                    <div className="text-xs text-slate-500">Trạng thái</div>
                    <span
                      className={
                        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ' +
                        statusBadgeClass
                      }
                    >
                      {order.status || 'đang cập nhật'}
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  <div className="space-y-0.5">
                    <div className="text-xs text-slate-500">Tổng tiền</div>
                    <div className="text-base font-semibold text-slate-900">
                      {formatVND(grandTotal)}
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs text-slate-500">Số lượng</div>
                    <div className="text-base font-semibold text-slate-900">
                      {typeof totalQty === 'number' ? totalQty : '—'}
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs text-slate-500">
                      Phương thức thanh toán
                    </div>
                    <div className="text-xs text-slate-700">
                      {order.payment?.provider || '—'}{' '}
                      {order.payment?.status
                        ? `· ${order.payment.status}`
                        : ''}
                    </div>
                  </div>
                </div>
              </div>

              {/* Danh sách sản phẩm */}
              {Array.isArray(order.items) && order.items.length > 0 && (
                <div className="space-y-3 text-sm">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Sản phẩm trong đơn
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                    {order.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 last:border-0"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-medium text-slate-900">
                            {it.name || it.sku}
                          </div>
                          <div className="text-xs text-slate-500">
                            SKU: {it.sku}{' '}
                            {it.qty ? `· x${it.qty}` : null}
                          </div>
                        </div>
                        <div className="text-right text-xs text-slate-700">
                          {typeof it.price === 'number'
                            ? formatVND(it.price * (it.qty || 1))
                            : ''}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-600">
              Đang tải thông tin đơn hàng từ hệ thống…
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              className="inline-flex items-center rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
              href={`/orders/${orderId}`}
            >
              Xem đơn hàng
            </a>
            <a
              className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              href="/"
            >
              Về trang chủ
            </a>

            {order && (
              <button
                type="button"
                onClick={() => setShowRaw((v) => !v)}
                className="ml-auto text-xs text-slate-500 underline underline-offset-2 hover:text-slate-700"
              >
                {showRaw ? 'Ẩn JSON debug' : 'Hiện JSON debug'}
              </button>
            )}
          </div>

          {order && showRaw && (
            <pre className="mt-3 max-h-72 overflow-auto rounded-xl bg-slate-900 px-3 py-3 text-xs text-slate-100">
              {JSON.stringify(order, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </main>
  );
}
