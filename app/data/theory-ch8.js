window.THEORY = window.THEORY || [];
THEORY.push({
  id: 'ch8', no: 8, title: 'Tiêu chuẩn thẩm định giá quốc tế IVS 2025',
  pdf: 'docs/Tieu chuan IVS 2025.pdf',
  sections: [
    { h: 'Tổng quan IVS 2025', html: `
<p>Bộ <b>Tiêu chuẩn Thẩm định giá Quốc tế (IVS)</b> do Hội đồng Tiêu chuẩn Thẩm định giá Quốc tế (<b>IVSC</b>) ban hành; bản IVS 2025 có hiệu lực từ <b>31/01/2025</b>.</p>
<table>
<tr><th>Chuẩn mực chung</th><th>Nội dung chính</th></tr>
<tr><td>IVS 100 – Khung thẩm định giá</td><td>Nguyên tắc chung: tuân thủ, đạo đức, năng lực, tính độc lập, khách quan</td></tr>
<tr><td>IVS 101 – Phạm vi công việc</td><td>Các điều khoản phải thống nhất bằng văn bản giữa khách hàng và thẩm định viên</td></tr>
<tr><td>IVS 102 – Cơ sở giá trị</td><td>6 cơ sở giá trị do IVS xác định + tiền đề giá trị</td></tr>
<tr><td>IVS 103 – Cách tiếp cận</td><td>Thị trường, thu nhập, chi phí</td></tr>
<tr><td>IVS 104 – Dữ liệu và đầu vào</td><td>Lựa chọn, đánh giá dữ liệu; yếu tố ESG</td></tr>
<tr><td>IVS 105 – Mô hình định giá</td><td>Lựa chọn, kiểm soát, tài liệu hóa mô hình</td></tr>
<tr><td>IVS 106 – Tài liệu và báo cáo</td><td>Hồ sơ, báo cáo thẩm định giá, báo cáo soát xét</td></tr>
</table>` },
    { h: 'IVS 101 – Phạm vi công việc', html: `
<p>Phạm vi công việc (còn gọi là điều khoản cam kết) mô tả các điều khoản cơ bản của cuộc thẩm định giá; áp dụng cho mọi cuộc định giá dù sử dụng nội bộ hay bên ngoài. Phải <b>xác lập và thống nhất bằng văn bản</b> trước khi hoàn thành báo cáo; mọi thay đổi cũng phải thống nhất bằng văn bản.</p>
<p>Phạm vi công việc phải xác định rõ:</p>
<ol type="a">
<li>Tài sản và/hoặc nợ phải trả được định giá;</li>
<li>Khách hàng (nội bộ hoặc bên ngoài);</li>
<li>Mục đích sử dụng dự định (mục đích thẩm định giá);</li>
<li>Người sử dụng dự định;</li>
<li>Thẩm định viên (cá nhân, nhóm…) – phải công bố mọi xung đột lợi ích;</li>
<li><b>Đồng tiền</b> định giá;</li>
<li><b>Ngày định giá</b> (nếu khác ngày báo cáo phải nêu rõ);</li>
<li>Cơ sở giá trị (trích dẫn nguồn định nghĩa);</li>
<li>Tính chất, mức độ công việc và hạn chế;</li>
<li>Bản chất và nguồn thông tin dựa vào;</li>
<li>Các giả định đặc biệt;</li>
<li>Chuyên gia được sử dụng;</li>
<li>Các yếu tố <b>môi trường, xã hội và quản trị (ESG)</b>;</li>
<li>Loại báo cáo, sản phẩm bàn giao;</li>
<li>Hạn chế sử dụng, phân phối, xuất bản báo cáo;</li>
<li>Tuyên bố <b>tuân thủ IVS</b>.</li>
</ol>
<p>Nếu phạm vi công việc có quá nhiều hạn chế thì có thể không dẫn đến cuộc định giá tuân thủ IVS.</p>
<div class="tip">So sánh TT 30/2024: Việt Nam chia "phạm vi công việc" thành 6 bước quy trình; IVS 101 tập trung vào các điều khoản thỏa thuận trước khi thực hiện.</div>` },
    { h: 'IVS 102 – Cơ sở giá trị', html: `
<p>Cơ sở giá trị mô tả tiền đề/yêu cầu cơ bản làm nền cho giá trị được báo cáo; ảnh hưởng đến việc chọn phương pháp, đầu vào, giả định và giá trị cuối cùng.</p>
<h4>6 cơ sở giá trị do IVS xác định</h4>
<table>
<tr><th>Cơ sở</th><th>Định nghĩa tóm tắt</th></tr>
<tr><td><b>A10 – Giá trị thị trường</b></td><td>Số tiền ước tính mà tài sản/nợ phải trả sẽ được trao đổi vào ngày định giá giữa người mua sẵn sàng và người bán sẵn sàng trong giao dịch ngang giá (arm's length), sau khi tiếp thị phù hợp, các bên hành động hiểu biết, thận trọng và không bị ép buộc.</td></tr>
<tr><td><b>A20 – Giá thuê thị trường</b></td><td>Số tiền ước tính mà một quyền lợi BĐS sẽ được cho thuê vào ngày định giá theo các điều khoản thuê phù hợp, các điều kiện tương tự giá trị thị trường.</td></tr>
<tr><td><b>A30 – Giá trị công bằng</b> (Equitable Value)</td><td>Giá ước tính cho việc chuyển nhượng giữa <b>các bên cụ thể</b>, có hiểu biết và sẵn sàng, phản ánh lợi ích tương ứng của các bên. Là khái niệm <b>rộng hơn</b> giá trị thị trường (tương ứng "giá trị ngang bằng" ở VN).</td></tr>
<tr><td><b>A40 – Giá trị đầu tư</b> (Investment Value/Worth)</td><td>Giá trị của tài sản đối với một chủ sở hữu cụ thể hoặc tiềm năng cho mục tiêu đầu tư/hoạt động riêng; không liên quan trao đổi giả định.</td></tr>
<tr><td><b>A50 – Giá trị cộng hưởng</b> (Synergistic Value)</td><td>Kết quả của việc kết hợp hai hay nhiều tài sản/lợi ích mà giá trị kết hợp lớn hơn tổng giá trị riêng lẻ ("marriage value").</td></tr>
<tr><td><b>A60 – Giá trị thanh lý</b></td><td>Số tiền thu được khi tài sản bị bán thanh lý, người bán buộc phải bán; theo (a) giao dịch có trật tự với thời gian tiếp thị điển hình hoặc (b) giao dịch bắt buộc với thời gian rút ngắn.</td></tr>
</table>
<p><b>Các cơ sở khác</b>: Giá trị hợp lý theo IFRS 13 (giá nhận được khi bán tài sản hoặc trả để chuyển nợ trong giao dịch có trật tự giữa các bên tham gia thị trường tại ngày đo lường); Giá trị hợp lý theo luật định.</p>
<h4>Tiền đề giá trị (Premise of Value)</h4>
<ul>
<li><b>A90 – Sử dụng cao nhất và tốt nhất</b>: cách sử dụng, từ góc độ người tham gia, tạo ra giá trị cao nhất; phải khả thi về vật lý, được pháp luật cho phép, khả thi tài chính.</li>
<li><b>A100 – Sử dụng hiện tại</b>: cách sử dụng hiện có (có thể nhưng không nhất thiết là HBU).</li>
<li><b>A110 – Thanh lý có trật tự</b>: bán thanh lý trong thời gian hợp lý để tìm người mua, bán theo nguyên trạng.</li>
<li><b>A120 – Bán bắt buộc</b>: người bán bị buộc phải bán, không có thời gian tiếp thị thích hợp.</li>
</ul>
<h4>Các vấn đề khác</h4>
<ul>
<li><b>Yếu tố đặc thù của chủ thể</b> (entity-specific): thường bị loại trừ khi định giá dựa trên thị trường (lợi ích thuế riêng, cộng hưởng riêng, quyền hạn chế riêng…).</li>
<li><b>Sự cộng hưởng</b>: chỉ xét cộng hưởng mà người tham gia thị trường khác cũng có được (với đa số cơ sở giá trị).</li>
<li><b>Giả định</b> (phù hợp với thực tế tại ngày định giá) và <b>giả định đặc biệt</b> (khác với thực tế tại ngày định giá, ví dụ: tòa nhà dự kiến đã hoàn thành) – phải hợp lý, có bằng chứng, phù hợp mục đích.</li>
<li><b>Chi phí giao dịch</b>: giá trị thường không điều chỉnh cho chi phí giao dịch của người mua/bán.</li>
</ul>` },
    { h: 'IVS 103 – Các cách tiếp cận', html: `
<p>Ba cách tiếp cận chính: <b>thị trường</b>, <b>thu nhập</b>, <b>chi phí</b>. Nên <b>tối đa hóa đầu vào quan sát được</b>. Không có phương pháp nào phù hợp mọi tình huống.</p>
<p>Khi lựa chọn, tối thiểu xem xét: cơ sở và tiền đề giá trị; điểm mạnh/yếu của từng phương pháp; sự phù hợp với bản chất tài sản và thông lệ thị trường; sự sẵn có của thông tin tin cậy; thông tin giá từ thị trường hoạt động.</p>
<div class="box">IVS: thẩm định viên <b>không bắt buộc</b> dùng nhiều hơn một phương pháp khi có độ tin cậy cao vào một phương pháp. <br>Việt Nam (TT 30/2024): <b>phải áp dụng ít nhất 02 phương pháp</b>, trừ 3 trường hợp ngoại lệ.</div>
<table>
<tr><th>Cách tiếp cận</th><th>Nên áp dụng (ảnh hưởng đáng kể) khi</th></tr>
<tr><td><b>Thị trường</b> – so sánh với tài sản giống hệt/tương tự có thông tin giá</td><td>(a) Tài sản vừa được bán trong giao dịch phù hợp; (b) tài sản hoặc tài sản tương tự được giao dịch công khai tích cực; (c) có giao dịch thường xuyên, gần đây của tài sản tương tự.</td></tr>
<tr><td><b>Thu nhập</b> – chuyển dòng tiền dự kiến thành một giá trị hiện tại</td><td>(a) Khả năng tạo thu nhập là yếu tố quan trọng ảnh hưởng giá trị; (b) có dự báo hợp lý về số lượng, thời điểm thu nhập nhưng thiếu so sánh thị trường đáng tin cậy.</td></tr>
<tr><td><b>Chi phí</b> – người mua không trả nhiều hơn chi phí có tài sản cùng tính hữu dụng</td><td>(a) Có thể tạo lại tài sản cùng tiện ích nhanh, không hạn chế pháp lý; (b) tài sản không trực tiếp tạo thu nhập, tính chất đặc biệt; (c) cơ sở giá trị dựa trên chi phí thay thế; (d) tài sản mới được tạo ra gần đây.</td></tr>
</table>
<p>Nhà đầu tư chỉ kỳ vọng được bù đắp cho <b>rủi ro hệ thống</b> (rủi ro thị trường, không thể đa dạng hóa).</p>` },
    { h: 'IVS 104, 105, 106', html: `
<h4>IVS 104 – Dữ liệu và đầu vào</h4>
<ul>
<li>Dữ liệu phải "phù hợp để sử dụng": <b>chính xác, đầy đủ, kịp thời, minh bạch</b>, liên quan đến tài sản và mục đích.</li>
<li>Được sử dụng chuyên gia hoặc tổ chức dịch vụ nhưng thẩm định viên chịu trách nhiệm đánh giá.</li>
<li>Phải tài liệu hóa nguồn dữ liệu, đầu vào quan trọng.</li>
<li>Phụ lục A10: xem xét các yếu tố <b>ESG</b> (môi trường, xã hội, quản trị) có ảnh hưởng trọng yếu đến giá trị.</li>
</ul>
<h4>IVS 105 – Mô hình định giá</h4>
<ul>
<li>Mô hình (bảng tính, phần mềm, thuật toán…) phải "phù hợp với mục đích": phản ánh cơ sở giá trị, phương pháp, đầu vào.</li>
<li>Thẩm định viên chịu trách nhiệm lựa chọn, kiểm tra, sử dụng và tài liệu hóa mô hình.</li>
</ul>
<h4>IVS 106 – Tài liệu và báo cáo</h4>
<ul>
<li>Hồ sơ đủ để người có năng lực khác hiểu được quá trình, đầu vào, kết luận.</li>
<li>Báo cáo định giá phải truyền đạt rõ: phạm vi công việc, mục đích, cơ sở giá trị, ngày định giá, phương pháp, đầu vào chính, giả định, kết luận giá trị, tuyên bố tuân thủ IVS.</li>
<li>Báo cáo soát xét định giá (valuation review) có yêu cầu riêng.</li>
</ul>` },
    { h: 'So sánh IVS 2025 và Chuẩn mực Việt Nam', html: `
<table>
<tr><th>Nội dung</th><th>IVS 2025</th><th>Chuẩn mực VN (2024)</th></tr>
<tr><td>Cơ sở giá trị</td><td>Thị trường, thuê thị trường, công bằng, đầu tư, cộng hưởng, thanh lý</td><td>Thị trường, thuê thị trường, đầu tư, bắt buộc phải bán, ngang bằng (+ hợp lý theo IFRS)</td></tr>
<tr><td>Số phương pháp</td><td>Không bắt buộc nhiều hơn 1</td><td>Ít nhất 2 (trừ ngoại lệ)</td></tr>
<tr><td>Phạm vi công việc</td><td>Danh mục điều khoản thỏa thuận (a)–(p)</td><td>6 bước công việc</td></tr>
<tr><td>Bán bắt buộc</td><td>Là tiền đề giá trị (A120)</td><td>Là cơ sở giá trị (giá trị bắt buộc phải bán)</td></tr>
<tr><td>ESG</td><td>Có yêu cầu xem xét</td><td>Chưa quy định riêng</td></tr>
</table>` }
  ]
});
