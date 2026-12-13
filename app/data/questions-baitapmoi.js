// Bài tập bổ sung (đợt 2): PP so sánh, chi phí, thu nhập – đáp án đã tính lại và kiểm tra
window.QB = window.QB || [];
(function () {
  const SS = 'Bài tập PP so sánh (cập nhật)';
  const TT = 'Bài tập Tiếp cận thị trường – chi phí – thu nhập';
  const CP = 'Bài tập Cách tiếp cận chi phí (cập nhật)';
  const rule = `<p class="note">Quy ước: "A cao hơn B x%" nghĩa là A = B × (1 + x%); "A kém/thấp hơn B x%" nghĩa là A = B × (1 − x%). Mức điều chỉnh tính trên giá của TSSS (sau điều chỉnh tuyệt đối) và cộng dồn. Theo Chuẩn mực, mức giá thống nhất ưu tiên TSSS có <b>tổng giá trị điều chỉnh gộp nhỏ nhất</b>.</p>`;

  QB.push({
    id: 'bt2-mayin', ch: 'ch5', type: 'case', src: SS,
    q: `Thẩm định giá lô <b>100 máy in</b> Hàn Quốc sản xuất 2012, tốc độ 20 trang/phút, in trắng đen, có sấy tự động, chất lượng còn lại 85%, để bán trên thị trường.<br>
• TSSS1: 2012, 20 trang/phút, <b>in màu</b>, có sấy, CLCL 85%, giá 5,0 tr/cái.<br>
• TSSS2: 2012, <b>25 trang/phút</b>, trắng đen, <b>không sấy</b>, CLCL 85%, giá 6,5 tr/cái.<br>
• TSSS3: <b>2014</b>, 25 trang/phút, in màu, có sấy, <b>mới 100%</b>, giá 10,0 tr/cái.<br>
Tương quan giá: máy 2012 cao hơn máy 2014 là 10%; máy trắng đen thấp hơn máy in màu 20%; CLCL 85% thấp hơn máy 100% cùng năm 15%; có sấy cao hơn không sấy 5%; 25 trang/phút cao hơn 20 trang/phút 5%.`,
    parts: [
      { q: 'Mức giá chỉ dẫn TSSS1 (tr.đ/cái)', ans: 4.0, tol: 0.005, unit: 'tr.đ' },
      { q: 'Mức giá chỉ dẫn TSSS2 (tr.đ/cái)', ans: 6.5155, tol: 0.005, unit: 'tr.đ' },
      { q: 'Mức giá chỉ dẫn TSSS3 (tr.đ/cái)', ans: 7.0238, tol: 0.005, unit: 'tr.đ' },
      { q: 'Giá trị lô 100 máy in (tr.đ)', ans: 651.55, tol: 0.005, unit: 'tr.đ' },
    ],
    exp: `<p><b>TSSS1</b>: chỉ khác màu in → trắng đen = 80% máy màu: $$5{,}0 \\times (1-20\\%) = 4{,}0$$
<p><b>TSSS2</b>: tốc độ $-\\tfrac{5\\%}{105\\%} = -4{,}76\\%$ (−0,3095); sấy +5% (+0,325): $$6{,}5 - 0{,}3095 + 0{,}325 = 6{,}5155$$
<p><b>TSSS3</b>: năm SX +10% (+1,0); tốc độ −4,76% (−0,4762); màu −20% (−2,0); chất lượng −15% (−1,5): $$10 + 1 - 0{,}4762 - 2 - 1{,}5 = 7{,}0238$$
<p>Tổng điều chỉnh gộp: TSSS1 = 1,0; TSSS2 = 0,6345; TSSS3 = 4,976 → chọn <b>TSSS2</b> (gộp nhỏ nhất): $$V = 6{,}5155 \\times 100 \\approx 651{,}55 \\text{ tr.đ}$$
<p class="note">Một số bài giải lấy trung bình 3 mức giá chỉ dẫn (≈ 5,85 tr/cái → 584,6 tr.đ) hoặc tính màu in theo tỷ lệ 1/1,2 (−16,67%). Đề nói "trắng đen <b>thấp hơn</b> màu 20%" nên hệ số đúng là 0,8.</p>${rule}`
  });

  QB.push({
    id: 'bt2-maybom', ch: 'ch5', type: 'case', src: SS + ' – ví dụ Chuẩn mực',
    q: `Thẩm định giá lô <b>80 máy bơm</b> Đài Loan SX 2012, công suất 10 m³/h, cột nước đẩy 15 m, CLCL 85%.<br>
• TSSS1: 2012, 15 m, mới 100%, giá 14,0 tr/cái.<br>
• TSSS2: 2012, <b>12 m</b>, CLCL 85%, giá 9,0 tr/cái.<br>
• TSSS3: <b>2014</b>, 15 m, mới 100%, giá 16,74 tr/cái; mua từ 10 chiếc được <b>trả chậm 50% sau 1 năm</b>.<br>
Giá máy 2012 = 80% máy 2014; máy 15 m = 110% máy 12 m; máy CLCL 85% = 80% máy 100% cùng năm; lãi suất cho vay 8%/năm.`,
    parts: [
      { q: 'Giá TSSS3 quy về thanh toán ngay (tr.đ/cái)', ans: 16.12, tol: 0.003, unit: 'tr.đ' },
      { q: 'Mức giá chỉ dẫn TSSS1', ans: 11.2, tol: 0.003, unit: 'tr.đ' },
      { q: 'Mức giá chỉ dẫn TSSS2', ans: 9.9, tol: 0.003, unit: 'tr.đ' },
      { q: 'Mức giá chỉ dẫn TSSS3', ans: 9.672, tol: 0.003, unit: 'tr.đ' },
      { q: 'Giá trị lô 80 máy bơm (tr.đ)', ans: 792, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `$$P_3 = 8{,}37 + \\dfrac{8{,}37}{1{,}08} = 16{,}12$$
<p>TSSS1: chất lượng −20% → $14 \\times 0{,}8 = 11{,}2$. TSSS2: cột nước +10% → $9 \\times 1{,}1 = 9{,}9$. TSSS3: năm SX −20% (−3,224), chất lượng −20% (−3,224) → $16{,}12 - 6{,}448 = 9{,}672$.</p>
<p>Trung bình 10,26; các mức chênh lệch đều dưới 15%. Tổng điều chỉnh gộp: 2,8 / <b>0,9</b> / 6,448 (cộng 0,62 điều chỉnh thanh toán) → chọn TSSS2: $$V = 9{,}9 \\times 80 = 792 \\text{ tr.đ}$$
<p class="note">Nếu lấy bình quân 3 mức giá: 10,26 × 80 ≈ 820,6 tr.đ.</p>${rule}`
  });

  QB.push({
    id: 'bt2-tragop', ch: 'ch5', type: 'case', src: SS + ' – chung cư LQĐ',
    q: `Quy đổi giá bán trả góp của các căn hộ so sánh về giá <b>thanh toán ngay</b> (đơn vị: tr.đ, mỗi đợt cách nhau 1 năm, đợt đầu trả ngay; chiết khấu theo lãi suất tiền gửi kỳ hạn tương ứng, lãi kép):<br>
• BĐS2: 250 / 221 / 172 / 194 / 154; lãi suất kỳ hạn 1–4 năm: 6%, 7%, 9%, 10%/năm.<br>
• BĐS6: 350 / 324 / 188; lãi suất 1 năm 8%, 2 năm 10%/năm. BĐS6 có diện tích 88 m², lệ phí trước bạ 1% do người bán nộp, đơn giá tính lệ phí 1,2 tr/m².<br>
• BĐS7: 100 / 94,5 / 79 / 66; lãi suất 1–3 năm: 5%, 6%, 7%/năm.`,
    parts: [
      { q: 'Giá trả ngay BĐS2', ans: 863.71, tol: 0.002, unit: 'tr.đ' },
      { q: 'Giá trả ngay BĐS6', ans: 805.37, tol: 0.002, unit: 'tr.đ' },
      { q: 'Lệ phí trước bạ của BĐS6', ans: 1.056, tol: 0.005, unit: 'tr.đ' },
      { q: 'Giá trả ngay BĐS7', ans: 314.19, tol: 0.002, unit: 'tr.đ' },
    ],
    exp: `$$BĐS2 = 250 + \\dfrac{221}{1{,}06} + \\dfrac{172}{1{,}07^2} + \\dfrac{194}{1{,}09^3} + \\dfrac{154}{1{,}10^4} = 250 + 208{,}49 + 150{,}23 + 149{,}80 + 105{,}18 = 863{,}71$$
$$BĐS6 = 350 + \\dfrac{324}{1{,}08} + \\dfrac{188}{1{,}10^2} = 350 + 300 + 155{,}37 = 805{,}37$$
$$LPTB = 1\\% \\times 88 \\times 1{,}2 = 1{,}056$$
$$BĐS7 = 100 + \\dfrac{94{,}5}{1{,}05} + \\dfrac{79}{1{,}06^2} + \\dfrac{66}{1{,}07^3} = 100 + 90 + 70{,}31 + 53{,}88 = 314{,}19$$
<p>Sau đó đưa về cùng điều kiện với BĐS thẩm định (lệ phí trước bạ người mua chịu): giá BĐS6 đã gánh khoản lệ phí lẽ ra người mua trả, nên khi so sánh cần tách khoản 1,056 tr.đ này ra.</p>`
  });

  QB.push({
    id: 'bt2-phong', ch: 'ch5', type: 'case', src: TT + ' – Bài 1',
    q: `Nhà thẩm định: 4 phòng ngủ, 2 phòng tắm, 1 phòng khách, 1 sân tennis.<br>
• TS1: 3 ngủ, 2 tắm, 1 khách, 1 sân – giá 480 tr.đ.<br>
• TS2: 5 ngủ, 3 tắm, 2 khách, 1 sân – giá 625 tr.đ.<br>
• TS3: 4 ngủ, 3 tắm, không phòng khách, không sân – giá 470 tr.đ.<br>
Giá trị thị trường: phòng ngủ 10, phòng tắm 7, phòng khách 8, sân tennis 12 (tr.đ).`,
    parts: [
      { q: 'Giá TS1 sau điều chỉnh', ans: 490, tol: 0.001, unit: 'tr.đ' },
      { q: 'Giá TS2 sau điều chỉnh', ans: 600, tol: 0.001, unit: 'tr.đ' },
      { q: 'Giá TS3 sau điều chỉnh', ans: 483, tol: 0.001, unit: 'tr.đ' },
      { q: 'Giá trị ước tính (chọn TS điều chỉnh ít nhất)', ans: 490, tol: 0.001, unit: 'tr.đ' },
    ],
    exp: `<p>Điều chỉnh tuyệt đối TSSS về TSTĐ: thiếu tiện ích thì cộng, thừa thì trừ.</p>
$$TS1 = 480 + 10 = 490;\\quad TS2 = 625 - 10 - 7 - 8 = 600;\\quad TS3 = 470 - 7 + 8 + 12 = 483$$
<p>TS1 chỉ có 1 lần điều chỉnh, tổng gộp 10 tr.đ (nhỏ nhất) → giá trị ước tính <b>490 tr.đ</b>. Nếu lấy bình quân: (490 + 600 + 483)/3 ≈ 524,3 tr.đ.</p>`
  });

  QB.push({
    id: 'bt2-tyle', ch: 'ch5', type: 'case', src: TT + ' – Bài 2',
    q: `Tài sản thẩm định 80 m². Tài sản so sánh gần đó bán 15 tr.đ/m²; pháp lý như nhau. TSSS thuận lợi hơn về vị trí 5%, về điều kiện kinh doanh 10%; quy mô, hình dáng TSSS kém thuận lợi hơn 7%.`,
    parts: [
      { q: 'Đơn giá chỉ dẫn (tr.đ/m²)', ans: 14.051, tol: 0.003, unit: 'tr.đ/m²' },
      { q: 'Giá trị tài sản thẩm định (tr.đ)', ans: 1124.1, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `<p>Tỷ lệ điều chỉnh = 100% / tỷ lệ của TSSS − 1:</p>
$$\\text{Vị trí: } \\tfrac{1}{1{,}05}-1 = -4{,}762\\% \\to -0{,}714;\\quad \\text{Kinh doanh: } \\tfrac{1}{1{,}10}-1 = -9{,}091\\% \\to -1{,}364$$
$$\\text{Quy mô: } \\tfrac{1}{0{,}93}-1 = +7{,}527\\% \\to +1{,}129$$
$$P = 15 - 0{,}714 - 1{,}364 + 1{,}129 = 14{,}051 \\Rightarrow V = 14{,}051 \\times 80 \\approx 1.124{,}1 \\text{ tr.đ}$$
<p class="note">Cách tính nhanh "−5% −10% +7%" cho 13,8 tr/m² (1.104 tr.đ) chỉ đúng khi đề cho tỷ lệ tính trên giá TSSS.</p>`
  });

  QB.push({
    id: 'bt2-thuadat', ch: 'ch5', type: 'case', src: TT + ' – Bài 3',
    q: `Thửa đất ở 56 m² (đã có sổ đỏ, mặt ngõ 10 m, thoát nước kém, hướng Tây, nhìn ra khu dân cư, trả tiền ngay).<br>
• TSSS1: 50 m², 1,1 tỷ (22 tr/m²); <b>chưa hợp thức hóa</b> (chi phí 1 tr/m²); ngõ 10 m; thoát nước tốt; hướng Đông; khu dân cư; <b>trả 60% ngay, 40% sau 1 năm</b>.<br>
• TSSS2: 49 m², 980 tr (20 tr/m²); sổ đỏ; ngõ 8 m; thoát nước tốt; hướng Đông Nam; khu dân cư; trả ngay.<br>
• TSSS3: 60 m², 1,35 tỷ (22,5 tr/m²); sổ đỏ; giáp 2 mặt ngõ 8 m; thoát nước tốt; hướng Bắc; nhìn ra công viên; trả ngay.<br>
Ngõ 10 m cao hơn ngõ 8 m 10%, kém 2 mặt ngõ 8 m 5%; nhìn công viên cao hơn 5%; thoát nước tốt cao hơn 10%; hướng Tây = Bắc, kém Đông 5%, kém Đông Nam 10%; lãi vay 1 năm 20%.`,
    parts: [
      { q: 'Đơn giá TSSS1 sau điều chỉnh thanh toán và pháp lý (tr/m²)', ans: 21.533, tol: 0.003, unit: 'tr/m²' },
      { q: 'Mức giá chỉ dẫn TSSS1 (tr/m²)', ans: 18.499, tol: 0.003, unit: 'tr/m²' },
      { q: 'Mức giá chỉ dẫn TSSS2 (tr/m²)', ans: 18.182, tol: 0.003, unit: 'tr/m²' },
      { q: 'Mức giá chỉ dẫn TSSS3 (tr/m²)', ans: 18.258, tol: 0.003, unit: 'tr/m²' },
      { q: 'Giá trị thửa đất (tr.đ)', ans: 1035.9, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `$$P_1 = \\dfrac{660 + \\tfrac{440}{1{,}2}}{50} + 1 = 20{,}533 + 1 = 21{,}533$$
<p><b>TSSS1</b>: thoát nước $\\tfrac{1}{1{,}1}-1=-9{,}09\\%$ (−1,958); hướng −5% (−1,077) → <b>18,499</b>.</p>
<p><b>TSSS2</b>: ngõ +10% (+2,0); thoát nước −9,09% (−1,818); hướng −10% (−2,0) → <b>18,182</b>.</p>
<p><b>TSSS3</b>: ngõ −5% (−1,125); thoát nước −9,09% (−2,045); cảnh quan $\\tfrac{1}{1{,}05}-1=-4{,}76\\%$ (−1,071) → <b>18,258</b>.</p>
<p>Gộp: 3,03 (2 lần) / 5,82 (3 lần) / 4,24 (3 lần) → chọn TSSS1: $$V = 18{,}499 \\times 56 \\approx 1.035{,}9 \\text{ tr.đ}$$
<p class="note">"Ngõ 10 m cao hơn ngõ 8 m 10%" → điều chỉnh TSSS2 +10% (không phải +11,11%).</p>${rule}`
  });

  QB.push({
    id: 'bt2-tang', ch: 'ch5', type: 'case', src: TT + ' – Bài 4',
    q: `Căn hộ 56 m² ở <b>tầng 3</b> chung cư A (5 tầng, đã dùng 2 năm).<br>
• BĐS1: tầng trệt chung cư A, 84 m², nội thất tốt hơn 20 tr, giá 692 tr.<br>
• BĐS2: chung cư B (thuận lợi hơn), tầng 3, 70 m², nội thất tốt hơn 10 tr, giá 360 tr.<br>
• BĐS3: tầng trệt chung cư B, 84 m², nội thất tốt hơn 20 tr, giá 717,2 tr.<br>
• BĐS4: chung cư C (kém hơn), tầng 3, 42 m², nội thất tương tự, giá 189 tr.<br>
• BĐS5: tầng trệt chung cư C, 70 m², nội thất tương tự, giá 525 tr.`,
    parts: [
      { q: 'Đơn giá BĐS1 sau điều chỉnh nội thất (tr/m²)', ans: 8.0, tol: 0.003, unit: 'tr/m²' },
      { q: 'Tỷ lệ giá tầng 3 / tầng trệt bình quân (%)', ans: 60.12, tol: 0.003, unit: '%' },
      { q: 'Giá trị căn hộ thẩm định (tr.đ)', ans: 269.34, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `<p>Trừ chênh lệch nội thất rồi tính đơn giá: BĐS1 $\\tfrac{692-20}{84}=8{,}0$; BĐS2 $\\tfrac{350}{70}=5{,}0$; BĐS3 $\\tfrac{697{,}2}{84}=8{,}3$; BĐS4 4,5; BĐS5 7,5.</p>
<p>Chênh lệch tầng lấy từ cặp căn trong cùng chung cư (loại yếu tố vị trí): B: $5/8{,}3 = 60{,}24\\%$; C: $4{,}5/7{,}5 = 60\\%$ → bình quân 60,12%.</p>
$$V = 8{,}0 \\times 60{,}12\\% \\times 56 \\approx 269{,}34 \\text{ tr.đ}$$
<p>Dùng BĐS1 vì cùng chung cư A, chỉ khác tầng.</p>`
  });

  QB.push({
    id: 'bt2-tuoidoi', ch: 'ch6', type: 'case', src: TT + ' – Bài 5–9',
    q: `a) Tuổi đời hiệu quả 10 năm, tuổi đời kinh tế còn lại 60 năm → tuổi đời kinh tế?<br>
b) Tuổi đời kinh tế 100 năm, tuổi đời hiệu quả 10 năm → tuổi đời kinh tế còn lại?<br>
c) Tuổi đời kinh tế còn lại 75 năm, tuổi đời kinh tế 100 năm → suất khấu hao bình quân năm, khấu hao tích lũy; khấu hao tích lũy <b>còn lại</b> khi tuổi đời hiệu quả 40 năm?<br>
d) Tuổi đời hiệu quả 20 năm, suất khấu hao tích lũy còn lại 60%, giá trị tái tạo mới 1,6 tỷ → giá trị công trình, tuổi đời kinh tế còn lại?<br>
e) Khuôn viên 120 m², diện tích xây dựng 100 m², sàn xây dựng 360 m² → hệ số sử dụng đất theo khuôn viên và theo diện tích xây dựng?`,
    parts: [
      { q: 'a) Tuổi đời kinh tế (năm)', ans: 70, tol: 0.001, unit: 'năm' },
      { q: 'b) Tuổi đời kinh tế còn lại (năm)', ans: 90, tol: 0.001, unit: 'năm' },
      { q: 'c) Khấu hao tích lũy (%)', ans: 25, tol: 0.001, unit: '%' },
      { q: 'c) Khấu hao tích lũy còn lại khi tuổi hiệu quả 40 năm (%)', ans: 60, tol: 0.001, unit: '%' },
      { q: 'd) Giá trị công trình (tỷ đồng)', ans: 0.96, tol: 0.003, unit: 'tỷ' },
      { q: 'd) Tuổi đời kinh tế còn lại (năm)', ans: 30, tol: 0.001, unit: 'năm' },
      { q: 'e) Hệ số sử dụng đất theo khuôn viên (lần)', ans: 3, tol: 0.003, unit: 'lần' },
    ],
    exp: `<p>a) $70 = 10 + 60$. b) $90 = 100 - 10$.</p>
<p>c) Suất khấu hao bình quân $= 1/100 = 1\\%$/năm; tuổi hiệu quả $= 100 - 75 = 25$ → khấu hao tích lũy 25%; khi tuổi hiệu quả 40 năm → còn lại $100\\% - 40\\% = 60\\%$.</p>
<p>d) $V = 1{,}6 \\times 60\\% = 0{,}96$ tỷ. Hao mòn 40% ứng với 20 năm → tuổi đời kinh tế $= 20/40\\% = 50$ năm → còn lại 30 năm.</p>
<p>e) Hệ số sử dụng đất = tổng diện tích sàn / diện tích đất: theo khuôn viên $360/120 = 3$ lần; theo diện tích xây dựng $360/100 = 3{,}6$ lần. (Tỷ lệ $100/120 = 83\\%$ là <b>mật độ xây dựng</b>, không phải hệ số sử dụng đất.)</p>`
  });

  QB.push({
    id: 'bt2-ketop', ch: 'ch6', type: 'case', src: TT + ' – Bài 11 (kết hợp so sánh + chi phí)',
    q: `BĐS thẩm định: đất 100 m² (4 × 25 m), sàn 150 m², chất lượng nhà còn lại 80%, đơn giá xây mới 1,8 tr/m².<br>
• BĐS1: đất 80 m² (5 × 16), sàn 120 m², CLCL 90%, đơn giá xây mới 1,8 tr/m², giá 614,4 tr.<br>
• BĐS2: đất 60 m² (3 × 20), sàn 180 m², CLCL 85%, đơn giá 2,0 tr/m², giá 591 tr.<br>
• BĐS3: đất 150 m² (5 × 30), sàn 200 m², CLCL 95%, đơn giá 2,2 tr/m², giá 1.142,2 tr.<br>
Tương quan giá đất – chiều rộng: 3–3,8 m 95%; trên 3,8 đến dưới 4 m 100%; 4–6 m 105%. Chiều dài: ≤ 25 m 100%; 25–50 m 96,71%. Diện tích: 60–100 m² 100%; 100–200 m² 95%.`,
    parts: [
      { q: 'Giá trị nhà của BĐS thẩm định (tr.đ)', ans: 216, tol: 0.002, unit: 'tr.đ' },
      { q: 'Đơn giá đất BĐS1 (tr/m²)', ans: 5.25, tol: 0.003, unit: 'tr/m²' },
      { q: 'Đơn giá đất BĐS2 sau điều chỉnh (tr/m²)', ans: 5.25, tol: 0.003, unit: 'tr/m²' },
      { q: 'Đơn giá đất BĐS3 sau điều chỉnh (tr/m²)', ans: 5.246, tol: 0.003, unit: 'tr/m²' },
      { q: 'Giá trị BĐS thẩm định (tr.đ)', ans: 741, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `<p><b>Tách giá đất</b> = giá bán − giá trị nhà (sàn × đơn giá × CLCL):</p>
$$BĐS1: 614{,}4 - 120 \\times 1{,}8 \\times 0{,}9 = 420 \\to 5{,}25;\\; BĐS2: 591 - 306 = 285 \\to 4{,}75;\\; BĐS3: 1.142{,}2 - 418 = 724{,}2 \\to 4{,}828$$
<p><b>Điều chỉnh</b> (TSTĐ: rộng 4 m → 105%, dài 25 m → 100%, 100 m² → 100%): BĐS1 tương đồng; BĐS2 rộng 3 m: $\\tfrac{105}{95}-1=+10{,}53\\%$ → 5,25; BĐS3 dài 30 m $+3{,}40\\%$, 150 m² $+5{,}26\\%$ → 5,246.</p>
$$V = 5{,}25 \\times 100 + 150 \\times 1{,}8 \\times 80\\% = 525 + 216 = 741 \\text{ tr.đ}$$`
  });

  QB.push({
    id: 'bt2-hopthuc', ch: 'ch6', type: 'case', src: CP + ' – Bài 1',
    q: `BĐS A: đất 300 m² có đủ pháp lý; nhà 2 tầng BTCT, sàn 120 m²; hao mòn: móng 32%, tường 44%, sàn 36%, mái 44%; tỷ trọng: móng 8%, tường 18%, sàn 16%, mái 14%. Đơn giá xây mới 2,5 tr/m².<br>
Nhà nát bên cạnh: 250 m², <b>chưa có giấy tờ hợp lệ</b>, không tranh chấp, sử dụng ổn định từ 1994, vừa bán 225 tr. Giá đất Nhà nước cùng vị trí 1,2 tr/m²; hạn mức đất ở 200 m².<br>
Giả định: để hợp thức hóa phải nộp 50% tiền sử dụng đất (theo giá Nhà nước) với phần trong hạn mức và 100% với phần vượt hạn mức; nhà nát không còn giá trị.`,
    parts: [
      { q: 'Chi phí hợp thức hóa thửa đất so sánh (tr.đ)', ans: 180, tol: 0.002, unit: 'tr.đ' },
      { q: 'Đơn giá đất hợp pháp (tr/m²)', ans: 1.62, tol: 0.003, unit: 'tr/m²' },
      { q: 'Chất lượng còn lại của nhà (%)', ans: 60, tol: 0.003, unit: '%' },
      { q: 'Giá trị BĐS A (tr.đ)', ans: 666, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `$$CP_{HTH} = 200 \\times 1{,}2 \\times 50\\% + 50 \\times 1{,}2 \\times 100\\% = 120 + 60 = 180$$
$$P_{đất} = \\dfrac{225 + 180}{250} = 1{,}62 \\text{ tr/m²} \\Rightarrow V_{đất} = 1{,}62 \\times 300 = 486$$
$$HM = \\dfrac{32 \\times 8 + 44 \\times 18 + 36 \\times 16 + 44 \\times 14}{8+18+16+14} = \\dfrac{2.240}{56} = 40\\% \\Rightarrow CLCL = 60\\%$$
$$V_{nhà} = 120 \\times 2{,}5 \\times 60\\% = 180 \\Rightarrow V = 486 + 180 = 666 \\text{ tr.đ}$$
<p class="note">Tỷ lệ nộp tiền sử dụng đất khi hợp thức hóa phụ thuộc quy định từng thời kỳ; ở đây dùng giả định thường gặp trong bài giảng. Nếu giảng viên cho tỷ lệ khác, chỉ cần thay ở bước đầu.</p>`
  });

  QB.push({
    id: 'bt2-haomonthitruong', ch: 'ch6', type: 'case', src: CP + ' – Bài 2',
    q: `BĐS A: đất 90 m², nhà 2 tầng BTCT, sàn 120 m², tuổi đời hiệu quả 20 năm, đơn giá xây mới 24 tr/m².<br>
Hai BĐS so sánh có mức hao mòn tương đồng:<br>
• BĐS1: giá 3.650 tr, giá trị đất 2.500 tr, diện tích xây dựng 100 m², đơn giá xây mới 19 tr/m², tuổi đời hiệu quả 22 năm.<br>
• BĐS2: giá 3.150 tr, giá trị đất 2.100 tr, diện tích xây dựng 90 m², đơn giá xây mới 16 tr/m², tuổi đời hiệu quả 24 năm.<br>
Vị trí A tốt hơn BĐS1 100 tr, kém BĐS2 50 tr; hạ tầng A như BĐS1, kém BĐS2 50 tr.`,
    parts: [
      { q: 'Tỷ lệ hao mòn bình quân năm của BĐS1 (%)', ans: 1.794, tol: 0.005, unit: '%' },
      { q: 'Tỷ lệ hao mòn bình quân năm của BĐS2 (%)', ans: 1.128, tol: 0.005, unit: '%' },
      { q: 'Giá trị công trình của BĐS A (tr.đ)', ans: 2038.3, tol: 0.005, unit: 'tr.đ' },
      { q: 'Giá trị đất của A theo BĐS2 (cùng 90 m²) (tr.đ)', ans: 2000, tol: 0.003, unit: 'tr.đ' },
      { q: 'Giá trị BĐS A (tr.đ)', ans: 4038.3, tol: 0.005, unit: 'tr.đ' },
    ],
    exp: `<p><b>Kỹ thuật trích xuất hao mòn từ thị trường</b>: giá trị công trình = giá bán − giá trị đất; hao mòn = chi phí xây mới − giá trị công trình.</p>
$$BĐS1: \\dfrac{1.900 - 1.150}{1.900} = 39{,}47\\% \\div 22 = 1{,}794\\%/năm;\\quad BĐS2: \\dfrac{1.440 - 1.050}{1.440} = 27{,}08\\% \\div 24 = 1{,}128\\%/năm$$
$$\\bar h = 1{,}461\\%/năm \\Rightarrow HM_A = 20 \\times 1{,}461\\% = 29{,}23\\%$$
$$V_{CT} = 120 \\times 24 \\times (1 - 29{,}23\\%) = 2.880 \\times 70{,}77\\% \\approx 2.038{,}3$$
<p>Đất: BĐS2 cùng diện tích 90 m² → $2.100 - 50 - 50 = 2.000$. (Theo BĐS1: $25 \\times 90 + 100 = 2.350$; BĐS2 cần ít điều chỉnh hơn về quy mô nên được ưu tiên.)</p>
$$V = 2.000 + 2.038{,}3 \\approx 4.038{,}3 \\text{ tr.đ}$$`
  });

  QB.push({
    id: 'bt2-tienteco', ch: 'ch7', type: 'case', src: TT + ' – Bài 12–15',
    q: `a) Mảnh đất trị giá USD 60.000 tăng giá 5%/năm. Giá trị sau 6 năm?<br>
b) BĐS tạo USD 4.800/năm trong 3 năm, rồi USD 5.200/năm trong 4 năm kế tiếp; tỷ suất 10%. Giá trị dòng thu nhập?<br>
c) Dòng tiền: USD 40.000 hiện tại; cuối năm 1: USD 50.000; năm 2: 0; năm 3: USD 60.000; năm 4: USD 70.000; chiết khấu 12%. Giá trị hiện tại?<br>
d) Thu nhập năm 1–5: 15.000; 9.000; −3.000; 12.000; 8.000 (USD); chiết khấu 13%. Giá trị hiện tại?<br>
e) Thu nhập đều USD 10.000/năm trong 5 năm, lợi nhuận kỳ vọng 13%. Giá trị hiện tại?`,
    parts: [
      { q: 'a) Giá trị sau 6 năm (USD)', ans: 80405.74, tol: 0.001, unit: 'USD' },
      { q: 'b) Giá trị dòng thu nhập (USD)', ans: 24321.04, tol: 0.002, unit: 'USD' },
      { q: 'c) Giá trị hiện tại (USD)', ans: 171835.94, tol: 0.002, unit: 'USD' },
      { q: 'd) Giá trị hiện tại (USD)', ans: 29945.41, tol: 0.002, unit: 'USD' },
      { q: 'e) Giá trị hiện tại (USD)', ans: 35172.31, tol: 0.002, unit: 'USD' },
    ],
    exp: `$$a)\\; FV = 60.000 \\times 1{,}05^6 = 80.405{,}74$$
$$b)\\; PV = 4.800 \\times PVA_{10\\%,3} + \\dfrac{5.200 \\times PVA_{10\\%,4}}{1{,}1^3} = 4.800 \\times 2{,}4869 + \\dfrac{5.200 \\times 3{,}1699}{1{,}331} = 11.936{,}9 + 12.384{,}1 = 24.321{,}0$$
$$c)\\; PV = 40.000 + \\dfrac{50.000}{1{,}12} + \\dfrac{60.000}{1{,}12^3} + \\dfrac{70.000}{1{,}12^4} = 40.000 + 44.642{,}9 + 42.706{,}8 + 44.486{,}3 = 171.835{,}9$$
$$d)\\; PV = \\dfrac{15.000}{1{,}13} + \\dfrac{9.000}{1{,}13^2} - \\dfrac{3.000}{1{,}13^3} + \\dfrac{12.000}{1{,}13^4} + \\dfrac{8.000}{1{,}13^5} \\approx 29.945{,}4$$
$$e)\\; PV = 10.000 \\times \\dfrac{1 - 1{,}13^{-5}}{0{,}13} = 10.000 \\times 3{,}5172 = 35.172{,}3$$`
  });

  QB.push({
    id: 'bt2-chothue', ch: 'ch7', type: 'case', src: TT + ' – Bài 16',
    q: `Cách đây 4 năm, một BĐS được cho thuê: 3 năm đầu USD 750/tháng; 7 năm kế tiếp USD 900/tháng; 5 năm kế tiếp USD 1.000/tháng. Cuối hợp đồng thu hồi USD 98.000. Tỷ suất lợi nhuận 10%, các khoản thanh toán vào cuối năm. Giá trị BĐS hiện nay?`,
    parts: [
      { q: 'PV tiền thuê 6 năm còn lại ở mức USD 900/tháng (USD)', ans: 47036.8, tol: 0.002, unit: 'USD' },
      { q: 'PV tiền thuê 5 năm cuối (USD)', ans: 25677.6, tol: 0.003, unit: 'USD' },
      { q: 'PV giá trị thu hồi (USD)', ans: 34348.4, tol: 0.002, unit: 'USD' },
      { q: 'Giá trị BĐS (USD)', ans: 107062.8, tol: 0.002, unit: 'USD' },
    ],
    exp: `<p>Đã qua 4 năm (3 năm đầu + 1 năm của giai đoạn USD 900). Còn lại: 6 năm × USD 10.800/năm; sau đó 5 năm × USD 12.000/năm; thu hồi cuối năm thứ 11 kể từ nay.</p>
$$PV_1 = 10.800 \\times PVA_{10\\%,6} = 10.800 \\times 4{,}3553 = 47.036{,}8$$
$$PV_2 = \\dfrac{12.000 \\times PVA_{10\\%,5}}{1{,}1^6} = \\dfrac{45.489{,}4}{1{,}7716} = 25.677{,}6$$
$$PV_3 = \\dfrac{98.000}{1{,}1^{11}} = 34.348{,}4 \\Rightarrow V \\approx 107.062{,}8$$`
  });

  QB.push({
    id: 'bt2-cuahang', ch: 'ch7', type: 'case', src: TT + ' – Bài 17',
    q: `Cửa hàng thương mại: sàn xây dựng 3.000 m², diện tích cho thuê 80%; giá thuê 200.000 đ/m²/tháng (chưa VAT). Chi phí khấu hao, tu sửa, bảo dưỡng 1.000 tr/năm; quản lý 760 tr/năm; thuế TNDN 25%. Còn 5 năm hết hợp đồng; sau đó giá thuê tăng 15%, chi phí khấu hao – tu sửa tăng 5%, chi phí quản lý tăng 10%, thuế suất không đổi; thu nhập ổn định vĩnh viễn. Tỷ suất chiết khấu 12%, tiền thu cuối năm.`,
    parts: [
      { q: 'Thu nhập ròng 5 năm đầu (tr.đ/năm)', ans: 3000, tol: 0.002, unit: 'tr.đ' },
      { q: 'Thu nhập ròng từ năm 6 (tr.đ/năm)', ans: 3553.5, tol: 0.002, unit: 'tr.đ' },
      { q: 'Giá trị cửa hàng (tr.đ)', ans: 27617.3, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `$$DT = 3.000 \\times 80\\% \\times 0{,}2 \\times 12 = 5.760;\\quad LNTT = 5.760 - 1.000 - 760 = 4.000;\\quad NOI = 4.000 \\times 75\\% = 3.000$$
$$\\text{Từ năm 6: } DT = 6.624;\\; CP = 1.050 + 836;\\; LNTT = 4.738;\\; NOI = 3.553{,}5$$
$$V = 3.000 \\times PVA_{12\\%,5} + \\dfrac{3.553{,}5 / 12\\%}{1{,}12^5} = 10.814{,}3 + \\dfrac{29.612{,}5}{1{,}7623} \\approx 27.617{,}3 \\text{ tr.đ}$$
<p>VAT là thuế gián thu thu hộ nên không ảnh hưởng thu nhập của chủ sở hữu.</p>`
  });
  const T = { "bt2-mayin": "Lô máy in – phương pháp so sánh", "bt2-maybom": "Lô máy bơm – điều kiện thanh toán", "bt2-tragop": "Quy đổi giá trả góp – chung cư LQĐ", "bt2-phong": "Điều chỉnh tuyệt đối – số phòng", "bt2-tyle": "Điều chỉnh tỷ lệ – 1 tài sản so sánh", "bt2-thuadat": "Thửa đất 56 m² – bảng điều chỉnh", "bt2-tang": "Căn hộ – chênh lệch tầng", "bt2-tuoidoi": "Tuổi đời, khấu hao, hệ số sử dụng đất", "bt2-ketop": "Kết hợp so sánh + chi phí – tách giá đất", "bt2-hopthuc": "Đất chưa hợp thức hóa + hao mòn kết cấu", "bt2-haomonthitruong": "Trích xuất hao mòn từ thị trường", "bt2-tienteco": "Giá trị thời gian của tiền", "bt2-chothue": "BĐS cho thuê – dòng tiền nhiều giai đoạn", "bt2-cuahang": "Cửa hàng cho thuê – DCF + vốn hóa" };
  QB.forEach(q => { if (T[q.id]) q.title = T[q.id]; });
})();
