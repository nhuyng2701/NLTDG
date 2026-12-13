window.THEORY = window.THEORY || [];
THEORY.push({
  id: 'ch7', no: 7, title: 'Cách tiếp cận từ thu nhập',
  pdf: 'docs/Bai 7 - CTC tu thu nhap.pdf',
  sections: [
    { h: 'Nội dung chính', html: `
<ol><li>Khái niệm và một số thuật ngữ</li><li>Phương pháp vốn hóa trực tiếp</li><li>Phương pháp dòng tiền chiết khấu (DCF – Discounted Cash Flow)</li></ol>
<p>Căn cứ: Chuẩn mực về <b>Cách tiếp cận từ thu nhập</b> (TT 32/2024/TT-BTC). Nguyên tắc nền tảng: <b>dự kiến lợi ích tương lai</b> – giá trị tài sản bằng giá trị hiện tại của các lợi ích tương lai mà tài sản mang lại.</p>` },
    { h: '1. Khái niệm và thuật ngữ', html: `
<div class="box"><b>Cách tiếp cận từ thu nhập</b> là cách thức xác định giá trị của tài sản thông qua việc <b>quy đổi dòng tiền trong tương lai</b> có được từ tài sản <b>về giá trị hiện tại</b>.</div>
<ul>
<li><b>Phương pháp vốn hóa trực tiếp</b>: quy đổi <b>dòng thu nhập thuần ổn định hằng năm</b> dự kiến về giá trị hiện tại thông qua <b>tỷ suất vốn hóa</b> phù hợp.</li>
<li><b>Phương pháp dòng tiền chiết khấu</b>: quy đổi <b>các dòng tiền trong tương lai</b> dự kiến về giá trị hiện tại thông qua <b>tỷ suất chiết khấu</b> phù hợp.</li>
<li><b>Tỷ suất vốn hóa</b>: tỷ suất phản ánh mối quan hệ giữa <b>thu nhập hoạt động thuần dự kiến trong một năm</b> và <b>giá trị tài sản</b>.</li>
<li><b>Tỷ suất chiết khấu</b>: tỷ suất dùng để chuyển đổi dòng thu nhập tương lai về giá trị hiện tại; phản ánh <b>giá trị thời gian của tiền</b> và <b>rủi ro</b> trong việc tạo ra thu nhập từ tài sản.</li>
<li><b>Giá trị tài sản cuối kỳ dự báo</b>: giá trị dự kiến của tài sản tại thời điểm kết thúc giai đoạn dự báo dòng tiền. Nếu tài sản được bán thanh lý cuối kỳ thì giá trị thanh lý là giá trị cuối kỳ.</li>
</ul>
<p><b>Áp dụng</b>: tài sản tạo ra thu nhập (BĐS cho thuê, khách sạn, văn phòng, doanh nghiệp, tài sản vô hình…). Vốn hóa trực tiếp khi thu nhập <b>ổn định, vô hạn hoặc rất dài</b>; DCF khi thu nhập <b>biến động</b>, có thời hạn.</p>` },
    { h: '2. Phương pháp vốn hóa trực tiếp', html: `
<div class="f">$$V = \\dfrac{I}{R}$$</div>
<p>V: giá trị tài sản; I: thu nhập hoạt động thuần (NOI); R: tỷ suất vốn hóa.</p>
<h4>Các bước</h4>
<ol><li>Ước tính thu nhập hoạt động thuần do tài sản mang lại;</li><li>Xác định tỷ suất vốn hóa;</li><li>Áp dụng công thức vốn hóa trực tiếp.</li></ol>
<h4>Bước 1 – Thu nhập hoạt động thuần</h4>
<div class="f">$$NOI = PGI - \\text{Thất thu (trống, rủi ro thanh toán)} - \\text{Chi phí hoạt động}$$</div>
<ul>
<li><b>Tổng thu nhập tiềm năng (PGI)</b>: tổng các khoản thu nhập ổn định hằng năm từ khai thác <b>hết công suất</b> tài sản.</li>
<li><b>Thất thu</b> do không sử dụng hết 100% công suất và rủi ro thanh toán = Tỷ lệ thất thu × Tổng thu nhập tiềm năng.</li>
<li><b>Thu nhập hiệu quả (EGI)</b> = PGI − Thất thu.</li>
<li><b>Chi phí hoạt động</b>: chi phí hằng năm cần thiết duy trì dòng thu nhập (quản lý, bảo trì, bảo hiểm, thuế đất, dự phòng thay thế…). <b>Không bao gồm</b>: hoàn trả tiền vay (gốc và lãi), <b>khấu hao</b>, thuế TNDN (nếu có).</li>
</ul>
<h4>Bước 2 – Tỷ suất vốn hóa</h4>
<p>Ba phương pháp: <b>so sánh</b>; <b>phân tích vốn vay – vốn đầu tư</b>; <b>phân tích khả năng thanh toán nợ</b>.</p>
<p><b>a) Phương pháp so sánh</b> – khảo sát ít nhất <b>03 tài sản so sánh</b> (giá giao dịch, mục đích sử dụng, điều khoản tài chính, điều kiện thị trường, thu nhập, chi phí hoạt động, tỷ lệ thất thu…).</p>
<p>Cách 1 – từ NOI và giá bán của TSSS:</p>
<div class="f">$$R = \\dfrac{\\text{Thu nhập hoạt động thuần}}{\\text{Giá bán}}$$</div>
<p>Cách 2 – từ thu nhập hiệu quả và giá giao dịch (số nhân thu nhập hiệu quả EGIM):</p>
<div class="f">$$R = \\dfrac{1 - \\text{Tỷ lệ chi phí hoạt động}}{\\text{Số nhân thu nhập hiệu quả}}$$</div>
<div class="f">$$\\text{Tỷ lệ CP hoạt động} = \\dfrac{\\text{Chi phí hoạt động}}{\\text{Tổng thu nhập hiệu quả}} ;\\quad EGIM = \\dfrac{\\text{Giá bán TSSS}}{\\text{Tổng thu nhập hiệu quả TSSS}}$$</div>
<p><b>b) Phương pháp phân tích vốn vay – vốn sở hữu</b> (bình quân gia quyền):</p>
<div class="f">$$R = M \\times R_m + (1 - M) \\times R_e$$</div>
<p>M: tỷ lệ vốn vay trên tổng vốn đầu tư; (1 − M): tỷ lệ vốn chủ sở hữu; R<sub>m</sub>: hệ số vốn hóa tiền vay (hằng số thế chấp); R<sub>e</sub>: tỷ suất vốn hóa vốn chủ sở hữu (= dòng tiền trước thuế cho chủ sở hữu / vốn chủ sở hữu).</p>
<div class="f">$$R_m = \\dfrac{i}{1 - (1+i)^{-n}}$$</div>
<p><b>c) Phương pháp phân tích khả năng thanh toán nợ</b>:</p>
<div class="f">$$R = DCR \\times M \\times R_m ;\\quad DCR = \\dfrac{NOI}{\\text{Nợ phải trả hằng năm (gốc + lãi)}}$$</div>
<p><b>Ví dụ:</b> Căn nhà cho thuê 50 tr/tháng, tỷ lệ trống 5%, chi phí hoạt động 20% thu nhập hiệu quả, R = 8%.<br>
PGI = 600; EGI = 600 × 95% = 570; NOI = 570 × 80% = 456 → V = 456 / 8% = <b>5.700 tr.đ</b>.</p>` },
    { h: '3. Phương pháp dòng tiền chiết khấu (DCF)', html: `
<div class="f">$$V = \\sum_{t=1}^{n} \\dfrac{CF_t}{(1+r)^t} + \\dfrac{V_n}{(1+r)^n}$$</div>
<p>V: giá trị thị trường của tài sản; CF<sub>t</sub>: thu nhập (dòng tiền) năm t; V<sub>n</sub>: giá trị thu hồi (cuối kỳ) của tài sản năm n; n: thời gian nắm giữ; r: tỷ suất chiết khấu.</p>
<h4>Các bước</h4>
<ol>
<li>Xác định <b>giai đoạn dự báo</b> dòng tiền;</li>
<li>Ước tính <b>dòng tiền thuần</b> (thu nhập từ tài sản − chi phí khai thác, vận hành);</li>
<li>Ước tính <b>giá trị tài sản cuối kỳ dự báo</b>;</li>
<li>Ước tính <b>tỷ suất chiết khấu</b> thích hợp;</li>
<li>Xác định giá trị tài sản theo công thức.</li>
</ol>
<h4>Bước 1 – Giai đoạn dự báo</h4>
<ul>
<li>Dòng tiền biến động không ổn định → giai đoạn dự báo <b>không nên quá dài</b> để ước tính tương đối chính xác.</li>
<li>Cần <b>đủ dài</b> để doanh nghiệp/tài sản đạt mức thu nhập tương đối ổn định.</li>
<li>Căn cứ: tuổi đời kinh tế của tài sản; giai đoạn dự định nắm giữ tài sản.</li>
</ul>
<h4>Bước 3 – Giá trị cuối kỳ (mô hình Gordon)</h4>
<div class="f">$$V_n = \\dfrac{CF_n \\times (1+g)}{r - g}$$</div>
<p>g: tốc độ tăng trưởng đều đặn sau kỳ dự báo (điều kiện r &gt; g).</p>
<h4>Bước 4 – Tỷ suất chiết khấu</h4>
<ul>
<li>Phụ thuộc vào <b>cơ sở giá trị</b>, <b>loại tài sản</b> và <b>các dòng tiền</b> được xem xét.</li>
<li>Ước lượng qua thông tin thị trường của tài sản tương tự – tỷ suất sinh lời trung bình (phương pháp thống kê); với doanh nghiệp: chi phí vốn chủ sở hữu (CAPM) hoặc WACC.</li>
</ul>
<div class="f">$$r = R_f + \\beta (R_m - R_f) \\qquad WACC = \\dfrac{E}{D+E} r_e + \\dfrac{D}{D+E} r_d (1 - t)$$</div>
<h4>Quan hệ giữa tỷ suất vốn hóa và chiết khấu</h4>
<div class="f">$$R = r - g$$</div>
<p><b>Ví dụ DCF:</b> Dòng tiền 3 năm: 100; 110; 120; giá bán cuối năm 3 là 1.500; r = 10%.<br>
V = 100/1,1 + 110/1,1² + 120/1,1³ + 1.500/1,1³ = 90,91 + 90,91 + 90,16 + 1.126,97 = <b>1.398,95</b>.</p>` },
    { h: 'Công thức giá trị thời gian của tiền (tham khảo)', html: `
<table>
<tr><th>Nội dung</th><th>Công thức</th></tr>
<tr><td>Giá trị hiện tại của một khoản tiền</td><td>$$PV = \\dfrac{FV}{(1+r)^n}$$</td></tr>
<tr><td>Giá trị hiện tại của dòng tiền đều (niên kim)</td><td>$$PV = A \\times \\dfrac{1-(1+r)^{-n}}{r}$$</td></tr>
<tr><td>Dòng tiền đều vô hạn</td><td>$$PV = \\dfrac{A}{r}$$</td></tr>
<tr><td>Dòng tiền tăng trưởng đều vô hạn</td><td>$$PV = \\dfrac{A_1}{r-g}$$</td></tr>
<tr><td>Lãi suất thực (Fisher)</td><td>$$1 + r_{danh\\,nghĩa} = (1 + r_{thực})(1 + \\text{lạm phát})$$</td></tr>
</table>` }
  ]
});
