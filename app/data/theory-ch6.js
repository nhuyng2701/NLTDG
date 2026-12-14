window.THEORY = window.THEORY || [];
THEORY.push({
  id: 'ch6', no: 6, title: 'Cách tiếp cận từ chi phí',
  pdf: 'docs/Bai 6 - CTC tu chi phi.pdf',
  sections: [
    { h: 'Nội dung chính', html: `
<ol><li>Khái niệm</li><li>Các thuật ngữ</li><li>Cách xác định các loại chi phí</li><li>Cách xác định giá trị hao mòn</li><li>Trường hợp áp dụng</li><li>Phương pháp chi phí thay thế</li><li>Phương pháp chi phí tái tạo</li><li>Phương pháp tổng cộng</li></ol>
<p>Căn cứ: Chuẩn mực thẩm định giá Việt Nam về <b>Cách tiếp cận từ chi phí</b> (TT 32/2024/TT-BTC). Nguyên tắc nền tảng: <b>thay thế</b> – người mua không trả nhiều hơn chi phí tạo ra tài sản có cùng tính hữu ích.</p>` },
    { h: '1. Khái niệm', html: `
<div class="box"><b>Cách tiếp cận từ chi phí</b> là cách thức xác định giá trị của tài sản thẩm định giá thông qua <b>chi phí tạo ra một tài sản có chức năng, công dụng giống hệt hoặc tương tự</b> với tài sản thẩm định giá và <b>hao mòn</b> của tài sản thẩm định giá.</div>` },
    { h: '2. Các thuật ngữ', html: `
<table>
<tr><th>Thuật ngữ</th><th>Định nghĩa (TT 32/2024)</th></tr>
<tr><td><b>Chi phí tái tạo</b></td><td>Chi phí tính tại thời điểm thẩm định giá để tạo ra hoặc có được tài sản <b>giống hệt</b> với tài sản thẩm định giá khi mới 100%.</td></tr>
<tr><td><b>Chi phí thay thế</b></td><td>Chi phí để tạo ra hoặc có được <b>tài sản thay thế</b> mới 100% tại thời điểm thẩm định giá.</td></tr>
<tr><td><b>Tài sản thay thế</b></td><td>Tài sản có chức năng tương tự và tính hữu dụng tương đương, được thiết kế, chế tạo, xây dựng với <b>công nghệ, nguyên vật liệu và kỹ thuật mới hơn</b>.</td></tr>
<tr><td><b>Hao mòn vật lý</b></td><td>Tổn thất tính hữu dụng do <b>hư hỏng về vật chất</b>, gây ra bởi tác động của thời gian và quá trình sử dụng thông thường.</td></tr>
<tr><td><b>Hao mòn chức năng</b></td><td>Tổn thất tính hữu dụng do sử dụng tài sản này <b>không mang lại hiệu quả như tài sản thay thế</b> (lỗi thời công nghệ, thiết kế).</td></tr>
<tr><td><b>Hao mòn ngoại biên</b></td><td>Tổn thất do các <b>nhân tố bên ngoài về kinh tế, vị trí</b>. Hao mòn do vị trí chỉ có ở bất động sản (và tài sản vô hình liên quan BĐS).</td></tr>
<tr><td><b>Tổng giá trị hao mòn</b></td><td>Tổng mức giảm giá trị do hao mòn vật lý, chức năng và ngoại biên tại thời điểm thẩm định giá.</td></tr>
<tr><td><b>Tuổi đời kinh tế</b></td><td>Thời gian sử dụng tài sản phát huy được hiệu quả kinh tế (tính từ khi mới 100% đưa vào sử dụng).</td></tr>
<tr><td><b>Tuổi đời thực tế</b></td><td>Số năm từ khi tài sản mới 100% đưa vào sử dụng đến thời điểm thẩm định giá.</td></tr>
<tr><td><b>Tuổi đời hiệu quả</b></td><td>Số năm thể hiện <b>thực trạng</b> của tài sản tại thời điểm thẩm định giá; phụ thuộc tình trạng duy trì, bảo dưỡng.</td></tr>
<tr><td><b>Tuổi đời vật lý</b></td><td>Số năm tài sản có thể sử dụng trước khi không còn khả năng sử dụng do hư hỏng vật lý (chưa tính lỗi thời chức năng, yếu tố bên ngoài).</td></tr>
</table>
<div class="f">$$\\text{Tuổi đời kinh tế} = \\text{Tuổi đời hiệu quả} + \\text{Tuổi đời kinh tế còn lại}$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Tuổi đời kinh tế</b>: tổng số năm tài sản còn mang lại hiệu quả kinh tế, tính từ lúc mới 100%</li><li><b>Tuổi đời hiệu quả</b>: số năm "tương đương" phản ánh tình trạng thực tế (có thể khác tuổi đời thực tế nếu bảo dưỡng tốt hoặc kém)</li><li><b>Tuổi đời kinh tế còn lại</b>: số năm tài sản còn tiếp tục tạo ra giá trị kể từ thời điểm thẩm định giá</li></ul></div>
<p><b>Hao mòn có thể khắc phục được</b> nếu: (a) chi phí khắc phục ≤ giá trị tăng thêm do khắc phục; hoặc (b) chi phí khắc phục &gt; giá trị tăng thêm nhưng việc khắc phục là cần thiết để duy trì giá trị các bộ phận khác.</p>
<div class="tip">Bảo dưỡng tốt → tuổi đời hiệu quả &lt; tuổi đời thực tế. Bảo dưỡng kém → tuổi đời hiệu quả &gt; tuổi đời thực tế.</div>` },
    { h: '3. Thành phần và cách xác định chi phí', html: `
<p><b>Thành phần</b> của chi phí tái tạo, chi phí thay thế:</p>
<div class="cols"><ul>
<li>Chi phí vật liệu</li><li>Chi phí máy thiết bị</li><li>Chi phí nghiên cứu, thử nghiệm</li><li>Chi phí nhân công</li><li>Chi phí vận chuyển</li><li>Chi phí tư vấn</li><li>Chi phí thiết kế</li><li>Chi phí quản lý</li></ul><ul>
<li>Chi phí tài chính trong thời gian sản xuất, thi công</li><li>Thuế không hoàn lại</li><li>Chi phí lắp đặt, chạy thử</li><li>Lợi nhuận nhà thầu</li><li><b>Lợi nhuận của nhà sản xuất/nhà đầu tư</b></li><li>Các khoản thuế, phí phải nộp theo quy định</li></ul></div>
<p class="note">Thuế được hoàn lại (ví dụ VAT đầu vào được khấu trừ) <b>không</b> tính vào chi phí.</p>
<h4>Phương pháp ước tính chi phí</h4>
<ul>
<li><b>Phương pháp so sánh theo đơn vị</b>: xác định tổng chi phí trên cơ sở tổng chi phí xây dựng của công trình tương tự thông qua so sánh các chỉ tiêu kinh tế – kỹ thuật (ví dụ: đơn giá/m² sàn).</li>
<li><b>Phương pháp ước tính chi phí theo hạng mục công trình</b>: cộng chi phí của tất cả các hạng mục công trình.</li>
<li><b>Phương pháp khảo sát số liệu</b>: ước tính dựa trên bản vẽ thiết kế kỹ thuật thi công và bảng dự toán thiết kế (chi tiết nhất).</li>
</ul>
<h4>Lưu ý khi xác định</h4>
<ul>
<li>Chi phí tái tạo/thay thế phải gắn với <b>cơ sở giá trị</b> và các <b>giả thiết</b> của cuộc thẩm định giá.</li>
<li>Xác định trên cơ sở thông tin thị trường <b>tại thời điểm thẩm định giá</b>, trừ khi pháp luật quy định theo định mức, đơn giá, suất vốn đầu tư.</li>
<li>Chi phí tái tạo: không tìm được vật liệu, máy giống hệt → có thể dùng loại <b>tương tự</b>.</li>
<li>Chi phí thay thế: xác định tài sản thay thế trên cơ sở hiểu biết về <b>chức năng, công dụng</b> của tài sản thẩm định giá.</li>
</ul>
<h4>Lợi nhuận của nhà sản xuất/nhà đầu tư</h4>
<ol>
<li><b>Bước 1</b>: Xác định tỷ lệ bình quân của <b>lợi nhuận trước thuế TNDN</b> trên tổng (giá vốn hàng bán + chi phí bán hàng + chi phí QLDN + chi phí tài chính) trong <b>tối thiểu 03 năm</b> gần nhất, của <b>ít nhất 03 doanh nghiệp</b> sản xuất kinh doanh tài sản giống hệt/thay thế (số liệu BCTC đã kiểm toán).</li>
<li><b>Bước 2</b>: Lợi nhuận = tỷ lệ ở bước 1 × chi phí tái tạo/thay thế (<b>chưa</b> bao gồm lợi nhuận).</li>
</ol>
<div class="f">$$\\text{LN NSX/NĐT} = \\overline{\\left(\\dfrac{\\text{LNTT}}{\\text{GVHB} + \\text{CPBH} + \\text{CPQLDN} + \\text{CPTC}}\\right)} \\times \\text{Chi phí chưa có LN}$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>LN NSX/NĐT</b>: lợi nhuận của nhà sản xuất / nhà đầu tư cộng vào chi phí tạo lập tài sản</li><li><b>LNTT</b>: lợi nhuận trước thuế; <b>GVHB</b>: giá vốn hàng bán; <b>CPBH</b>: chi phí bán hàng; <b>CPQLDN</b>: chi phí quản lý doanh nghiệp; <b>CPTC</b>: chi phí tài chính (lấy từ báo cáo tài chính của các doanh nghiệp cùng ngành)</li><li>Dấu gạch ngang trên: lấy <b>bình quân</b> tỷ suất này của các doanh nghiệp/năm khảo sát</li><li><b>Chi phí chưa có LN</b>: tổng chi phí trực tiếp + gián tiếp để tạo ra tài sản, chưa cộng lợi nhuận</li></ul></div>
<p>Không xác định được → dùng định mức do cơ quan nhà nước ban hành (nếu có).</p>` },
    { h: '4. Cách xác định giá trị hao mòn', html: `
<p>Ba kỹ thuật: <b>kỹ thuật so sánh</b>, <b>kỹ thuật tuổi đời</b>, <b>kỹ thuật tổng cộng</b>.</p>
<h4>a) Kỹ thuật so sánh</h4>
<p>Xác định giá trị hao mòn thông qua giá trị hao mòn của các tài sản so sánh giao dịch trên thị trường:</p>
<ol>
<li>Chọn <b>ít nhất 02 tài sản tương tự</b> đã giao dịch/chào bán trong <b>không quá 01 năm</b> đến thời điểm thẩm định giá;</li>
<li>Điều chỉnh giá giao dịch → mức giá chỉ dẫn (BĐS: loại trừ giá trị quyền sử dụng đất);</li>
<li>Xác định chi phí tạo ra tài sản tương tự mới (đã có lợi nhuận NSX/NĐT);</li>
<li>Hao mòn TSSS = (3) − (2); Tỷ lệ hao mòn = Hao mòn / Chi phí mới → suy ra tỷ lệ hao mòn tài sản thẩm định giá;</li>
<li>Tổng hao mòn = Chi phí thay thế (tái tạo) × tỷ lệ hao mòn.</li>
</ol>
<h4>b) Kỹ thuật tuổi đời</h4>
<div class="f">$$\\text{Tỷ lệ hao mòn} = \\dfrac{\\text{Tuổi đời hiệu quả}}{\\text{Tuổi đời kinh tế}} \\times 100\\%$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Tỷ lệ hao mòn</b>: phần trăm giá trị đã mất do hao mòn; giá trị còn lại = chi phí mới × (1 − tỷ lệ hao mòn)</li><li><b>Tuổi đời hiệu quả</b>, <b>tuổi đời kinh tế</b>: như định nghĩa ở trên (đơn vị: năm)</li></ul></div>
<p>Tổng giá trị hao mòn = Chi phí thay thế (tái tạo) × Tỷ lệ hao mòn.</p>
<h4>c) Kỹ thuật tổng cộng</h4>
<p>Tổng giá trị hao mòn (hao mòn lũy kế) = hao mòn <b>vật lý</b> + hao mòn <b>chức năng</b> + hao mòn <b>ngoại biên</b>.</p>
<div class="f">$$\\text{Tổng hao mòn} = HM_{\\text{vật lý}} + HM_{\\text{chức năng}} + HM_{\\text{ngoại biên}}$$</div><div class="legend"><b>Trong đó:</b><ul><li>$HM_{\\text{vật lý}}$: giảm giá trị do sử dụng, thời gian, thời tiết (hư hỏng vật chất)</li><li>$HM_{\\text{chức năng}}$: giảm giá trị do lỗi thời về thiết kế, công nghệ, công suất so với tài sản thay thế</li><li>$HM_{\\text{ngoại biên}}$: giảm giá trị do yếu tố bên ngoài tài sản (quy hoạch, môi trường, nhu cầu thị trường)</li></ul></div>` },
    { h: 'Hao mòn vật lý', html: `
<p>Xác định theo một trong các cách:</p>
<ol type="a">
<li><b>Có thể khắc phục</b>: = chi phí khắc phục, sửa chữa (mua bộ phận mới, tháo dỡ bộ phận cũ…) − thu nhập thanh lý bộ phận cũ.</li>
<li>Theo <b>giá trị sử dụng</b>:
<div class="f">$$\\text{Tỷ lệ HM vật lý} = \\dfrac{\\text{Mức độ đã sử dụng}}{\\text{Mức độ sử dụng thiết kế}} \\times 100\\%$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Mức độ đã sử dụng</b>: số giờ chạy, số km, số sản phẩm… tài sản đã thực hiện</li><li><b>Mức độ sử dụng thiết kế</b>: tổng số giờ / km / sản phẩm theo thiết kế của nhà sản xuất</li></ul></div></li>
<li>Theo <b>tuổi đời hiệu quả và tuổi đời vật lý</b>:
<div class="f">$$\\text{Tỷ lệ HM vật lý} = \\dfrac{\\text{Tuổi đời hiệu quả}}{\\text{Tuổi đời vật lý}} \\times 100\\%$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Tuổi đời vật lý</b>: số năm tài sản có thể sử dụng được về mặt vật chất trước khi hư hỏng</li></ul></div></li>
<li>Theo <b>mức độ hao mòn các kết cấu chính</b> (dựa ý kiến chuyên gia):
<div class="f">$$H = \\dfrac{\\sum_{i=1}^{n} H_{i} \\times T_{i}}{\\sum_{i=1}^{n} T_{i}}$$</div><div class="legend"><b>Trong đó:</b><ul><li>$H$: tỷ lệ hao mòn tổng hợp của cả công trình (%)</li><li>$H_i$: tỷ lệ hao mòn của kết cấu chính thứ $i$ (móng, tường, sàn, mái…), do thẩm định viên đánh giá (%)</li><li>$T_i$: tỷ trọng giá trị của kết cấu $i$ trong tổng giá trị công trình (%)</li><li>$n$: số kết cấu chính được đánh giá. Chất lượng còn lại $= 1 - H$</li></ul></div>
<p>H: tỷ lệ hao mòn vật lý của tài sản (%); H<sub>i</sub>: hao mòn của kết cấu chính thứ i (%); T<sub>i</sub>: tỷ trọng của kết cấu chính i trong tổng giá trị; n: số kết cấu chính.</p></li>
</ol>
<p>Giá trị HM vật lý = Chi phí thay thế (tái tạo) × Tỷ lệ HM vật lý.</p>
<p><b>Ví dụ:</b> Móng (T = 10%, hao mòn 20%), khung cột (T = 30%, 30%), tường (T = 20%, 40%), mái (T = 40%, 50%):<br>
H = (10×20 + 30×30 + 20×40 + 40×50)/100 = (200 + 900 + 800 + 2.000)/100 = <b>39%</b>.</p>` },
    { h: 'Hao mòn chức năng', html: `
<p>Gồm: <b>hao mòn do chi phí vốn cao</b> và <b>hao mòn do chi phí vận hành cao</b>.</p>
<ul>
<li><b>Có thể khắc phục</b>: = tổng chi phí khắc phục − thu nhập thanh lý bộ phận tháo dỡ (nếu có).</li>
<li><b>Do chi phí vốn cao</b> (không khắc phục được): thay đổi thiết kế, nguyên liệu, công nghệ → tài sản thay thế có chi phí đầu tư thấp hơn. Xác định:
<div class="f">$$HM_{\\text{vốn cao}} = \\text{Chi phí tái tạo} - \\text{Chi phí thay thế}\\quad(\\text{khi CP tái tạo} > \\text{CP thay thế})$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Chi phí tái tạo</b>: chi phí làm lại bản sao giống hệt tài sản; <b>Chi phí thay thế</b>: chi phí tạo tài sản cùng công dụng bằng công nghệ hiện tại</li><li>$HM_{\\text{vốn cao}}$: phần chi phí "thừa" do thiết kế/vật liệu lỗi thời</li></ul></div>
<p class="note">Vì vậy ở <b>phương pháp chi phí thay thế</b>, tổng hao mòn <b>không bao gồm</b> phần hao mòn chức năng đã phản ánh trong chi phí thay thế.</p></li>
<li><b>Do chi phí vận hành cao</b> (không khắc phục được): công nghệ, năng suất vượt trội → tài sản thay thế có chi phí vận hành thấp hơn. Các bước:
<ol>
<li>Chi phí vận hành/đơn vị sản phẩm của tài sản thẩm định giá và của tài sản thay thế → chênh lệch;</li>
<li>Ước tính tuổi đời kinh tế còn lại;</li>
<li>Chênh lệch chi phí vận hành hằng năm = sản lượng năm × chênh lệch/đơn vị;</li>
<li>Giảm trừ tác động thuế TNDN: × (1 − t);</li>
<li>Hiện tại hóa về thời điểm thẩm định giá với tỷ suất chiết khấu phù hợp.</li>
</ol>
<div class="f">$$HM_{\\text{vận hành}} = \\Delta C \\times (1 - t) \\times \\dfrac{1 - (1+r)^{-n}}{r}$$</div><div class="legend"><b>Trong đó:</b><ul><li>$\\Delta C$: chênh lệch chi phí vận hành mỗi năm giữa tài sản thẩm định giá và tài sản thay thế (= sản lượng năm × chênh lệch chi phí / đơn vị)</li><li>$t$: thuế suất thuế TNDN; $(1 - t)$ là phần thiệt hại thực sau thuế</li><li>$r$: tỷ suất chiết khấu; $n$: tuổi đời kinh tế còn lại (năm)</li><li>$\\dfrac{1-(1+r)^{-n}}{r}$: hệ số hiện giá dòng tiền đều (PVA)</li></ul></div></li>
<li>Cần lập luận chặt chẽ để <b>tránh tính trùng</b>.</li>
</ul>` },
    { h: 'Hao mòn ngoại biên', html: `
<ul>
<li>Gồm <b>hao mòn kinh tế</b> và <b>giảm giá do vị trí</b>; thường <b>không thể khắc phục</b> được.</li>
<li>Xác định <b>sau</b> hao mòn vật lý và chức năng (do yếu tố bên ngoài, không phụ thuộc tài sản).</li>
<li>Ước tính qua: (a) <b>phân tích thông tin thị trường</b> (tài sản tương tự giao dịch thành công); (b) <b>vốn hóa trực tiếp thu nhập bị mất đi</b>; hoặc chiết trừ HM vật lý và chức năng ra khỏi tổng hao mòn.</li>
<li>Thu nhập mất đi ổn định → vốn hóa với tỷ suất vốn hóa phù hợp; biến động → dòng tiền chiết khấu.</li>
</ul>
<div class="f">$$HM_{\\text{ngoại biên}} = \\dfrac{\\text{Thu nhập mất đi hằng năm}}{R}\\quad\\text{hoặc}\\quad \\sum_{t=1}^{n} \\dfrac{L_t}{(1+r)^t}$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Thu nhập mất đi hằng năm</b>: thu nhập ròng bị giảm do yếu tố bên ngoài (ổn định, kéo dài)</li><li>$R$: tỷ suất vốn hóa (dùng khi thu nhập mất đi ổn định, vô thời hạn)</li><li>$L_t$: thu nhập bị mất ở năm $t$ (dùng khi thu nhập mất đi biến động); $r$: tỷ suất chiết khấu; $n$: số năm còn chịu ảnh hưởng</li></ul></div>` },
    { h: '5. Trường hợp áp dụng', html: `
<p>Cách tiếp cận từ chi phí thường được áp dụng khi:</p>
<ol>
<li><b>Không có đủ thông tin thị trường</b> để áp dụng cách tiếp cận từ thị trường và từ thu nhập (tài sản chuyên dùng, ít giao dịch: nhà máy, trường học, bệnh viện, nhà thờ…);</li>
<li>Có dự định tạo ra một <b>tài sản mới</b> hoặc thẩm định giá công trình mới xây dựng, tài sản mới chế tạo;</li>
<li><b>So sánh, đối chiếu</b> với các cách tiếp cận khác.</li>
</ol>
<p><b>Ưu điểm</b>: dùng khi thiếu dữ liệu thị trường; phù hợp tài sản chuyên dùng, mục đích bảo hiểm, đấu thầu. <b>Nhược điểm</b>: chi phí không đồng nghĩa với giá trị; ước tính hao mòn (đặc biệt chức năng, ngoại biên) mang tính chủ quan; cần nhiều dữ liệu kỹ thuật.</p>` },
    { h: '6–7. Phương pháp chi phí thay thế & chi phí tái tạo', html: `
<h4>Phương pháp chi phí thay thế</h4>
<div class="f">$$\\text{Giá trị ước tính} = \\text{Chi phí thay thế (gồm LN NSX/NĐT)} - \\text{Tổng hao mòn}^{*}$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Chi phí thay thế</b>: chi phí trực tiếp + gián tiếp + lợi nhuận nhà sản xuất/nhà đầu tư để tạo ra tài sản cùng công dụng</li><li><b>Tổng hao mòn</b>: hao mòn vật lý + chức năng + ngoại biên tại thời điểm thẩm định giá</li></ul></div>
<p>(*) Tổng giá trị hao mòn <b>không bao gồm</b> phần hao mòn chức năng đã được phản ánh trong chi phí thay thế.</p>
<h4>Phương pháp chi phí tái tạo</h4>
<div class="f">$$\\text{Giá trị ước tính} = \\text{Chi phí tái tạo (gồm LN NSX/NĐT)} - \\text{Tổng hao mòn}$$</div><div class="legend"><b>Trong đó:</b><ul><li><b>Chi phí tái tạo</b>: chi phí tạo ra bản sao giống hệt (cùng vật liệu, thiết kế), đã gồm lợi nhuận nhà sản xuất/nhà đầu tư</li></ul></div>
<table>
<tr><th></th><th>Chi phí tái tạo</th><th>Chi phí thay thế</th></tr>
<tr><td>Tài sản được tạo ra</td><td>Giống hệt (bản sao)</td><td>Cùng chức năng, công nghệ mới hơn</td></tr>
<tr><td>Hao mòn chức năng</td><td>Phải trừ đầy đủ</td><td>Một phần đã loại trừ sẵn</td></tr>
<tr><td>Khi dùng</td><td>Tài sản còn sản xuất/xây được giống hệt, công trình lịch sử</td><td>Tài sản lỗi thời, phổ biến hơn trong thực tế</td></tr>
</table>
<h4>8. Phương pháp tổng cộng (phương pháp tài sản)</h4>
<p>Xác định giá trị tài sản bằng cách <b>cộng các giá trị riêng lẻ của các bộ phận</b>; thường áp dụng cho doanh nghiệp hoặc tài sản mà giá trị phụ thuộc chủ yếu vào các bộ phận cấu thành.</p>
<div class="f">$$\\text{Giá trị ước tính} = \\sum_{i=1}^{n} V_i$$</div><div class="legend"><b>Trong đó:</b><ul><li>$V_i$: giá trị riêng lẻ của bộ phận / tài sản thành phần thứ $i$ (đất, nhà xưởng, máy móc, tài sản vô hình…)</li><li>$n$: số bộ phận được cộng lại</li></ul></div>
<p>V<sub>i</sub>: giá trị bộ phận cấu thành thứ i (xác định theo các cách tiếp cận phù hợp); n: tổng số bộ phận.</p>` },
    { h: 'Bài tập mẫu: Dây chuyền nước uống đóng chai (lời giải)', html: `
<p><b>Đề:</b> Công ty TNHH Nước uống ABC (TP.HCM) cần thẩm định giá toàn bộ dây chuyền sản xuất nước uống đóng chai để <b>quản trị</b>. Dây chuyền nhập khẩu Trung Quốc, đưa vào sử dụng 01/2020, công suất thiết kế 6.000 chai/giờ. Thời điểm thẩm định giá 11/2026. Chi phí các bộ phận (triệu đồng): RO 850; vận chuyển 100; lắp đặt, chạy thử 150; máy thổi chai 1.200; máy chiết rót 1.500; máy dán nhãn 450; máy màng co 550; băng tải 350; PLC 300; thiết kế, quản lý dự án 50. Tháng 05/2024 hư hỏng nặng đã sửa chữa, thay linh kiện. Tuổi đời kinh tế 15 năm. Công suất thực tế 5.000 chai/giờ; chi phí điện năng tăng thêm 100 tr/năm; tổn thất thu nhập ròng do nhu cầu giảm 80 tr/năm. Lợi nhuận nhà đầu tư 10%. Tỷ suất chiết khấu 12%.</p>
<h4>Câu 1 – Tài sản, mục đích, phương pháp</h4>
<ul>
<li><b>Tài sản thẩm định giá</b>: toàn bộ dây chuyền sản xuất nước uống đóng chai (động sản – máy móc thiết bị chuyên dùng), gồm các máy và chi phí vận chuyển, lắp đặt, thiết kế để đưa dây chuyền vào hoạt động.</li>
<li><b>Mục đích</b>: xác định giá trị tài sản để <b>quản trị</b> nội bộ doanh nghiệp. Cơ sở giá trị: giá trị thị trường (tài sản tiếp tục sử dụng).</li>
<li><b>Phương pháp</b>: <b>Cách tiếp cận từ chi phí – phương pháp chi phí tái tạo</b>, vì: dây chuyền chuyên dùng, ít giao dịch trên thị trường (khó áp dụng so sánh); khó tách dòng thu nhập riêng của dây chuyền (khó áp dụng thu nhập); đề cho đủ dữ liệu chi phí của <b>chính các bộ phận giống hệt</b> và thông tin để tính đủ 3 loại hao mòn (vật lý, chức năng, ngoại biên).</li>
</ul>
<h4>Câu 2 – Tổng chi phí</h4>
<div class="f">$$C_{\\text{chưa LN}} = 850+100+150+1.200+1.500+450+550+350+300+50 = 5.500$$</div>
<div class="f">$$\\text{LN nhà đầu tư} = 10\\% \\times 5.500 = 550 \\;\\Rightarrow\\; \\text{Chi phí tái tạo} = 6.050 \\text{ (tr.đ)}$$</div>
<h4>Câu 3 – Tổng hao mòn (kỹ thuật tổng cộng)</h4>
<p><b>Hao mòn vật lý</b> (kỹ thuật tuổi đời): từ 01/2020 đến 11/2026 = 6 năm 10 tháng ≈ 6,833 năm. Dây chuyền hư hỏng nặng năm 2024 nhưng đã sửa chữa, thay linh kiện nên giả định tuổi đời hiệu quả ≈ tuổi đời thực tế.</p>
<div class="f">$$\\text{Tỷ lệ HM vật lý} = \\dfrac{6{,}833}{15} = 45{,}56\\% \\;\\Rightarrow\\; HM_{VL} = 6.050 \\times 45{,}56\\% \\approx 2.756{,}1$$</div>
<p><b>Hao mòn chức năng</b> (chi phí vận hành cao – điện năng): tuổi đời kinh tế còn lại n = 15 − 6,833 = 8,167 năm.</p>
<div class="f">$$PVA = \\dfrac{1-(1+12\\%)^{-8{,}167}}{12\\%} = 5{,}0306 \\;\\Rightarrow\\; HM_{CN} = 100 \\times 5{,}0306 \\approx 503{,}1$$</div>
<p><b>Hao mòn ngoại biên</b> (kinh tế – nhu cầu giảm): hiện tại hóa thu nhập mất đi trong tuổi đời còn lại.</p>
<div class="f">$$HM_{NB} = 80 \\times 5{,}0306 \\approx 402{,}4$$</div>
<div class="f">$$\\text{Tổng hao mòn} = 2.756{,}1 + 503{,}1 + 402{,}4 \\approx 3.661{,}6 \\text{ (tr.đ)}$$</div>
<h4>Câu 4 – Giá trị tài sản</h4>
<div class="f">$$V = 6.050 - 3.661{,}6 \\approx 2.388{,}4 \\text{ triệu đồng}$$</div>
<p class="note">Lưu ý biến thể: nếu dùng năm tròn (n = 8 năm, PVA = 4,9676) thì HM chức năng ≈ 496,8; ngoại biên ≈ 397,4. Nếu đề cho thuế suất TNDN t thì HM chức năng nhân thêm (1 − t). Công suất giảm (5.000/6.000) là dấu hiệu lỗi thời công nghệ, đã được lượng hóa qua chi phí điện năng tăng thêm – không trừ thêm để tránh tính trùng.</p>` }
  ]
});
