// Bài tập tính toán: tình huống cố định (type 'case') + bộ sinh đề ngẫu nhiên (window.GEN)
window.QB = window.QB || [];
window.GEN = window.GEN || [];
(function () {
  const f = (x, d = 2) => Number(x).toLocaleString('vi-VN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const r = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
  const pva = (i, n) => (1 - Math.pow(1 + i, -n)) / i;

  // ===== Tình huống cố định =====
  QB.push({
    id: 'case-daychuyen', ch: 'ch6', type: 'case', src: 'Bài tập CTC từ chi phí (UEH LMS)',
    q: `Công ty TNHH Nước uống ABC (TP.HCM) cần thẩm định giá toàn bộ dây chuyền sản xuất nước uống đóng chai để <b>quản trị</b>. Dây chuyền nhập khẩu từ Trung Quốc, đưa vào sử dụng <b>01/2020</b>, công suất thiết kế 6.000 chai/giờ; thời điểm thẩm định giá <b>11/2026</b>, vẫn hoạt động bình thường.<br>
Chi phí (triệu đồng): Hệ thống RO 850; Vận chuyển 100; Lắp đặt, hiệu chỉnh, chạy thử 150; Máy thổi chai PET 1.200; Máy chiết rót, đóng nắp 1.500; Máy dán nhãn 450; Máy màng co, đóng gói 550; Băng tải 350; PLC và điện tự động 300; Thiết kế, quản lý dự án, giám sát 50.<br>
05/2024 dây chuyền hư hỏng nghiêm trọng, đã sửa chữa và thay một số linh kiện. Tuổi đời kinh tế 15 năm. Công suất thực tế chỉ còn 5.000 chai/giờ; chi phí điện năng tăng thêm so với dây chuyền mới 100 tr/năm. Tổn thất thu nhập ròng do nhu cầu giảm 80 tr/năm. Lợi nhuận nhà đầu tư 10% chi phí đầu tư. Tỷ suất chiết khấu 12%.<br><i>(Tính tuổi đời thực tế theo tháng: 6 năm 10 tháng; hao mòn chức năng và ngoại biên hiện tại hóa trong tuổi đời còn lại.)</i>`,
    parts: [
      { q: 'Tổng chi phí tái tạo (đã gồm lợi nhuận nhà đầu tư), triệu đồng', ans: 6050, tol: 0.005, unit: 'tr.đ' },
      { q: 'Giá trị hao mòn vật lý (kỹ thuật tuổi đời), triệu đồng', ans: 2756.1, tol: 0.01, unit: 'tr.đ' },
      { q: 'Hao mòn chức năng (chi phí điện năng), triệu đồng', ans: 503.06, tol: 0.02, unit: 'tr.đ' },
      { q: 'Hao mòn ngoại biên (nhu cầu giảm), triệu đồng', ans: 402.45, tol: 0.02, unit: 'tr.đ' },
      { q: 'Giá trị ước tính của dây chuyền, triệu đồng', ans: 2388.4, tol: 0.015, unit: 'tr.đ' },
    ],
    exp: `<p><b>1. Tài sản – mục đích – phương pháp:</b> toàn bộ dây chuyền (máy móc thiết bị chuyên dùng); mục đích quản trị; cách tiếp cận từ chi phí – phương pháp <b>chi phí tái tạo</b> (tài sản chuyên dùng, ít giao dịch, có đủ dữ liệu chi phí các bộ phận giống hệt và dữ liệu hao mòn).</p>
$$C = 850+100+150+1.200+1.500+450+550+350+300+50 = 5.500$$
$$CP_{tái\\,tạo} = 5.500 \\times (1+10\\%) = 6.050$$
$$HM_{VL} = 6.050 \\times \\dfrac{6{,}833}{15} = 6.050 \\times 45{,}56\\% \\approx 2.756{,}1$$
$$n = 15 - 6{,}833 = 8{,}167;\\quad PVA = \\dfrac{1-1{,}12^{-8{,}167}}{0{,}12} = 5{,}0306$$
$$HM_{CN} = 100 \\times 5{,}0306 = 503{,}1;\\qquad HM_{NB} = 80 \\times 5{,}0306 = 402{,}4$$
$$\\Sigma HM = 3.661{,}6 \\Rightarrow V = 6.050 - 3.661{,}6 \\approx 2.388{,}4 \\text{ tr.đ}$$
<p class="note">Nếu làm tròn tuổi đời còn lại 8 năm: PVA = 4,9676 → HM chức năng 496,8; ngoại biên 397,4; V ≈ 2.399,7 (vẫn được chấp nhận nếu trình bày rõ giả định).</p>`
  });

  QB.push({
    id: 'case-lorex', ch: 'ch6', type: 'case', src: 'Đề thi thử Nguyên lý thẩm định giá – câu 32 (viết lại)',
    q: `Cần thẩm định giá dây chuyền sản xuất sợi (Lorex E120B) đã qua sử dụng 4 năm. Giá mua mới tại thời điểm hiện tại của dây chuyền tương đương là 8.500 triệu đồng (chưa VAT). Chi phí vận chuyển, lắp đặt, chạy thử ước tính 250 triệu đồng. Tuổi đời kinh tế 10 năm. Do không được bảo trì tốt, thẩm định viên xác định tuổi đời hiệu quả là 5 năm (dù thực tế mới dùng 4 năm).`,
    parts: [
      { q: 'Chi phí thay thế mới (RCN), triệu đồng', ans: 8750, tol: 0.002, unit: 'tr.đ' },
      { q: 'Tỷ lệ hao mòn vật lý (%)', ans: 50, tol: 0.002, unit: '%' },
      { q: 'Giá trị còn lại của dây chuyền, triệu đồng', ans: 4375, tol: 0.002, unit: 'tr.đ' },
    ],
    exp: `$$RCN = 8.500 + 250 = 8.750$$ $$\\text{Tỷ lệ HM} = \\dfrac{\\text{Tuổi đời hiệu quả}}{\\text{Tuổi đời kinh tế}} = \\dfrac{5}{10} = 50\\%$$ $$V = 8.750 \\times (1 - 50\\%) = 4.375 \\text{ tr.đ}$$<p>Lưu ý: dùng <b>tuổi đời hiệu quả</b> (5 năm) chứ không dùng tuổi đời thực tế (4 năm) vì tài sản bảo trì kém.</p>`
  });

  QB.push({
    id: 'case-wacc', ch: 'ch7', type: 'case', src: 'Đề thi thử Nguyên lý thẩm định giá – câu 35',
    q: `Doanh nghiệp được thẩm định giá theo DCF. Lãi suất trái phiếu Chính phủ (Rf) 4%; tỷ suất sinh lời kỳ vọng của thị trường (Rm) 12%; Beta ngành 1,2. Cơ cấu vốn: nợ vay 40%, vốn chủ sở hữu 60%. Lãi suất vay trước thuế 10%; thuế suất TNDN 20%.`,
    parts: [
      { q: 'Chi phí vốn chủ sở hữu Ke theo CAPM (%)', ans: 13.6, tol: 0.003, unit: '%' },
      { q: 'Chi phí nợ sau thuế Kd (%)', ans: 8, tol: 0.003, unit: '%' },
      { q: 'WACC (%)', ans: 11.36, tol: 0.003, unit: '%' },
    ],
    exp: `$$K_e = R_f + \\beta (R_m - R_f) = 4\\% + 1{,}2 \\times (12\\% - 4\\%) = 13{,}6\\%$$ $$K_d = 10\\% \\times (1 - 20\\%) = 8\\%$$ $$WACC = 60\\% \\times 13{,}6\\% + 40\\% \\times 8\\% = 8{,}16\\% + 3{,}2\\% = 11{,}36\\%$$`
  });

  QB.push({
    id: 'case-dat', ch: 'ch5', type: 'case', src: 'Đề thi thử Nguyên lý thẩm định giá – câu 31 (bổ sung diện tích 100 m²)',
    q: `Thẩm định giá lô đất A (100 m², mặt tiền đường rộng 6 m, đã có GCN quyền sử dụng đất) bằng phương pháp so sánh. Các tỷ lệ điều chỉnh tính trên đơn giá của tài sản so sánh:<br>
• TSS1: mặt tiền 4,5 m; đơn giá giao dịch 10,5 tr/m²; chiều rộng mặt tiền kém hơn A → điều chỉnh +5%.<br>
• TSS2: mặt tiền 3,5 m; đơn giá 10 tr/m²; mặt tiền kém hơn → +10%; diện tích nhỏ hơn nên thuận lợi hơn A → −2%.<br>
• TSS3: mặt tiền 4 m; đơn giá 9,5 tr/m²; mặt tiền kém hơn → +10%.<br>Các yếu tố khác tương đồng.`,
    parts: [
      { q: 'Mức giá chỉ dẫn TSS1 (tr/m²)', ans: 11.025, tol: 0.003, unit: 'tr/m²' },
      { q: 'Mức giá chỉ dẫn TSS2 (tr/m²)', ans: 10.8, tol: 0.003, unit: 'tr/m²' },
      { q: 'Mức giá chỉ dẫn TSS3 (tr/m²)', ans: 10.45, tol: 0.003, unit: 'tr/m²' },
      { q: 'Đơn giá bình quân của lô A (tr/m², 2 chữ số thập phân)', ans: 10.76, tol: 0.002, unit: 'tr/m²' },
      { q: 'Giá trị lô đất A (triệu đồng)', ans: 1075.8, tol: 0.003, unit: 'tr.đ' },
    ],
    exp: `$$TSS1: 10{,}5 \\times (1+5\\%) = 11{,}025$$ $$TSS2: 10 \\times (1 + 10\\% - 2\\%) = 10{,}8$$ $$TSS3: 9{,}5 \\times (1+10\\%) = 10{,}45$$ $$\\bar P = \\dfrac{11{,}025 + 10{,}8 + 10{,}45}{3} = 10{,}76 \\text{ tr/m}^2$$ $$V = 10{,}76 \\times 100 \\approx 1.075{,}8 \\text{ tr.đ}$$ <p>Kiểm tra khống chế: chênh lệch so với bình quân lần lượt +2,5%; +0,4%; −2,9% → đều ≤ 15%.</p>`
  });

  QB.push({
    id: 'case-r', ch: 'ch7', type: 'case', src: 'Đề thi thử Nguyên lý thẩm định giá – câu 30 (bổ sung số liệu)',
    q: 'Một tòa nhà văn phòng tương tự vừa bán với giá 10.000 triệu đồng, thu nhập hoạt động thuần hằng năm 800 triệu đồng. Tòa nhà cần thẩm định có NOI 950 triệu đồng/năm.',
    parts: [
      { q: 'Tỷ suất vốn hóa R (%)', ans: 8, tol: 0.002, unit: '%' },
      { q: 'Giá trị tòa nhà cần thẩm định (triệu đồng)', ans: 11875, tol: 0.002, unit: 'tr.đ' },
    ],
    exp: `$$R = \\dfrac{NOI}{\\text{Giá bán}} = \\dfrac{800}{10.000} = 8\\%$$ $$V = \\dfrac{950}{8\\%} = 11.875 \\text{ tr.đ}$$`
  });

  QB.push({
    id: 'case-ketcau', ch: 'ch6', type: 'case', src: 'Biên soạn theo TT 32/2024',
    q: `Nhà xưởng có chi phí thay thế mới 12.000 triệu đồng. Kết quả khảo sát các kết cấu chính: Móng (tỷ trọng 15%, hao mòn 20%); Khung cột (25%, 30%); Tường (20%, 40%); Mái (25%, 50%); Nền sàn (15%, 35%). Bỏ qua hao mòn chức năng và ngoại biên.`,
    parts: [
      { q: "Tỷ lệ hao mòn vật lý H (%)", ans: 36.25, tol: 0.003, unit: "%" },
      { q: "Giá trị còn lại của nhà xưởng (triệu đồng)", ans: 7650, tol: 0.003, unit: "tr.đ" },
    ],
    exp: `$$H = \\dfrac{\\sum H_i T_i}{\\sum T_i} = \\dfrac{15\\times20 + 25\\times30 + 20\\times40 + 25\\times50 + 15\\times35}{100} = \\dfrac{3.625}{100} = 36{,}25\\%$$ $$V = 12.000 \\times (1 - 36{,}25\\%) = 7.650 \\text{ tr.đ}$$`
  });

  QB.push({
    id: 'case-thaythe-taitao', ch: 'ch6', type: 'case', src: 'Biên soạn theo TT 32/2024',
    q: `Một tòa nhà có chi phí tái tạo (đã gồm lợi nhuận nhà đầu tư) 20.000 tr.đ; chi phí thay thế bằng vật liệu, công nghệ hiện đại 18.500 tr.đ. Tuổi đời hiệu quả 12 năm, tuổi đời kinh tế 50 năm. Hệ thống điều hòa cũ làm chi phí vận hành cao hơn tòa nhà mới 150 tr/năm (trước thuế), thuế suất TNDN 20%, tuổi đời còn lại 38 năm, tỷ suất chiết khấu 10%. Khu vực bị giảm giá do xây cầu vượt làm mất 60 tr thu nhập/năm, tỷ suất vốn hóa 10%. Thẩm định theo <b>phương pháp chi phí tái tạo</b>.`,
    parts: [
      { q: 'Hao mòn vật lý (tr.đ)', ans: 4800, tol: 0.003, unit: 'tr.đ' },
      { q: 'Hao mòn chức năng do chi phí vốn cao (tr.đ)', ans: 1500, tol: 0.003, unit: 'tr.đ' },
      { q: 'Hao mòn chức năng do chi phí vận hành cao (tr.đ)', ans: 1167.9, tol: 0.01, unit: 'tr.đ' },
      { q: 'Hao mòn ngoại biên (tr.đ)', ans: 600, tol: 0.003, unit: 'tr.đ' },
      { q: 'Giá trị tòa nhà (tr.đ)', ans: 11932.1, tol: 0.01, unit: 'tr.đ' },
    ],
    exp: `$$HM_{VL} = 20.000 \\times \\dfrac{12}{50} = 4.800$$ $$HM_{vốn} = 20.000 - 18.500 = 1.500$$ $$HM_{vận\\,hành} = 150 \\times (1-20\\%) \\times \\dfrac{1-1{,}1^{-38}}{0{,}1} = 120 \\times 9{,}7327 = 1.167{,}9$$ $$HM_{NB} = \\dfrac{60}{10\\%} = 600$$ $$V = 20.000 - 4.800 - 1.500 - 1.167{,}9 - 600 \\approx 11.932{,}1$$<p class="note">Ở phương pháp chi phí <b>thay thế</b>, không trừ 1.500 (đã phản ánh trong chi phí thay thế): V = 18.500 × (1 − 24%) − 1.167,9 − 600 = 12.292,1 (giả định HM vật lý tính trên chi phí thay thế).</p>`
  });

  // ===== Bộ sinh đề ngẫu nhiên =====
  GEN.push({
    id: 'gen-vonhoa', ch: 'ch7', title: 'Vốn hóa trực tiếp từ tiền thuê', make() {
      const rent = r(30, 120, 5), vac = r(3, 12), op = r(15, 35), R = r(6, 12, 0.5);
      const pgi = rent * 12, egi = pgi * (1 - vac / 100), noi = egi * (1 - op / 100), v = noi / (R / 100);
      return {
        q: `Bất động sản cho thuê ${rent} tr/tháng (khai thác hết công suất). Tỷ lệ thất thu do trống và rủi ro thanh toán ${vac}%; chi phí hoạt động bằng ${op}% thu nhập hiệu quả; tỷ suất vốn hóa ${f(R)}%. Tính giá trị bất động sản (triệu đồng).`,
        ans: v, tol: 0.005, unit: 'tr.đ',
        exp: `$$PGI = ${rent} \\times 12 = ${f(pgi)}$$ $$EGI = ${f(pgi)} \\times (1 - ${vac}\\%) = ${f(egi)}$$ $$NOI = ${f(egi)} \\times (1 - ${op}\\%) = ${f(noi)}$$ $$V = \\dfrac{NOI}{R} = \\dfrac{${f(noi)}}{${f(R)}\\%} = ${f(v, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-r-sosanh', ch: 'ch7', title: 'Tỷ suất vốn hóa từ tài sản so sánh', make() {
      const c = [0, 1, 2].map(() => { const p = r(5000, 20000, 500), R = r(7, 11, 0.5); return { p, noi: Math.round(p * R / 100) }; });
      const Rs = c.map(x => x.noi / x.p), Rb = (Rs[0] + Rs[1] + Rs[2]) / 3, noi = r(400, 1500, 10), v = noi / Rb;
      return {
        q: `Ba tài sản so sánh: TSS1 giá bán ${f(c[0].p)} tr, NOI ${f(c[0].noi)} tr/năm; TSS2 giá ${f(c[1].p)} tr, NOI ${f(c[1].noi)} tr; TSS3 giá ${f(c[2].p)} tr, NOI ${f(c[2].noi)} tr. Tài sản thẩm định có NOI ${f(noi)} tr/năm. Dùng R bình quân của 3 TSSS, tính giá trị tài sản (triệu đồng).`,
        ans: v, tol: 0.01, unit: 'tr.đ',
        exp: `$$R_1 = ${f(Rs[0] * 100, 3)}\\%,\\; R_2 = ${f(Rs[1] * 100, 3)}\\%,\\; R_3 = ${f(Rs[2] * 100, 3)}\\%$$ $$\\bar R = ${f(Rb * 100, 3)}\\%$$ $$V = \\dfrac{${f(noi)}}{${f(Rb * 100, 3)}\\%} = ${f(v, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-band', ch: 'ch7', title: 'Tỷ suất vốn hóa – vốn vay & vốn chủ sở hữu', make() {
      const M = r(50, 75, 5), i = r(8, 12, 0.5), n = r(10, 25, 5), Re = r(10, 18, 0.5);
      const Rm = (i / 100) / (1 - Math.pow(1 + i / 100, -n)), R = M / 100 * Rm + (1 - M / 100) * Re / 100;
      return {
        q: `Nhà đầu tư vay ${M}% giá trị tài sản, lãi suất ${f(i)}%/năm, trả góp đều trong ${n} năm. Tỷ suất vốn hóa vốn chủ sở hữu Re = ${f(Re)}%. Tính tỷ suất vốn hóa chung R (%, 2 chữ số thập phân).`,
        ans: R * 100, tol: 0.004, unit: '%',
        exp: `$$R_m = \\dfrac{i}{1-(1+i)^{-n}} = \\dfrac{${f(i)}\\%}{1-(1+${f(i)}\\%)^{-${n}}} = ${f(Rm * 100, 4)}\\%$$ $$R = M R_m + (1-M) R_e = ${M}\\% \\times ${f(Rm * 100, 4)}\\% + ${100 - M}\\% \\times ${f(Re)}\\% = ${f(R * 100, 3)}\\%$$`
      };
    }
  });
  GEN.push({
    id: 'gen-dcf', ch: 'ch7', title: 'Dòng tiền chiết khấu (DCF) có giá trị cuối kỳ', make() {
      const n = r(3, 5), cf0 = r(200, 800, 10), gr = r(3, 8), rr = r(10, 15, 0.5), g = r(2, 5, 0.5);
      const cfs = []; for (let t = 1; t <= n; t++) cfs.push(Math.round(cf0 * Math.pow(1 + gr / 100, t - 1)));
      const pvs = cfs.map((c, k) => c / Math.pow(1 + rr / 100, k + 1));
      const vn = cfs[n - 1] * (1 + g / 100) / (rr / 100 - g / 100), pvn = vn / Math.pow(1 + rr / 100, n);
      const v = pvs.reduce((a, b) => a + b, 0) + pvn;
      return {
        q: `Dòng tiền thuần dự báo của tài sản trong ${n} năm: ${cfs.map((c, k) => 'năm ' + (k + 1) + ': ' + f(c)).join('; ')} (tr.đ). Sau năm ${n}, dòng tiền tăng trưởng đều ${f(g)}%/năm mãi mãi. Tỷ suất chiết khấu ${f(rr)}%. Tính giá trị tài sản (triệu đồng).`,
        ans: v, tol: 0.01, unit: 'tr.đ',
        exp: `$$V_n = \\dfrac{CF_${n}(1+g)}{r-g} = \\dfrac{${f(cfs[n - 1])} \\times ${f(1 + g / 100, 3)}}{${f(rr)}\\% - ${f(g)}\\%} = ${f(vn, 1)}$$ $$\\sum PV(CF_t) = ${pvs.map(x => f(x, 1)).join(' + ')} = ${f(pvs.reduce((a, b) => a + b, 0), 1)}$$ $$PV(V_n) = \\dfrac{${f(vn, 1)}}{(1+${f(rr)}\\%)^{${n}}} = ${f(pvn, 1)}$$ $$V = ${f(v, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-tuoidoi', ch: 'ch6', title: 'Kỹ thuật tuổi đời', make() {
      const c = r(2000, 15000, 100), p = r(5, 15), ke = r(10, 40, 5), hq = r(2, Math.floor(ke * 0.7));
      const total = c * (1 + p / 100), rate = hq / ke, v = total * (1 - rate);
      return {
        q: `Chi phí thay thế (chưa gồm lợi nhuận nhà sản xuất) của một tài sản là ${f(c)} tr.đ; lợi nhuận nhà sản xuất ${p}%. Tuổi đời hiệu quả ${hq} năm, tuổi đời kinh tế ${ke} năm. Tính giá trị tài sản (triệu đồng), chỉ xét hao mòn theo kỹ thuật tuổi đời.`,
        ans: v, tol: 0.005, unit: 'tr.đ',
        exp: `$$CP = ${f(c)} \\times (1 + ${p}\\%) = ${f(total, 1)}$$ $$\\text{Tỷ lệ HM} = \\dfrac{${hq}}{${ke}} = ${f(rate * 100, 2)}\\%$$ $$V = ${f(total, 1)} \\times (1 - ${f(rate * 100, 2)}\\%) = ${f(v, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-ketcau', ch: 'ch6', title: 'Hao mòn theo kết cấu chính', make() {
      const names = ['Móng', 'Khung cột', 'Tường', 'Mái', 'Sàn'];
      let ts = [r(8, 15), r(20, 30), r(15, 25), r(15, 25)]; ts.push(100 - ts.reduce((a, b) => a + b, 0));
      const hs = names.map(() => r(10, 60, 5)); const H = ts.reduce((a, t, k) => a + t * hs[k], 0) / 100;
      const c = r(3000, 20000, 500), v = c * (1 - H / 100);
      return {
        q: `Công trình có chi phí thay thế ${f(c)} tr.đ. Các kết cấu chính (tỷ trọng; hao mòn): ${names.map((n, k) => `${n} (${ts[k]}%; ${hs[k]}%)`).join(', ')}. Tính giá trị còn lại của công trình (triệu đồng).`,
        ans: v, tol: 0.005, unit: 'tr.đ',
        exp: `$$H = \\dfrac{\\sum H_i T_i}{\\sum T_i} = \\dfrac{${ts.map((t, k) => t + '\\times' + hs[k]).join(' + ')}}{100} = ${f(H, 2)}\\%$$ $$V = ${f(c)} \\times (1 - ${f(H, 2)}\\%) = ${f(v, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-vanhanh', ch: 'ch6', title: 'Hao mòn chức năng do chi phí vận hành cao', make() {
      const dc = r(200, 1500, 50), q = r(20, 200, 10), t = 20, rr = r(8, 14), n = r(4, 12);
      const yearly = dc * q * 1000 / 1e6, after = yearly * (1 - t / 100), pv = after * pva(rr / 100, n);
      return {
        q: `Chi phí vận hành của máy thẩm định cao hơn máy thay thế ${f(dc)} đồng/sản phẩm. Sản lượng ${f(q)} nghìn sản phẩm/năm. Thuế suất TNDN ${t}%, tuổi đời kinh tế còn lại ${n} năm, tỷ suất chiết khấu ${rr}%. Tính hao mòn chức năng (triệu đồng).`,
        ans: pv, tol: 0.01, unit: 'tr.đ',
        exp: `$$\\Delta C_{năm} = ${f(dc)} \\times ${f(q * 1000)} = ${f(yearly, 2)} \\text{ tr.đ}$$ $$\\text{Sau thuế} = ${f(yearly, 2)} \\times (1 - ${t}\\%) = ${f(after, 2)}$$ $$HM = ${f(after, 2)} \\times \\dfrac{1-(1+${rr}\\%)^{-${n}}}{${rr}\\%} = ${f(after, 2)} \\times ${f(pva(rr / 100, n), 4)} = ${f(pv, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-ngoaibien', ch: 'ch6', title: 'Hao mòn ngoại biên – vốn hóa thu nhập mất đi', make() {
      const loss = r(20, 300, 5), R = r(6, 12, 0.5);
      return {
        q: `Do khu vực xung quanh xuống cấp, bất động sản mất ${f(loss)} tr.đ thu nhập ròng mỗi năm (ổn định, lâu dài). Tỷ suất vốn hóa ${f(R)}%. Ước tính hao mòn ngoại biên (triệu đồng).`,
        ans: loss / (R / 100), tol: 0.005, unit: 'tr.đ',
        exp: `$$HM_{NB} = \\dfrac{${f(loss)}}{${f(R)}\\%} = ${f(loss / (R / 100), 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-loinhuan', ch: 'ch6', title: 'Lợi nhuận nhà sản xuất/nhà đầu tư', make() {
      const rows = [0, 1, 2].map(() => { const cost = r(500, 3000, 50), lntt = Math.round(cost * r(5, 15) / 100); return { cost, lntt }; });
      const rates = rows.map(x => x.lntt / x.cost), avg = rates.reduce((a, b) => a + b, 0) / 3, c = r(1000, 9000, 100), p = c * avg;
      return {
        q: `Tổng (giá vốn + CPBH + CPQLDN + CPTC) và lợi nhuận trước thuế bình quân 3 năm của 3 doanh nghiệp sản xuất tài sản tương tự (tỷ đồng): DN1 ${rows[0].cost} và ${rows[0].lntt}; DN2 ${rows[1].cost} và ${rows[1].lntt}; DN3 ${rows[2].cost} và ${rows[2].lntt}. Chi phí tái tạo chưa gồm lợi nhuận là ${f(c)} tr.đ. Tính chi phí tái tạo đã gồm lợi nhuận nhà sản xuất (triệu đồng).`,
        ans: c + p, tol: 0.005, unit: 'tr.đ',
        exp: `$$\\text{Tỷ lệ} = \\dfrac{1}{3}\\left(${rates.map(x => f(x * 100, 2) + '\\%').join(' + ')}\\right) = ${f(avg * 100, 3)}\\%$$ $$LN = ${f(c)} \\times ${f(avg * 100, 3)}\\% = ${f(p, 1)} \\Rightarrow CP = ${f(c + p, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-sosanh', ch: 'ch5', title: 'Phương pháp so sánh – mức giá chỉ dẫn', make() {
      const base = r(40, 120);
      const c = [0, 1, 2].map(() => ({ p: base + r(-10, 10), a1: r(-10, 10, 5), a2: r(-15, 15, 5) }));
      const ind = c.map(x => x.p * (1 + x.a1 / 100) * (1 + x.a2 / 100)), avg = ind.reduce((a, b) => a + b, 0) / 3;
      const gross = c.map((x, k) => Math.abs(x.p * x.a1 / 100) + Math.abs(x.p * (1 + x.a1 / 100) * x.a2 / 100));
      let best = 0; gross.forEach((g, k) => { if (g < gross[best]) best = k; });
      const area = r(60, 200, 10);
      return {
        q: `Ba TSSS (đơn giá đã quy về thời điểm TĐG, tr/m²): TSS1 ${c[0].p}, TSS2 ${c[1].p}, TSS3 ${c[2].p}. Điều chỉnh pháp lý (trước) lần lượt ${c.map(x => (x.a1 > 0 ? '+' : '') + x.a1 + '%').join('; ')}; điều chỉnh vị trí (sau, tính trên giá đã điều chỉnh pháp lý) lần lượt ${c.map(x => (x.a2 > 0 ? '+' : '') + x.a2 + '%').join('; ')}. Chọn đơn giá của TSSS có tổng điều chỉnh gộp nhỏ nhất. Tính giá trị lô đất ${area} m² (triệu đồng).`,
        ans: ind[best] * area, tol: 0.005, unit: 'tr.đ',
        exp: `<p>Mức giá chỉ dẫn: ${ind.map((x, k) => 'TSS' + (k + 1) + ' = ' + f(x, 3)).join('; ')} (trung bình ${f(avg, 3)}; chênh lệch ${ind.map(x => f((x / avg - 1) * 100, 1) + '%').join('; ')}).</p><p>Tổng điều chỉnh gộp: ${gross.map((g, k) => 'TSS' + (k + 1) + ' = ' + f(g, 3)).join('; ')} → chọn TSS${best + 1}.</p>$$V = ${f(ind[best], 3)} \\times ${area} = ${f(ind[best] * area, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-capm', ch: 'ch7', title: 'CAPM và WACC', make() {
      const rf = r(3, 6, 0.5), rm = r(10, 15, 0.5), b = r(8, 15) / 10, d = r(20, 60, 10), kd = r(7, 12, 0.5), t = 20;
      const ke = rf + b * (rm - rf), w = (100 - d) / 100 * ke + d / 100 * kd * (1 - t / 100);
      return {
        q: `Rf = ${f(rf)}%, Rm = ${f(rm)}%, β = ${f(b)}. Nợ vay chiếm ${d}% tổng vốn, lãi vay trước thuế ${f(kd)}%, thuế suất TNDN ${t}%. Tính WACC (%).`,
        ans: w, tol: 0.003, unit: '%',
        exp: `$$K_e = ${f(rf)}\\% + ${f(b)} \\times (${f(rm)}\\% - ${f(rf)}\\%) = ${f(ke, 3)}\\%$$ $$WACC = ${100 - d}\\% \\times ${f(ke, 3)}\\% + ${d}\\% \\times ${f(kd)}\\% \\times (1-${t}\\%) = ${f(w, 3)}\\%$$`
      };
    }
  });
  GEN.push({
    id: 'gen-egim', ch: 'ch7', title: 'Tỷ suất vốn hóa theo số nhân thu nhập hiệu quả', make() {
      const price = r(8000, 30000, 500), egi = Math.round(price / r(8, 14)), opr = r(20, 40);
      const egim = price / egi, R = (1 - opr / 100) / egim;
      return {
        q: `Tài sản so sánh bán với giá ${f(price)} tr.đ, tổng thu nhập hiệu quả ${f(egi)} tr.đ/năm, tỷ lệ chi phí hoạt động ${opr}%. Tính tỷ suất vốn hóa (%).`,
        ans: R * 100, tol: 0.004, unit: '%',
        exp: `$$EGIM = \\dfrac{${f(price)}}{${f(egi)}} = ${f(egim, 4)}$$ $$R = \\dfrac{1 - ${opr}\\%}{${f(egim, 4)}} = ${f(R * 100, 3)}\\%$$`
      };
    }
  });
  GEN.push({
    id: 'gen-mucdosudung', ch: 'ch6', title: 'Hao mòn vật lý theo mức độ sử dụng', make() {
      const design = r(50, 200, 10) * 1000, used = Math.round(design * r(10, 80) / 100), c = r(500, 5000, 50);
      const rate = used / design;
      return {
        q: `Một máy được thiết kế để chạy ${f(design)} giờ, đã vận hành ${f(used)} giờ. Chi phí thay thế mới ${f(c)} tr.đ. Tính giá trị hao mòn vật lý (triệu đồng).`,
        ans: c * rate, tol: 0.005, unit: 'tr.đ',
        exp: `$$\\text{Tỷ lệ HM} = \\dfrac{${f(used)}}{${f(design)}} = ${f(rate * 100, 2)}\\%$$ $$HM = ${f(c)} \\times ${f(rate * 100, 2)}\\% = ${f(c * rate, 1)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-dieuchinh', ch: 'ch5', title: 'Tổng điều chỉnh gộp và thuần', make() {
      const p = r(20, 100), adj = [r(-10, 10, 5), r(-15, 15, 5), r(-10, 10, 5)].filter(x => x !== 0); if (!adj.length) adj.push(5);
      const amts = adj.map(a => p * a / 100), gross = amts.reduce((s, x) => s + Math.abs(x), 0), net = amts.reduce((s, x) => s + x, 0);
      return {
        q: `TSSS có đơn giá ${p} tr/m², các điều chỉnh (tính trên đơn giá gốc): ${adj.map(a => (a > 0 ? '+' : '') + a + '%').join('; ')}. Tính tổng giá trị điều chỉnh GỘP (tr/m²).`,
        ans: gross, tol: 0.005, unit: 'tr/m²',
        exp: `<p>Mức điều chỉnh: ${amts.map(x => f(x, 2)).join('; ')}</p>$$\\text{Gộp} = \\sum|\\Delta| = ${f(gross, 2)};\\qquad \\text{Thuần} = \\sum \\Delta = ${f(net, 2)}$$`
      };
    }
  });
  GEN.push({
    id: 'gen-mortgage', ch: 'ch7', title: 'Khả năng thanh toán nợ (DCR)', make() {
      const dcr = r(12, 16) / 10, M = r(50, 75, 5), i = r(8, 12, 0.5), n = r(10, 25, 5);
      const Rm = (i / 100) / (1 - Math.pow(1 + i / 100, -n)), R = dcr * M / 100 * Rm;
      return {
        q: `Ngân hàng yêu cầu hệ số khả năng thanh toán nợ DCR = ${f(dcr)}; tỷ lệ cho vay ${M}% giá trị; lãi suất ${f(i)}%/năm, trả góp đều ${n} năm. Tính tỷ suất vốn hóa R (%).`,
        ans: R * 100, tol: 0.004, unit: '%',
        exp: `$$R_m = \\dfrac{${f(i)}\\%}{1-(1+${f(i)}\\%)^{-${n}}} = ${f(Rm * 100, 4)}\\%$$ $$R = DCR \\times M \\times R_m = ${f(dcr)} \\times ${M}\\% \\times ${f(Rm * 100, 4)}\\% = ${f(R * 100, 3)}\\%$$`
      };
    }
  });
})();
