// apps/web/app/about/page.tsx

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <section className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-stone-500 uppercase">
          Giới thiệu
        </p>
        <h1 className="text-3xl font-semibold text-stone-900">
          Về Mushroom Shop
        </h1>
        <p className="text-sm text-stone-600 leading-relaxed max-w-30xl">
          Mushroom Shop là cửa hàng chuyên về nấm tươi, nấm khô và nấm dược liệu
          và các sản phẩm liên quan đến nấm,
          tập trung vào nguồn hàng sạch, rõ ràng nguồn gốc, bảo quản đúng chuẩn
          và tư vấn sử dụng minh bạch.Nguồn nấm được sản xuất tại hợp tác xã Minh Anh đây là một đơn vị chuyên sản xuất, chế biến các sản phẩm từ nấm, đặt tại Tổ Bản Pjạt, Phường Xuất Hóa, Thành phố Bắc Kạn, Tỉnh Bắc Kạn. 
          Dưới đây là một số thông tin chi tiết:
          Lĩnh vực hoạt động chính: Trồng và chế biến nấm ăn, nấm dược liệu.
          Sản phẩm nổi bật: HTX đã phát triển thành công 06 sản phẩm đạt tiêu chuẩn OCOP (Chương trình Mỗi xã một sản phẩm) 3 sao cấp tỉnh, bao gồm: nấm sò tươi Minh Anh, nấm mộc nhĩ khô, mộc nhĩ Minh Anh thái chỉ, nấm linh chi nguyên tai, bonsai linh chi Minh Anh và trà túi lọc linh chi Minh Anh.
          Người đại diện: Bà Nông Thị Biệt là Giám đốc HTX.
          Địa chỉ liên hệ: Tổ Bản Pjạt, Phường Xuất Hoá, Thành phố Bắc Kạn, Tỉnh Bắc Kạn.
          Số điện thoại: +84 332 222 009.
          Thành tựu: HTX Minh Anh được biết đến là một mô hình kinh tế hợp tác xã hiệu quả, giúp tạo việc làm và thu nhập ổn định cho các thành viên, đặc biệt là phụ nữ dân tộc thiểu số tại địa phương. 
          HTX cũng tích cực quảng bá sản phẩm trên các nền tảng số và tham gia các hội chợ thương mại để mở rộng thị trường. Chúng tôi muốn việc mua nấm online trở nên
                    dễ, an toàn và đáng tin.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3 text-sm">
        <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-1.5">
          <div className="text-xs font-semibold text-stone-500 uppercase">
            Chọn lọc nguồn nấm
          </div>
          <p className="text-stone-600">
            Hợp tác với nhà trồng uy tín, ưu tiên nông trại sử dụng quy trình sạch
            &amp; kiểm soát chất lượng định kỳ.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-1.5">
          <div className="text-xs font-semibold text-stone-500 uppercase">
            Đóng gói &amp; bảo quản
          </div>
          <p className="text-stone-600">
            Đóng gói lạnh, hút chân không (với nấm khô) và hướng dẫn bảo quản rõ
            ràng ngay trên sản phẩm.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-1.5">
          <div className="text-xs font-semibold text-stone-500 uppercase">
            Tư vấn tận tâm
          </div>
          <p className="text-stone-600">
            Gợi ý món, liều dùng với nấm dược liệu, hỗ trợ qua chat / email /
            hotline trước &amp; sau khi mua.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 text-sm text-stone-600">
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-stone-900">
            Sứ mệnh
          </h2>
          <p>
            Mang nấm sạch và nấm dược liệu chất lượng đến gần hơn với mọi gia
            đình, giúp bạn chăm sóc sức khoẻ hàng ngày bằng những nguyên liệu
            tự nhiên, dễ sử dụng, dễ mua.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-stone-900">
            Cam kết
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Thông tin rõ ràng về nguồn gốc &amp; hạn sử dụng.</li>
            <li>Không bán sản phẩm mốc, kém chất lượng.</li>
            <li>Hỗ trợ đổi trả nếu sản phẩm lỗi do vận chuyển / bảo quản.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
