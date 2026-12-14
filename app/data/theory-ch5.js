window.THEORY = window.THEORY || [];
THEORY.push({
  id: 'ch5', no: 5, title: 'Cách tiếp cận từ thị trường',
  pdf: 'docs/Bai 5 - CTC tu thi truong.pdf',
  sections: [
    { h: '1. Khái niệm', html: `
<div class="box"><b>Cách tiếp cận từ thị trường</b> xác định giá trị của tài sản thẩm định giá thông qua việc <b>so sánh</b> tài sản thẩm định giá với các <b>tài sản so sánh đã có các thông tin về giá trên thị trường</b>; trường hợp thẩm định giá doanh nghiệp được sử dụng thêm các thông tin về giá của chính tài sản thẩm định giá. <i>(TT 32/2024 – Chuẩn mực Cách tiếp cận từ thị trường)</i></div>
<p>Gồm các phương pháp: <b>phương pháp so sánh</b>; <b>phương pháp tỷ số bình quân</b> và <b>phương pháp giá giao dịch</b> – hai phương pháp sau <b>chỉ áp dụng đối với thẩm định giá doanh nghiệp</b>.</p>
<p><b>Nguyên tắc nền tảng:</b> nguyên tắc <b>thay thế</b> – người mua thận trọng không trả giá cao hơn chi phí để mua một tài sản thay thế có cùng độ hữu ích.</p>` },
    { h: '2. Một số thuật ngữ', html: `
<ul>
<li><b>Tài sản so sánh (TSSS)</b>: tài sản <b>giống hệt</b> hoặc tài sản <b>tương tự</b> với tài sản thẩm định giá.</li>
<li><b>Tài sản tương tự</b>: tài sản <b>cùng loại</b> và tương đồng về mục đích sử dụng, công dụng, đặc điểm pháp lý, đặc điểm kinh tế – kỹ thuật, đặc trưng cơ bản và các yếu tố khác.</li>
<li><b>Mức giá chỉ dẫn</b>: mức giá của TSSS <b>sau khi đã được điều chỉnh</b> theo sự khác biệt về các yếu tố so sánh với tài sản thẩm định giá.</li>
<li><b>Tổng giá trị điều chỉnh thuần</b>: tổng mức điều chỉnh <b>có tính đến dấu</b> âm (giảm) và dương (tăng) – không xét giá trị tuyệt đối.</li>
<li><b>Tổng giá trị điều chỉnh gộp</b>: tổng mức điều chỉnh tính theo <b>giá trị tuyệt đối</b>.</li>
</ul>
<div class="f">$$\\text{Điều chỉnh thuần} = \\sum_i \\Delta_i \\qquad \\text{Điều chỉnh gộp} = \\sum_i |\\Delta_i|$$</div><div class="legend"><b>Trong đó:</b><ul><li>$\\Delta_i$: mức điều chỉnh (bằng tiền) của yếu tố so sánh thứ $i$; mang dấu <b>+</b> khi TSSS kém hơn tài sản thẩm định giá, dấu <b>−</b> khi TSSS tốt hơn</li><li>$\\sum_i \\Delta_i$ (thuần): cộng các mức điều chỉnh <b>có giữ dấu</b> → cho biết giá TSSS tăng hay giảm bao nhiêu sau điều chỉnh</li><li>$\\sum_i |\\Delta_i|$ (gộp): cộng <b>giá trị tuyệt đối</b> các mức điều chỉnh → đo mức độ khác biệt; TSSS có tổng gộp nhỏ nhất được ưu tiên khi thống nhất mức giá</li></ul></div>` },
    { h: '3. Phương pháp so sánh – điều kiện áp dụng', html: `
<p>Phương pháp so sánh xác định giá trị dựa trên cơ sở <b>đối chiếu, phân tích và đánh giá các yếu tố so sánh</b> của các TSSS với tài sản thẩm định giá, từ đó <b>điều chỉnh mức giá của các TSSS</b> làm cơ sở ước tính giá trị.</p>
<p>Áp dụng cho tài sản có <b>hoạt động chuyển nhượng hoặc chào mua/chào bán công khai</b> trên thị trường: thu thập được <b>ít nhất 03 TSSS</b> từ các tổ chức, cá nhân khác nhau, gần thời điểm và địa điểm thẩm định giá.</p>
<h4>Nội dung thực hiện (5 bước)</h4>
<ol type="a">
<li>Khảo sát và thu thập thông tin về TSSS;</li>
<li>Phân tích thông tin;</li>
<li>Điều chỉnh sự khác biệt giữa tài sản thẩm định giá và TSSS;</li>
<li>Xác định mức giá chỉ dẫn của các TSSS;</li>
<li>Xác định mức giá của tài sản thẩm định giá.</li>
</ol>` },
    { h: 'a) Khảo sát và thu thập thông tin TSSS', html: `
<p>Thông tin gồm: đặc điểm pháp lý, kinh tế – kỹ thuật của TSSS; mức giá TSSS; thời điểm, địa điểm và các bên tham gia chuyển nhượng/chào mua/chào bán; các điều kiện kèm theo mức giá…</p>
<div class="box">Số lượng thông tin phải đảm bảo <b>ít nhất 03 TSSS</b> có thời điểm chuyển nhượng hoặc chào mua/chào bán diễn ra tại hoặc gần nhất với thời điểm thẩm định giá nhưng <b>không quá 24 tháng</b> tính từ thời điểm thẩm định giá trở về trước.</div>
<ul>
<li>Nếu giá biến động trong khoảng thời gian đó → điều chỉnh giá TSSS <b>về thời điểm thẩm định giá</b> trước khi điều chỉnh theo các yếu tố so sánh.</li>
<li>Giá chào bán/chào mua cần phân tích, điều chỉnh về mức giá giao dịch thành công phổ biến trước khi sử dụng.</li>
<li>Ưu tiên TSSS gần nhất, <b>không bị giới hạn bởi địa giới hành chính cấp xã, huyện</b> trong tỉnh; mở rộng ngoài tỉnh phải nêu lý do.</li>
<li>Thông tin internet phải từ website chính thức; báo giá phải có tên, địa chỉ, MST, đóng dấu, thời điểm và hiệu lực.</li>
</ul>` },
    { h: 'b) Phân tích thông tin', html: `
<p>Phân tích nhằm rút ra điểm <b>tương tự</b> và <b>khác biệt</b>, <b>lợi thế</b> và <b>bất lợi</b> theo các yếu tố so sánh (YTSS). YTSS gồm <b>định tính</b> và <b>định lượng</b>: đặc điểm pháp lý, tình trạng giao dịch, đặc điểm kinh tế – kỹ thuật…</p>
<ul>
<li><b>Phân tích định lượng</b>: phân tích theo cặp, thống kê, hồi quy, phân tích chi phí… → mức điều chỉnh bằng <b>số tiền</b> hoặc <b>%</b>.</li>
<li><b>Phân tích định tính</b>: so sánh tương quan, xếp hạng, phỏng vấn các bên liên quan.</li>
</ul>` },
    { h: 'c) Điều chỉnh sự khác biệt', html: `
<ul>
<li>Điều chỉnh các YTSS <b>định lượng trước</b>, <b>định tính sau</b>.</li>
<li><b>Đối tượng điều chỉnh</b>: giá đã chuyển nhượng/chào mua/chào bán (sau khi điều chỉnh về mức giá giao dịch thành công phổ biến).</li>
<li><b>Căn cứ điều chỉnh</b>: chênh lệch các YTSS giữa TSSS và tài sản thẩm định giá.</li>
</ul>
<h4>Nguyên tắc điều chỉnh</h4>
<p>Lấy tài sản thẩm định giá <b>làm chuẩn</b>; khi điều chỉnh một yếu tố thì cố định các yếu tố còn lại.</p>
<table>
<tr><th>Tình huống</th><th>Điều chỉnh giá TSSS</th></tr>
<tr><td>Yếu tố ở <b>TSSS kém hơn</b> tài sản thẩm định giá (tức TS TĐG vượt trội)</td><td><b>Tăng (+)</b></td></tr>
<tr><td>Yếu tố ở <b>TSSS vượt trội hơn</b> tài sản thẩm định giá (tức TS TĐG kém hơn)</td><td><b>Giảm (−)</b></td></tr>
<tr><td>Giống nhau</td><td>Giữ nguyên</td></tr>
</table>
<p>Mỗi điều chỉnh phải được chứng minh bằng chứng cứ thị trường.</p>
<h4>Phương thức điều chỉnh</h4>
<ul>
<li><b>Theo số tiền tuyệt đối</b>: khi chênh lệch tính được thành một khoản tiền cụ thể (ví dụ chi phí xây thêm 1 tầng, diện tích chênh lệch × đơn giá).</li>
<li><b>Theo tỷ lệ %</b>: khi chỉ ước lượng được mức tương đối (vị trí, hướng, môi trường…).</li>
</ul>
<h4>Công thức điều chỉnh</h4>
<div class="f">$$\\text{Tỷ lệ điều chỉnh} = \\dfrac{a_{TĐ}}{a_{SS}} - 1 \\qquad \\Delta = P_{SS} \\times \\text{Tỷ lệ điều chỉnh} \\qquad P_{cd} = P_{SS} + \\sum_i \\Delta_i$$</div><div class="legend"><b>Trong đó:</b><ul><li>$a_{TĐ}$, $a_{SS}$: tỷ lệ (mức giá tương quan) của tài sản thẩm định giá và của TSSS theo yếu tố đang xét, lấy một mốc làm 100%. Ví dụ "TSSS tốt hơn 5%": $a_{TĐ} = 100\\%$, $a_{SS} = 105\\%$ → tỷ lệ điều chỉnh $= -4{,}76\\%$; "TSĐG kém TSSS 5%": $a_{TĐ} = 95\\%$, $a_{SS} = 100\\%$ → $-5\\%$</li><li>$P_{SS}$: giá (đơn giá) của TSSS sau các điều chỉnh tuyệt đối (điều kiện thanh toán, pháp lý)</li><li>$\\Delta$, $\\Delta_i$: mức điều chỉnh bằng tiền của từng yếu tố</li><li>$P_{cd}$: mức giá chỉ dẫn của TSSS</li></ul></div>
<h4>Thứ tự điều chỉnh</h4>
<ol>
<li>Nhóm <b>pháp lý và tình trạng giao dịch</b> trước → nhóm <b>kinh tế – kỹ thuật</b> sau (giá sau nhóm 1 dùng để điều chỉnh nhóm 2).</li>
<li>Trong mỗi nhóm: điều chỉnh <b>số tiền tuyệt đối trước</b>, <b>tỷ lệ % sau</b> (giá sau điều chỉnh tuyệt đối dùng cho điều chỉnh %).</li>
</ol>
<h4>Nguyên tắc khống chế</h4>
<ul>
<li>Chênh lệch giữa <b>mức giá của TSSS (dòng A)</b> với <b>mức giá chỉ dẫn (dòng D)</b> của tài sản đó không quá cao và phù hợp chứng cứ thị trường.</li>
<li>Chênh lệch giữa <b>mỗi mức giá chỉ dẫn</b> với <b>mức giá trung bình của các mức giá chỉ dẫn không quá 15%</b>.</li>
</ul>
<div class="f">$$\\left|\\dfrac{P_{cd,i} - \\bar P_{cd}}{\\bar P_{cd}}\\right| \\le 15\\%$$</div><div class="legend"><b>Trong đó:</b><ul><li>$P_{cd,i}$: mức giá chỉ dẫn của TSSS thứ $i$ (giá TSSS sau khi đã điều chỉnh hết các yếu tố)</li><li>$\\bar P_{cd}$: bình quân cộng các mức giá chỉ dẫn, $\\bar P_{cd} = \\dfrac{1}{k}\\sum_{i=1}^{k} P_{cd,i}$ với $k$ là số TSSS</li><li>Nếu một mức giá chỉ dẫn lệch quá 15% so với bình quân thì phải xem lại TSSS đó (loại bỏ hoặc giải thích)</li></ul></div>` },
    { h: 'd) Bảng điều chỉnh & mức giá chỉ dẫn', html: `
<table>
<tr><th>TT</th><th>Nội dung</th><th>Ý nghĩa</th></tr>
<tr><td>A</td><td>Giá thị trường (trước điều chỉnh)</td><td>Giá giao dịch/chào bán của TSSS</td></tr>
<tr><td>B</td><td>Giá sau điều chỉnh (về đơn vị chuẩn, thời điểm…)</td><td></td></tr>
<tr><td>C1…Cn</td><td>Từng yếu tố so sánh: tỷ lệ %, mức điều chỉnh (đồng), giá sau điều chỉnh</td><td></td></tr>
<tr><td>D</td><td>Mức giá chỉ dẫn; D1 – trung bình; D2 – mức chênh lệch với trung bình (%)</td><td>Kiểm tra ≤ 15%</td></tr>
<tr><td>E1</td><td>Tổng giá trị điều chỉnh gộp</td><td>Σ|Δ|</td></tr>
<tr><td>E2</td><td>Tổng số lần điều chỉnh</td><td></td></tr>
<tr><td>E3</td><td>Biên độ điều chỉnh (%)</td><td></td></tr>
<tr><td>E4</td><td>Tổng giá trị điều chỉnh thuần</td><td>ΣΔ</td></tr>
</table>` },
    { h: 'đ) Xác định giá trị tài sản thẩm định giá', html: `
<p>Trên cơ sở các mức giá chỉ dẫn, kết hợp phân tích chất lượng thông tin, và các tiêu chí <b>theo thứ tự ưu tiên</b>:</p>
<ol>
<li><b>Tổng giá trị điều chỉnh gộp nhỏ nhất</b>;</li>
<li><b>Tổng số lần điều chỉnh</b> càng ít càng tốt;</li>
<li><b>Biên độ điều chỉnh</b> (mức hoặc tỷ lệ % điều chỉnh) của một yếu tố càng nhỏ càng tốt;</li>
<li><b>Tổng giá trị điều chỉnh thuần nhỏ nhất</b>.</li>
</ol>
<p>TSSS thỏa mãn tốt nhất các tiêu chí trên thường được chọn (hoặc được trọng số cao nhất) để ước tính giá trị. Khi cần, đánh giá thêm xu hướng cung – cầu trước khi kết luận.</p>` },
    { h: 'Ví dụ minh họa (tính toán)', html: `
<p>Đất ở diện tích 100 m², mặt tiền 5 m. Ba TSSS (giá đã quy về thời điểm thẩm định):</p>
<table>
<tr><th>Yếu tố</th><th>TS TĐG</th><th>TSSS1</th><th>TSSS2</th><th>TSSS3</th></tr>
<tr><td>Đơn giá (tr.đ/m²)</td><td>?</td><td>80</td><td>75</td><td>90</td></tr>
<tr><td>Pháp lý</td><td>Sổ hồng</td><td>Sổ hồng (0%)</td><td>Giấy tay (TSSS kém → +10%)</td><td>Sổ hồng (0%)</td></tr>
<tr><td>Vị trí</td><td>Hẻm 6 m</td><td>Hẻm 6 m (0%)</td><td>Hẻm 4 m (kém → +5%)</td><td>Mặt tiền (vượt trội → −15%)</td></tr>
</table>
<p>Pháp lý điều chỉnh trước, vị trí sau (giá sau bước 1 làm gốc cho bước 2):</p>
<ul>
<li>TSSS1: 80 → 80 (gộp 0; số lần 0)</li>
<li>TSSS2: 75 × 1,10 = 82,5 → 82,5 × 1,05 = 86,63 (gộp: 7,5 + 4,13 = 11,63; 2 lần)</li>
<li>TSSS3: 90 → 90 × 0,85 = 76,5 (gộp 13,5; 1 lần)</li>
</ul>
<p>Trung bình mức giá chỉ dẫn = (80 + 86,63 + 76,5)/3 = 81,04. Chênh lệch: −1,3%; +6,9%; −5,6% → đều ≤ 15% ✓.</p>
<p>TSSS1 có tổng điều chỉnh gộp nhỏ nhất (0) → chọn đơn giá ≈ <b>80 tr.đ/m²</b>; giá trị ≈ 80 × 100 = <b>8.000 tr.đ</b>.</p>` }
  ]
});
