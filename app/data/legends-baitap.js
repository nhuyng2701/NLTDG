// Chú giải ký hiệu ("Trong đó") cho lời giải bài tập – hiển thị ngay dưới lời giải
window.LEGENDS = {
  // ===== Bài tình huống (đợt 1) =====
  'case-daychuyen': [
    '$C$: tổng chi phí tạo lập dây chuyền <b>chưa</b> gồm lợi nhuận nhà đầu tư (thiết bị + vận chuyển + lắp đặt + thiết kế…)',
    '$CP_{tái\\,tạo}$: chi phí tái tạo = $C \\times (1 + \\text{tỷ lệ lợi nhuận nhà đầu tư})$',
    '$HM_{VL}$: hao mòn vật lý = chi phí tái tạo × tuổi đời hiệu quả / tuổi đời kinh tế (6,833 năm = 6 năm 10 tháng; 15 năm)',
    '$n$: tuổi đời kinh tế còn lại (năm) = tuổi đời kinh tế − tuổi đời hiệu quả',
    '$PVA = \\dfrac{1-(1+r)^{-n}}{r}$: hệ số hiện giá dòng tiền đều $n$ năm, $r = 12\\%$ là tỷ suất chiết khấu',
    '$HM_{CN}$: hao mòn chức năng = chi phí điện năng tăng thêm mỗi năm × PVA',
    '$HM_{NB}$: hao mòn ngoại biên = thu nhập ròng bị mất mỗi năm (do nhu cầu giảm) × PVA',
    '$V$: giá trị ước tính = chi phí tái tạo − tổng hao mòn'],
  'case-lorex': [
    '$RCN$ (Replacement Cost New): chi phí thay thế mới = giá mua mới + vận chuyển, lắp đặt, chạy thử',
    '<b>Tỷ lệ HM</b>: tỷ lệ hao mòn vật lý = tuổi đời hiệu quả / tuổi đời kinh tế',
    '$V$: giá trị còn lại = $RCN \\times (1 - \\text{tỷ lệ HM})$'],
  'case-wacc': [
    '$K_e$: chi phí vốn chủ sở hữu (CAPM); $R_f$: lãi suất phi rủi ro (trái phiếu Chính phủ); $R_m$: tỷ suất sinh lời thị trường; $\\beta$: hệ số rủi ro ngành',
    '$K_d$: chi phí nợ sau thuế = lãi suất vay × (1 − thuế suất TNDN)',
    '$WACC$: chi phí vốn bình quân = tỷ trọng vốn chủ × $K_e$ + tỷ trọng nợ × $K_d$'],
  'case-dat': [
    '$TSS1, TSS2, TSS3$: đơn giá (tr/m²) của từng tài sản so sánh sau khi nhân với $(1 + \\text{tổng tỷ lệ điều chỉnh})$',
    '$\\bar P$: đơn giá bình quân của các mức giá chỉ dẫn (tr/m²)',
    '$V$: giá trị lô đất = $\\bar P \\times$ diện tích lô đất A'],
  'case-r': [
    '$R$: tỷ suất vốn hóa rút ra từ tài sản so sánh = NOI của TSSS / giá bán TSSS',
    '$NOI$: thu nhập hoạt động thuần một năm',
    '$V$: giá trị tài sản thẩm định = NOI của tài sản thẩm định / $R$'],
  'case-ketcau': [
    '$H$: tỷ lệ hao mòn tổng hợp của công trình (%)',
    '$H_i$: tỷ lệ hao mòn của kết cấu chính $i$ (móng, tường, sàn, mái…) (%)',
    '$T_i$: tỷ trọng giá trị của kết cấu $i$ trong tổng giá trị công trình (%); $\\sum T_i = 100\\%$',
    '$V$: giá trị còn lại = chi phí xây dựng mới × $(1 - H)$'],
  'case-thaythe-taitao': [
    '$HM_{VL}$: hao mòn vật lý = chi phí tái tạo × tuổi đời hiệu quả / tuổi đời kinh tế',
    '$HM_{vốn}$: hao mòn chức năng do vốn cao = chi phí tái tạo − chi phí thay thế',
    '$HM_{vận\\,hành}$: hao mòn chức năng do chi phí vận hành cao = chênh lệch chi phí/năm × (1 − thuế suất) × PVA; $1{,}1^{-38}$: chiết khấu 10% trong 38 năm còn lại',
    '$HM_{NB}$: hao mòn ngoại biên = thu nhập mất đi mỗi năm / tỷ suất vốn hóa',
    '$V$: giá trị ước tính = chi phí tái tạo − tổng các khoản hao mòn'],

  // ===== Bài tình huống (đợt 2) =====
  'bt2-mayin': [
    '<b>Mức giá chỉ dẫn</b>: giá TSSS sau khi điều chỉnh tất cả yếu tố khác biệt (tr.đ/cái)',
    '<b>Tỷ lệ điều chỉnh</b> = tỷ lệ của tài sản thẩm định / tỷ lệ của TSSS − 1; ví dụ tốc độ: $\\tfrac{100\\%}{105\\%} - 1 = -4{,}76\\%$',
    '<b>Mức điều chỉnh</b> = giá TSSS × tỷ lệ điều chỉnh (các mức được cộng dồn)',
    '<b>Tổng điều chỉnh gộp</b>: tổng giá trị tuyệt đối các mức điều chỉnh của một TSSS',
    '$V$: giá trị lô hàng = mức giá được chọn × số lượng (100 máy)'],
  'bt2-maybom': [
    '$P_3$: giá TSSS3 quy về thanh toán ngay = phần trả ngay + phần trả sau chiết khấu 1 năm ở lãi suất 8%',
    '<b>Mức giá chỉ dẫn</b>: giá TSSS sau khi điều chỉnh năm sản xuất, cột nước, chất lượng',
    '$V$: giá trị lô hàng = mức giá được chọn × 80 máy'],
  'bt2-tragop': [
    '<b>Giá trả ngay</b> (BĐS2, BĐS6, BĐS7): tổng giá trị hiện tại các đợt thanh toán; đợt $k$ trả sau $k$ năm được chia cho $(1 + i_k)^k$',
    '$i_k$: lãi suất tiền gửi kỳ hạn $k$ năm (lãi kép), ví dụ $1{,}07^2$ là chiết khấu khoản trả sau 2 năm ở lãi suất 7%/năm',
    '$LPTB$: lệ phí trước bạ = 1% × diện tích × đơn giá tính lệ phí'],
  'bt2-phong': [
    '<b>Giá sau điều chỉnh</b> = giá TSSS + giá trị tiện ích TSSS còn thiếu − giá trị tiện ích TSSS có thừa so với nhà thẩm định',
    'Đơn vị: triệu đồng; giá trị mỗi tiện ích lấy theo đề (phòng ngủ 10, tắm 7, khách 8, sân 12)'],
  'bt2-tyle': [
    '<b>Tỷ lệ điều chỉnh</b> = $\\tfrac{100\\%}{\\text{tỷ lệ của TSSS}} - 1$: TSSS thuận lợi hơn $x\\%$ → tỷ lệ TSSS $= 100\\% + x\\%$; kém hơn $x\\%$ → $100\\% - x\\%$',
    '$P$: đơn giá chỉ dẫn (tr/m²) = 15 + tổng các mức điều chỉnh',
    '$V$: giá trị tài sản = $P \\times 80$ m²'],
  'bt2-thuadat': [
    '$P_1$: đơn giá TSSS1 sau điều chỉnh thanh toán (60% trả ngay + 40% chiết khấu 1 năm ở 20%) và cộng chi phí hợp thức hóa 1 tr/m²',
    '<b>Mức giá chỉ dẫn</b>: đơn giá TSSS sau điều chỉnh ngõ, thoát nước, hướng, cảnh quan (tr/m²)',
    '<b>Gộp</b>: tổng giá trị tuyệt đối các mức điều chỉnh; chọn TSSS có gộp nhỏ nhất',
    '$V$: giá trị thửa đất = mức giá được chọn × 56 m²'],
  'bt2-tang': [
    '<b>Đơn giá</b> (tr/m²) = (giá bán − chênh lệch nội thất) / diện tích',
    '<b>Tỷ lệ tầng 3 / tầng trệt</b>: đơn giá căn tầng 3 chia đơn giá căn tầng trệt trong <b>cùng</b> chung cư (B và C), lấy bình quân',
    '$V$: giá trị căn hộ = đơn giá tầng trệt chung cư A × tỷ lệ tầng × 56 m²'],
  'bt2-tuoidoi': [
    '<b>Tuổi đời kinh tế</b> = tuổi đời hiệu quả + tuổi đời kinh tế còn lại',
    '<b>Suất khấu hao bình quân năm</b> = 1 / tuổi đời kinh tế; <b>khấu hao tích lũy</b> = tuổi đời hiệu quả / tuổi đời kinh tế',
    '<b>Khấu hao tích lũy còn lại</b> (chất lượng còn lại) = 1 − khấu hao tích lũy',
    '$V$: giá trị công trình = giá trị tái tạo mới × khấu hao tích lũy còn lại',
    '<b>Hệ số sử dụng đất</b> = tổng diện tích sàn xây dựng / diện tích đất (khuôn viên hoặc xây dựng)'],
  'bt2-ketop': [
    '<b>Giá trị nhà</b> = diện tích sàn × đơn giá xây mới × chất lượng còn lại (CLCL)',
    '<b>Giá đất tách ra</b> = giá bán − giá trị nhà; chia cho diện tích đất để có đơn giá đất (tr/m²)',
    '<b>Tỷ lệ điều chỉnh</b> = tỷ lệ của tài sản thẩm định / tỷ lệ của TSSS − 1 (theo bảng tương quan chiều rộng, chiều dài, diện tích)',
    '$V$: giá trị BĐS = đơn giá đất × 100 m² + giá trị nhà của BĐS thẩm định'],
  'bt2-hopthuc': [
    '$CP_{HTH}$: chi phí hợp thức hóa (tiền sử dụng đất phải nộp) cho thửa đất so sánh',
    '$P_{đất}$: đơn giá đất có pháp lý đầy đủ = (giá mua + chi phí hợp thức hóa) / diện tích',
    '$V_{đất}$: giá trị đất BĐS A = $P_{đất} \\times 300$ m²',
    '$HM$: tỷ lệ hao mòn tổng hợp $= \\tfrac{\\sum H_i T_i}{\\sum T_i}$ với $H_i$ là hao mòn, $T_i$ là tỷ trọng của kết cấu $i$; $CLCL = 1 - HM$',
    '$V_{nhà}$: giá trị nhà = diện tích sàn × đơn giá xây mới × CLCL; $V$: giá trị BĐS = $V_{đất} + V_{nhà}$'],
  'bt2-haomonthitruong': [
    '<b>Giá trị công trình của BĐS so sánh</b> = giá bán − giá trị đất; <b>chi phí xây mới</b> = diện tích × đơn giá xây mới',
    '<b>Tỷ lệ hao mòn năm</b> = (chi phí xây mới − giá trị công trình) / chi phí xây mới / tuổi đời hiệu quả',
    '$\\bar h$: tỷ lệ hao mòn bình quân năm của các BĐS so sánh; $HM_A = \\bar h \\times$ tuổi đời hiệu quả của A',
    '$V_{CT}$: giá trị công trình A = diện tích sàn × đơn giá xây mới × $(1 - HM_A)$; $V$: giá trị BĐS = đất + $V_{CT}$'],
  'bt2-tienteco': [
    '$FV$: giá trị tương lai; $PV$: giá trị hiện tại',
    '$PVA_{r,n} = \\dfrac{1-(1+r)^{-n}}{r}$: hệ số hiện giá dòng tiền đều $n$ năm ở tỷ suất $r$',
    'Ở câu b, $\\dfrac{1}{1{,}1^3}$ đưa giá trị của chuỗi 4 năm sau (tính tại cuối năm 3) về hiện tại',
    'Mỗi khoản nhận ở cuối năm $t$ được chia cho $(1 + r)^t$'],
  'bt2-chothue': [
    '$PV_1$: giá trị hiện tại tiền thuê 6 năm còn lại ở mức 900 USD/tháng (10.800 USD/năm)',
    '$PV_2$: giá trị hiện tại 5 năm cuối (12.000 USD/năm), chiết khấu thêm 6 năm vì bắt đầu sau 6 năm',
    '$PV_3$: giá trị hiện tại khoản thu hồi 98.000 USD vào cuối năm thứ 11 kể từ nay',
    '$PVA_{10\\%,n}$: hệ số hiện giá dòng tiền đều $n$ năm ở tỷ suất 10%; $V = PV_1 + PV_2 + PV_3$'],
  'bt2-cuahang': [
    '$DT$: doanh thu cho thuê một năm = diện tích cho thuê × giá thuê tháng × 12',
    '$LNTT$: lợi nhuận trước thuế = $DT$ − chi phí khấu hao, tu sửa, bảo dưỡng − chi phí quản lý',
    '$NOI$: thu nhập ròng sau thuế TNDN 25% = $LNTT \\times 75\\%$',
    '$PVA_{12\\%,5}$: hệ số hiện giá 5 năm còn hợp đồng; $\\dfrac{NOI}{12\\%}$: giá trị (tại cuối năm 5) của thu nhập ổn định vĩnh viễn từ năm 6, chia $1{,}12^5$ để đưa về hiện tại'],

  // ===== Dạng bài sinh số liệu ngẫu nhiên =====
  'gen-vonhoa': [
    '$PGI$: tổng thu nhập tiềm năng một năm (tiền thuê tháng × 12)',
    '$EGI$: thu nhập hiệu quả = PGI × (1 − tỷ lệ trống/thất thu)',
    '$NOI$: thu nhập hoạt động thuần = EGI × (1 − tỷ lệ chi phí hoạt động)',
    '$R$: tỷ suất vốn hóa; $V$: giá trị tài sản = NOI / R'],
  'gen-r-sosanh': [
    '$R_1, R_2, R_3$: tỷ suất vốn hóa của từng TSSS = NOI của TSSS / giá bán TSSS',
    '$\\bar R$: bình quân các tỷ suất vốn hóa',
    '$V$: giá trị tài sản thẩm định = NOI của tài sản thẩm định / $\\bar R$'],
  'gen-band': [
    '$R_m$: hằng số thế chấp (tỷ lệ trả nợ gốc + lãi mỗi năm trên khoản vay); $i$: lãi suất vay; $n$: thời hạn vay (năm)',
    '$M$: tỷ lệ vốn vay trên tổng vốn đầu tư; $1 - M$: tỷ lệ vốn chủ sở hữu',
    '$R_e$: tỷ suất vốn hóa vốn chủ sở hữu; $R$: tỷ suất vốn hóa chung (bình quân gia quyền)'],
  'gen-dcf': [
    '$CF_t$: dòng tiền thuần năm $t$; $CF_n$: dòng tiền năm cuối giai đoạn dự báo',
    '$V_n$: giá trị cuối kỳ (mô hình Gordon); $g$: tốc độ tăng trưởng đều sau kỳ dự báo; $r$: tỷ suất chiết khấu',
    '$PV(\\cdot)$: giá trị hiện tại – chia cho $(1 + r)^t$',
    '$V$: giá trị tài sản = tổng PV các dòng tiền + PV của $V_n$'],
  'gen-tuoidoi': [
    '$CP$: chi phí tái tạo/thay thế = chi phí chưa có lợi nhuận × (1 + tỷ lệ lợi nhuận nhà đầu tư)',
    '<b>Tỷ lệ HM</b> = tuổi đời hiệu quả / tuổi đời kinh tế',
    '$V$: giá trị còn lại = $CP \\times (1 - \\text{tỷ lệ HM})$'],
  'gen-ketcau': [
    '$H$: tỷ lệ hao mòn tổng hợp; $H_i$: hao mòn kết cấu $i$ (%); $T_i$: tỷ trọng kết cấu $i$ (%), tổng bằng 100',
    '$V$: giá trị còn lại = chi phí xây mới × $(1 - H)$'],
  'gen-vanhanh': [
    '$\\Delta C_{năm}$: chi phí vận hành tăng thêm mỗi năm = chênh lệch chi phí/sản phẩm × sản lượng năm',
    '<b>Sau thuế</b>: nhân $(1 - t)$, $t$ là thuế suất TNDN',
    '$HM$: hao mòn chức năng = khoản sau thuế × $\\dfrac{1-(1+r)^{-n}}{r}$; $r$: tỷ suất chiết khấu; $n$: tuổi đời kinh tế còn lại'],
  'gen-ngoaibien': [
    '$HM_{NB}$: hao mòn ngoại biên = thu nhập ròng bị mất mỗi năm / tỷ suất vốn hóa (thu nhập mất đi ổn định, lâu dài)'],
  'gen-loinhuan': [
    '<b>Tỷ lệ</b>: tỷ suất lợi nhuận bình quân = LNTT / (giá vốn + chi phí bán hàng + quản lý + tài chính) của các năm/doanh nghiệp khảo sát',
    '$LN$: lợi nhuận nhà sản xuất/nhà đầu tư = chi phí chưa có lợi nhuận × tỷ lệ bình quân',
    '$CP$: chi phí tái tạo/thay thế đã gồm lợi nhuận'],
  'gen-sosanh': [
    '<b>Mức giá chỉ dẫn</b>: giá TSSS sau điều chỉnh tất cả yếu tố',
    '<b>Chênh lệch</b>: (mức giá chỉ dẫn / trung bình − 1); phải ≤ 15%',
    '<b>Tổng điều chỉnh gộp</b>: tổng giá trị tuyệt đối các mức điều chỉnh; TSSS có gộp nhỏ nhất được chọn'],
  'gen-capm': [
    '$K_e$: chi phí vốn chủ sở hữu; $R_f$: lãi suất phi rủi ro; $R_m$: tỷ suất sinh lời thị trường; $\\beta$: hệ số rủi ro',
    '$WACC$: chi phí vốn bình quân = tỷ trọng vốn chủ × $K_e$ + tỷ trọng nợ × lãi vay × (1 − thuế suất TNDN)'],
  'gen-egim': [
    '$EGIM$: số nhân thu nhập hiệu quả = giá bán TSSS / thu nhập hiệu quả (EGI) của TSSS',
    '$R$: tỷ suất vốn hóa = (1 − tỷ lệ chi phí hoạt động) / EGIM'],
  'gen-mucdosudung': [
    '<b>Tỷ lệ HM</b>: hao mòn vật lý = mức độ đã sử dụng / mức độ sử dụng theo thiết kế',
    '$HM$: giá trị hao mòn = chi phí thay thế mới × tỷ lệ HM'],
  'gen-dieuchinh': [
    '$\\Delta$: mức điều chỉnh (bằng tiền) của từng yếu tố, có dấu',
    '<b>Gộp</b> $\\sum|\\Delta|$: tổng giá trị tuyệt đối; <b>Thuần</b> $\\sum\\Delta$: tổng có giữ dấu'],
  'gen-mortgage': [
    '$R_m$: hằng số thế chấp; $i$: lãi suất vay; $n$: thời hạn vay (năm)',
    '$DCR$: hệ số khả năng thanh toán nợ = NOI / số tiền trả nợ hằng năm',
    '$M$: tỷ lệ vốn vay trên tổng vốn đầu tư; $R$: tỷ suất vốn hóa'],
};
window.legendHtml = id => {
  const a = (window.LEGENDS || {})[id];
  return a && a.length ? '<div class="legend"><b>Trong đó:</b><ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul></div>' : '';
};
