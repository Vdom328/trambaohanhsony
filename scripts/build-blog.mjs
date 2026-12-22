import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const BLOG_DIR = path.join(ROOT, 'blog');
fs.mkdirSync(BLOG_DIR, { recursive: true });

const ARTICLES = [
  {
    slug: 'tivi-sony-nhay-den-do-6-nhip',
    title: 'Tivi Sony nháy đèn đỏ 6 nhịp: Nguyên nhân cháy LED nền, cách thử đèn pin & chi phí sửa tại nhà',
    metaDesc:
      'Giải mã lỗi tivi Sony Bravia nháy đèn đỏ 6 nhịp (mã bảo vệ BL_ERR): cách dùng đèn pin điện thoại kiểm tra màn hình tại nhà, lý do không nối tắt bóng LED lẻ và bảng giá thay bộ LED nền tại Hà Nội.',
    category: 'Mã nháy đèn đỏ Sony',
    readTime: '6 phút đọc',
    datePublished: '2026-12-15',
    dateModified: '2026-12-22',
    image: 'tv-led-backlight.webp',
    imageW: 1200,
    imageH: 720,
    imageAlt: 'Khay 5 thanh đèn LED nền bên trong tivi màn hình phẳng mở kiểm tra thực tế',
    imageCaption: 'Dàn thanh đèn LED nền gắn trên mâm nhôm tản nhiệt phía sau tấm nền tinh thể lỏng LCD.',
    aeoSummary:
      'Khi tivi Sony Bravia nháy đèn đỏ 6 nhịp liên tiếp rồi nghỉ 3 giây lặp lại, bo chính đang kích hoạt mã bảo vệ BL_ERR (Backlight Error) do cháy thanh đèn LED nền hoặc sụt áp mạch cao áp driver LED. Hơn 90% ca lỗi này tấm nền màn hình vẫn nguyên vẹn, thay trọn bộ thanh LED mới ngay tại nhà Hà Nội trong 60–90 phút với chi phí 450.000đ – 1.400.000đ, bảo hành 6–12 tháng.',
    toc: [
      ['co-che-bl-err', 'Vì sao tivi Sony nháy đúng 6 nhịp đèn đỏ rồi tự tắt?'],
      ['cach-thu-den-pin', 'Cách tự kiểm tra màn hình còn sống hay không bằng đèn pin điện thoại'],
      ['bang-gia-thay-led', 'Bảng giá thay trọn bộ thanh LED nền theo kích thước inch tại Hà Nội'],
      ['ly-do-thay-dong-bo', 'Vì sao phải thay đồng bộ cả dàn LED thay vì nối tắt bóng cháy?']
    ],
    bodyHtml: `
      <h2 id="co-che-bl-err">1. Vì sao tivi Sony nháy đúng 6 nhịp đèn đỏ rồi tự tắt?</h2>
      <p>
        Trên các dòng tivi Sony Bravia như <span class="mono">KDL-43W800C</span>, <span class="mono">KD-49X8000G</span>,
        <span class="mono">KD-55X80J/X80K</span> hay <span class="mono">XR-65X90K</span>, tấm nền LCD không tự phát sáng mà cần hệ thống
        thanh đèn LED nền đặt phía sau chiếu xuyên qua lớp tinh thể lỏng. Mạch driver LED trên bo nguồn liên tục giám sát dòng điện đi qua các chuỗi LED này.
      </p>
      <p>
        Sau khoảng 10.000 – 18.000 giờ xem (tương đương 3–5 năm sử dụng gia đình, đặc biệt khi để chế độ hình ảnh Sống động / độ sáng tối đa 100%),
        một vài chip LED bị già hóa, tăng nội trở hoặc đứt mạch. Ngay lập tức IC điều khiển kéo chân báo lỗi <span class="mono">BL_ERR</span>
        về vi xử lý trung tâm, ngắt nguồn cao áp và phát tín hiệu đèn chờ chớp đỏ đúng <strong>6 nhịp mỗi chu kỳ</strong>.
      </p>

      <div class="callout-warn">
        <strong>Lưu ý an toàn:</strong> Khi tivi đã báo nháy đỏ 6 nhịp, bạn nên rút phích điện thay vì cố bấm nguồn bật lại 5–10 lần liên tiếp.
        Việc ép mạch driver khởi động lặp đi lặp lại khi tải LED đang hở hoặc chập dễ đánh thủng MOSFET nâng áp trên bo nguồn.
      </div>

      <h2 id="cach-thu-den-pin">2. Cách tự kiểm tra màn hình còn sống hay không bằng đèn pin điện thoại</h2>
      <p>
        Nhiều gia đình thấy màn hình tối đen hoàn toàn thường lo sợ hỏng màn hình phải bỏ tivi. Trước khi gọi kỹ thuật, bạn có thể kiểm tra trong 30 giây theo 3 bước:
      </p>
      <ol>
        <li>Với dòng máy tắt đèn nền nhưng chưa ngắt hẳn nguồn (vẫn nghe tiếng tivi nói): mở sẵn một kênh truyền hình hoặc bấm nút <span class="mono">HOME</span> trên điều khiển.</li>
        <li>Tắt bớt đèn trần phòng khách, bật đèn flash điện thoại dí sát cách mặt kính tivi khoảng 2–3 cm ở góc nghiêng.</li>
        <li>Quan sát kỹ vùng ánh sáng rọi vào: nếu thấy biểu tượng menu hoặc bóng hình chuyển động mờ bên trong thì <strong>tấm nền LCD 100% còn tốt</strong>, chỉ hỏng phần chiếu sáng nền.</li>
      </ol>

      <h2 id="bang-gia-thay-led">3. Bảng giá thay trọn bộ thanh LED nền theo kích thước inch tại Hà Nội</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kích thước tivi Sony</th>
              <th>Cấu trúc bộ LED phổ biến</th>
              <th>Thời gian làm tại nhà</th>
              <th>Chi phí trọn gói tham khảo</th>
              <th>Bảo hành</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>32 – 43 inch</strong> (<span class="mono">W660, W800C, X75K</span>)</td>
              <td>2 – 3 thanh LED nền hoặc 1 thanh LED viền</td>
              <td>45 – 60 phút</td>
              <td class="price-val">450.000đ – 750.000đ</td>
              <td>6 – 12 tháng</td>
            </tr>
            <tr>
              <td><strong>49 – 55 inch</strong> (<span class="mono">X7000, X8000, X80J/K</span>)</td>
              <td>Dàn LED nền 4 – 8 thanh hoặc cặp LED viền nhôm</td>
              <td>60 – 75 phút</td>
              <td class="price-val">750.000đ – 1.150.000đ</td>
              <td>6 – 12 tháng</td>
            </tr>
            <tr>
              <td><strong>65 – 75 inch</strong> (<span class="mono">X85J, X90J/K/L</span>)</td>
              <td>Dàn LED nền đa vùng (Full Array Local Dimming)</td>
              <td>75 – 90 phút</td>
              <td class="price-val">1.100.000đ – 1.450.000đ</td>
              <td>6 – 12 tháng</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ly-do-thay-dong-bo">4. Vì sao phải thay đồng bộ cả dàn LED thay vì nối tắt bóng cháy?</h2>
      <p>
        Một số nơi sửa giá rẻ chỉ tháo màn hình ra rồi hàn nối tắt hoặc thay lẻ đúng 1 hạt LED bị cháy. Cách làm này khiến các hạt LED cũ còn lại
        phải gánh dòng cao hơn, tạo đốm sáng loang lổ trên nền trắng và thường cháy tiếp bóng bên cạnh chỉ sau 3–6 tuần.
      </p>
      <p>
        Tại <strong>Công ty Minh Nhật</strong>, kỹ thuật viên luôn thay mới đồng bộ toàn bộ dàn thanh LED đế nhôm tản nhiệt đúng mã model, đồng thời
        hạ nhẹ dòng định mức đèn nền về khoảng 75–85% trong thông số kỹ thuật để mắt xem dịu hơn và kéo dài tuổi thọ bộ LED thêm nhiều năm.
      </p>
    `,
    faqs: [
      {
        q: 'Thay đèn LED nền tivi Sony 55 inch tại nhà có phải mang máy về xưởng không?',
        a: 'Không cần mang đi. Kỹ thuật viên mang sẵn bộ thanh LED đúng mã model và thảm xốp chuyên dụng để tháo nhấc tấm kính an toàn ngay tại phòng khách gia đình trong khoảng 60–75 phút.'
      },
      {
        q: 'Tivi Sony nháy đèn đỏ 6 nhịp có khi nào hỏng bo nguồn chứ không hỏng LED không?',
        a: 'Khoảng 10–15% ca nháy 6 nhịp là do lỗi IC dao động cao áp LED hoặc khô tụ lọc đường cấp LED trên bo nguồn/bo LD, còn dàn đèn LED vẫn sáng tốt khi thử bằng máy test LED độc lập. Kỹ thuật viên sẽ đo thử cả hai để báo đúng phần hỏng.'
      },
      {
        q: 'Sau khi thay đèn LED nền thì chất lượng màu sắc màn hình có bị giảm không?',
        a: 'Khi dùng đúng bộ thanh LED chuẩn nhiệt màu của model Sony Bravia và căn chỉnh đúng các tấm phim khuếch tán sáng, độ sáng và màu sắc hiển thị giữ nguyên như ban đầu, không bị đốm sáng hay hở viền.'
      }
    ]
  },
  {
    slug: 'bang-ma-loi-nhay-den-do-tivi-sony',
    title: 'Bảng mã lỗi tivi Sony nháy đèn đỏ 2, 3, 4, 5, 6, 8 nhịp đầy đủ & hướng xử lý an toàn',
    metaDesc:
      'Hướng dẫn cách đếm đúng chu kỳ đèn chờ Standby chớp đỏ trên tivi Sony Bravia và bảng tra cứu nguyên nhân kỹ thuật cho các mã 2, 3, 4, 5, 6, 8 nhịp kèm chi phí sửa tại Hà Nội.',
    category: 'Mã nháy đèn đỏ Sony',
    readTime: '8 phút đọc',
    datePublished: '2026-12-16',
    dateModified: '2026-12-22',
    image: 'repair-board.webp',
    imageW: 1000,
    imageH: 750,
    imageAlt: 'Cụm bo mạch nguồn xung AC-DC với biến áp và tụ lọc nguồn trong thiết bị điện tử',
    imageCaption: 'Khối nguồn xung AC-DC cung cấp điện áp 3.3V Standby và 12V chính cho toàn bộ bo mạch tivi.',
    aeoSummary:
      'Hệ thống tự chẩn đoán của tivi Sony Bravia biểu thị khu vực hỏng phần cứng thông qua số lần đèn nguồn nháy đỏ liên tiếp trước mỗi quãng nghỉ 3 giây: 2 nhịp là lỗi bo nguồn chính, 3 nhịp lỗi mạch nguồn DC/âm thanh bo chính, 4 nhịp lỗi LD board, 5 nhịp lỗi bo T-con hoặc tấm nền, 6 nhịp cháy thanh LED nền và 8 nhịp lỗi phần mềm hoặc chip nhớ eMMC.',
    toc: [
      ['cach-dem-nhip', 'Cách đếm chính xác số nhịp đèn đỏ trên tivi Sony Bravia'],
      ['bang-tong-hop', 'Bảng đối chiếu kỹ thuật 6 mã nháy đèn đỏ phổ biến nhất'],
      ['quy-trinh-reset', 'Thao tác xả tụ kiểm tra sơ bộ trước khi gọi thợ'],
      ['khi-nao-sua-tai-nha', 'Mã lỗi nào sửa hoàn tất ngay tại nhà trong 1 giờ?']
    ],
    bodyHtml: `
      <h2 id="cach-dem-nhip">1. Cách đếm chính xác số nhịp đèn đỏ trên tivi Sony Bravia</h2>
      <p>
        Đèn báo ở cạnh dưới logo SONY không nháy ngẫu nhiên. Khi phát hiện một đường điện áp vượt ngưỡng an toàn, vi xử lý ngắt rơ-le nguồn chính
        và phát chuỗi chớp đỏ theo quy luật: <strong>chớp liên tiếp N lần (mỗi lần cách nhau 0,5 giây) -> tắt nghỉ khoảng 3 giây -> lặp lại đúng N lần</strong>.
      </p>
      <p>
        Ví dụ: nếu đèn chớp <em>đỏ - đỏ - đỏ - đỏ - đỏ - đỏ</em> rồi tắt 3 giây mới chớp lại từ đầu, máy đang báo <strong>mã lỗi 6 nhịp</strong>.
        Việc đếm đúng con số này giúp kỹ thuật viên mang theo chính xác bo mạch và linh kiện cần thiết ngay từ lần ghé đầu tiên.
      </p>

      <h2 id="bang-tong-hop">2. Bảng đối chiếu kỹ thuật 6 mã nháy đèn đỏ phổ biến nhất</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mã nhịp đỏ</th>
              <th>Tên tín hiệu bảo vệ</th>
              <th>Linh kiện hỏng thực tế thường gặp</th>
              <th>Khả năng sửa tại nhà</th>
              <th>Chi phí tham khảo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="blink-code">02 NHỊP</span></td>
              <td class="mono">MAIN_PWR_ERR</td>
              <td>Mất áp 12V/19.5V từ bo nguồn hoặc chạm adapter nguồn rời trên dòng W6/W8.</td>
              <td><span class="badge-ok">Hoàn tất 60p</span></td>
              <td class="price-val">450.000đ – 1.200.000đ</td>
            </tr>
            <tr>
              <td><span class="blink-code">03 NHỊP</span></td>
              <td class="mono">DC_ALERT / AUD_ERR</td>
              <td>Hỏng IC ổn áp DC-DC (3.3V, 1.8V, 1.2V) hoặc chập IC công suất loa trên bo chính.</td>
              <td><span class="badge-ok">Hoàn tất 60–90p</span></td>
              <td class="price-val">650.000đ – 1.800.000đ</td>
            </tr>
            <tr>
              <td><span class="blink-code">04 NHỊP</span></td>
              <td class="mono">LD_ERR / PANEL_SYNC</td>
              <td>Lỗi bo điều khiển LED cục bộ (LD Board) hoặc sụt áp khối quét màn hình trên một số đời 4K.</td>
              <td><span class="badge-ok">Đo kiểm tại nhà</span></td>
              <td class="price-val">550.000đ – 1.500.000đ</td>
            </tr>
            <tr>
              <td><span class="blink-code">05 NHỊP</span></td>
              <td class="mono">TCON_ERR / P_ID_ERR</td>
              <td>Oxy hóa chân cáp LVDS, chập tụ gốm bo T-con hoặc lỗi nhận diện ID tấm nền màn hình.</td>
              <td><span class="badge-ok">Đo áp tại nhà</span></td>
              <td class="price-val">500.000đ – 1.500.000đ</td>
            </tr>
            <tr>
              <td><span class="blink-code">06 NHỊP</span></td>
              <td class="mono">BACKLIGHT_ERR</td>
              <td>Đứt hoặc chập bóng trên dàn thanh đèn LED nền; đôi khi do lỗi IC driver cao áp LED.</td>
              <td><span class="badge-ok">Hoàn tất 60–90p</span></td>
              <td class="price-val">450.000đ – 1.400.000đ</td>
            </tr>
            <tr>
              <td><span class="blink-code">08 NHỊP</span></td>
              <td class="mono">SW_WDT / EMMC_ERR</td>
              <td>Treo watchdog phần mềm Android TV hoặc lỗi vùng nhớ hệ thống trên chip eMMC bo chính.</td>
              <td><span class="badge-ok">Hoàn tất 60p</span></td>
              <td class="price-val">550.000đ – 1.600.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="quy-trinh-reset">3. Thao tác xả tụ kiểm tra sơ bộ trước khi gọi thợ</h2>
      <p>
        Đôi khi điện lưới thoáng sụt áp hoặc xung nhiễu qua cổng HDMI từ đầu truyền hình cáp làm mạch bảo vệ ngắt tạm thời. Bạn hãy thử đúng 1 lần quy trình xả tĩnh điện sau:
      </p>
      <ul>
        <li>Rút phích nguồn tivi ra khỏi ổ cắm tường và tháo toàn bộ dây HDMI, USB, cáp mạng LAN, dây ăng-ten đang cắm vào máy.</li>
        <li>Nhấn giữ nút nguồn vật lý trên thân tivi trong 15 giây để xả hết điện tích dư trong tụ nguồn, sau đó để máy nghỉ đủ 10 phút.</li>
        <li>Chỉ cắm lại duy nhất dây nguồn tivi vào ổ điện chắc chắn rồi bật máy. Nếu đèn vẫn lặp lại đúng chu kỳ nháy đỏ cũ, chắc chắn có linh kiện phần cứng đã hỏng.</li>
      </ul>

      <h2 id="khi-nao-sua-tai-nha">4. Mã lỗi nào sửa hoàn tất ngay tại nhà trong 1 giờ?</h2>
      <p>
        Thực tế phục vụ tại 12 quận Hà Nội cho thấy các mã <strong>2 nhịp, 3 nhịp, 6 nhịp và 8 nhịp</strong> gần như luôn xử lý dứt điểm ngay tại phòng khách
        trong 60–90 phút khi gia đình cung cấp trước ảnh chụp tem model phía sau lưng máy. Riêng mã <strong>5 nhịp</strong>, kỹ thuật viên cần đo trực tiếp
        điện áp <span class="mono">VGH/VGL</span> trên bo T-con để phân biệt hỏng bo T-con/cáp (chi phí thấp) với trường hợp chạm mạch bên trong kính màn hình.
      </p>
    `,
    faqs: [
      {
        q: 'Tivi Sony dùng cục nguồn rời (adapter 19.5V) nháy đèn đỏ 2 nhịp có tự kiểm tra được không?',
        a: 'Với các model Sony 32–49 inch dùng adapter 19.5V bên ngoài (như dòng W650D, W660E, W800F), nháy 2 nhịp khá hay do chính cục sạc adapter bị khô tụ sụt áp khi có tải. Kỹ thuật viên sẽ mang sẵn adapter chuẩn 19.5V thử trực tiếp trước khi mở máy.'
      },
      {
        q: 'Đèn tivi Sony nháy màu cam và xanh lá cùng lúc có phải lỗi phần cứng không?',
        a: 'Không. Đèn nháy luân phiên cam – xanh hoặc trắng chậm thường báo tivi đang cập nhật phần mềm hệ thống (Firmware Update). Lúc này tuyệt đối không rút điện, hãy chờ 10–15 phút cho máy tự cập nhật xong.'
      },
      {
        q: 'Chi phí kiểm tra mã nháy đèn đỏ tại nhà Hà Nội được tính thế nào?',
        a: 'Kỹ thuật viên Minh Nhật đo xác định chính xác bo lỗi và báo giá trọn gói trước khi sửa. Khách đồng ý mới thực hiện và chỉ thanh toán đúng số tiền đã chốt sau khi máy chạy ổn định.'
      }
    ]
  },
  {
    slug: 'tivi-co-tieng-nhung-mat-hinh',
    title: 'Tivi có tiếng nhưng mất hình: Cách phân biệt cháy LED nền với hỏng tấm nền màn hình',
    metaDesc:
      'Tivi vẫn phát tiếng bình thường nhưng màn hình tối đen? Hướng dẫn phân biệt nhanh lỗi cháy thanh đèn LED nền với lỗi bo T-con hoặc hỏng màn hình để không bị báo sai giá sửa chữa.',
    category: 'Màn hình & Đèn LED',
    readTime: '5 phút đọc',
    datePublished: '2026-12-17',
    dateModified: '2026-12-22',
    image: 'tv-led-backlight.webp',
    imageW: 1200,
    imageH: 720,
    imageAlt: 'Bên trong khung tivi LED hiển thị 5 thanh đèn nền trắng sau khi nhấc tấm kính LCD',
    imageCaption: 'Khi 1 thanh LED đứt mạch, toàn bộ cụm đèn nền tắt tối dù tấm kính LCD phía trước vẫn tạo hình bình thường.',
    aeoSummary:
      'Tivi có tiếng nhưng mất hình (màn tối đen) xảy ra ở 3 kịch bản chính: khoảng 75% do cháy thanh đèn LED nền (soi đèn pin sát kính vẫn thấy hình mờ), khoảng 15% do mất áp 12V cấp lên bo T-con khiến màn sáng mờ xanh đen nhưng không có chi tiết ảnh, và khoảng 10% do chập tab màn hình. Thay bộ LED nền tại nhà chỉ tốn 450.000đ – 1.400.000đ, rẻ hơn gấp 3–5 lần so với thay màn hình.',
    toc: [
      ['ba-nguyen-nhan', '3 trường hợp khiến tivi vẫn nói bình thường nhưng mất hình'],
      ['bang-phan-biet', 'Bảng phân biệt nhanh cháy LED nền, lỗi T-con và hỏng màn hình'],
      ['meo-tang-tuoi-tho', '3 cài đặt đơn giản giúp bộ đèn LED nền bền gấp đôi sau khi thay']
    ],
    bodyHtml: `
      <h2 id="ba-nguyen-nhan">1. Ba trường hợp khiến tivi vẫn nói bình thường nhưng mất hình</h2>
      <p>
        Khi loa tivi vẫn phát tiếng thời sự hoặc YouTube rõ ràng và điều khiển bấm tăng giảm âm lượng vẫn phản hồi, điều đó khẳng định
        <strong>khối nguồn chính và vi xử lý trung tâm trên Mainboard vẫn đang hoạt động tốt</strong>. Sự cố chỉ nằm ở nhánh hiển thị gồm 3 khả năng:
      </p>
      <ul>
        <li><strong>Trường hợp 1 — Tắt hoàn toàn ánh sáng nền (Cháy thanh LED nền / lỗi mạch cao áp LED):</strong> Mặt tivi đen thẫm như lúc rút điện, gõ nhẹ ngón tay lên màn không thấy ánh sáng lóe trắng.</li>
        <li><strong>Trường hợp 2 — Đèn nền vẫn sáng mờ tím/xám nhưng không có hình ảnh (Lỗi bo T-con hoặc lỏng cáp LVDS):</strong> Nhìn trong phòng tối thấy màn hình vẫn rực sáng nền xám xanh nhưng không có chữ hay menu.</li>
        <li><strong>Trường hợp 3 — Chập tải trên mạch gỗ tấm nền LCD/OLED:</strong> IC nguồn trên bo T-con bị kéo sụt áp <span class="mono">VGH/VGL</span> về 0V để tự bảo vệ, làm mất toàn bộ hình ảnh dù đèn nền vẫn sáng.</li>
      </ul>

      <h2 id="bang-phan-biet">2. Bảng phân biệt nhanh cháy LED nền, lỗi T-con và hỏng màn hình</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Dấu hiệu quan sát</th>
              <th>Kết quả soi đèn pin</th>
              <th>Linh kiện lỗi</th>
              <th>Chi phí sửa tham khảo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Màn đen kịt như tắt máy, không có ánh sáng hắt ở viền trong phòng tối</td>
              <td>Thấy rõ chữ/hình ảnh chuyển động mờ bên trong</td>
              <td><strong>Thanh đèn LED nền</strong> hoặc mạch cấp áp LED</td>
              <td class="price-val">450.000đ – 1.400.000đ</td>
            </tr>
            <tr>
              <td>Trong phòng tối thấy nền màn hình vẫn sáng xám xanh, gõ nhẹ có chớp sáng trắng</td>
              <td>Không thấy bất kỳ chữ hay hình mờ nào</td>
              <td><strong>Bo T-con</strong> mất áp hoặc tuột/oxy hóa cáp LVDS</td>
              <td class="price-val">500.000đ – 1.100.000đ</td>
            </tr>
            <tr>
              <td>Trước khi tối hẳn từng xuất hiện vệt sọc ngang, rèm đen kéo dần từ dưới lên</td>
              <td>Không có hình hoặc chỉ lờ mờ nửa trên màn hình</td>
              <td><strong>Chập mạch tab COF / tấm nền</strong></td>
              <td class="price-val">Đo kiểm cứu màn hoặc thay panel</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="meo-tang-tuoi-tho">3. Ba cài đặt đơn giản giúp bộ đèn LED nền bền gấp đôi sau khi thay</h2>
      <p>
        Nhiều gia đình từ lúc mua tivi về để nguyên chế độ trưng bày siêu thị (Vivid / Sống động) khiến dàn LED luôn chạy 100% công suất nhiệt.
        Sau khi thay bộ thanh LED mới, kỹ thuật viên Minh Nhật luôn hỗ trợ chỉnh lại 3 mục sau:
      </p>
      <ol>
        <li>Chuyển chế độ hình ảnh về <strong>Chuẩn (Standard)</strong> hoặc <strong>Rạp phim (Cinema)</strong> với mức Đèn nền (Backlight / Độ sáng) khoảng 65–75%.</li>
        <li>Bật cảm biến ánh sáng môi trường (Light Sensor) để tivi tự giảm công suất LED vào buổi tối, vừa đỡ mỏi mắt vừa giảm nhiệt mâm nhôm đến 15°C.</li>
        <li>Tắt nguồn bằng điều khiển và tránh che kín khe thoát nhiệt phía sau lưng tivi khi treo sát tường.</li>
      </ol>
    `,
    faqs: [
      {
        q: 'Tivi bị tím xanh toàn màn hình trước khi mất hình hẳn là bệnh gì?',
        a: 'Lớp huỳnh quang vàng trên chip LED nền đã bị thoái hóa sau vài năm nóng liên tục khiến ánh sáng chuyển sang màu xanh tím, sau đó vài bóng cháy đứt hẳn làm tivi tối đen. Thay trọn bộ thanh LED mới sẽ khôi phục màu trắng chuẩn 100%.'
      },
      {
        q: 'Dòng tivi OLED Sony có bị cháy thanh đèn LED nền không?',
        a: 'Tivi OLED không dùng đèn LED nền chiếu sau vì từng điểm ảnh OLED tự phát sáng độc lập. Nếu tivi OLED có tiếng mất hình hoặc nháy đỏ 4–5 nhịp, nguyên nhân nằm ở bo nguồn cấp áp OLED hoặc lỗi tấm nền OLED.'
      }
    ]
  },
  {
    slug: 'man-hinh-tivi-bi-soc-ngang-soc-doc',
    title: 'Màn hình tivi bị kẻ sọc ngang, sọc dọc, chồng hình: Khi nào cứu được màn gốc?',
    metaDesc:
      'Phân tích kỹ thuật lỗi màn hình tivi bị kẻ chỉ sọc ngang, sọc dọc màu, nháy chồng hai hình tại Hà Nội: trường hợp nào sửa bo T-con/cáp cứu được màn gốc và trường hợp nào cháy tab COF.',
    category: 'Màn hình & Đèn LED',
    readTime: '6 phút đọc',
    datePublished: '2026-12-18',
    dateModified: '2026-12-22',
    image: 'mainboard-ic.webp',
    imageW: 1000,
    imageH: 750,
    imageAlt: 'Vi mạch điều khiển tín hiệu hiển thị SMD và đường mạch in chính xác trên bo điện tử',
    imageCaption: 'Các đường tín hiệu vi sai tốc độ cao và tụ lọc áp trên mạch điều khiển hiển thị rất nhạy với hơi ẩm.',
    aeoSummary:
      'Màn hình tivi bị kẻ sọc, nhảy hai hình hoặc nhòe màu bắt nguồn từ 3 vị trí: cáp dẹt LVDS bị oxy hóa chân tiếp xúc, hỏng IC/tụ gốm trên bo T-con, hoặc chạm chập đường mạch quét trên tab COF dán sát tấm kính. Nếu gọi kỹ thuật kiểm tra sớm khi chưa cháy đen cháy khét tab kính và không xịt nước lau màn hình, khoảng 55–70% ca sọc ngang/chồng hình có thể xử lý giữ lại màn gốc với chi phí 500.000đ – 1.500.000đ.',
    toc: [
      ['soc-ngang-vs-soc-doc', 'Khác biệt kỹ thuật giữa sọc ngang chồng hình và sọc dọc chỉ màu'],
      ['bang-kha-nang-cuu-man', 'Bảng đánh giá tỷ lệ cứu màn hình gốc theo từng biểu hiện'],
      ['sai-lam-lau-man-hinh', 'Sai lầm số 1 tại các gia đình Hà Nội gây hỏng tab màn hình']
    ],
    bodyHtml: `
      <h2 id="soc-ngang-vs-soc-doc">1. Khác biệt kỹ thuật giữa sọc ngang chồng hình và sọc dọc chỉ màu</h2>
      <p>
        Tấm kính LCD điều khiển hàng triệu điểm ảnh thông qua mạng lưới đường quét ngang (Gate/CKV) chạy dọc hai biên kính và các tab cáp mềm COF
        (Chip-on-Film) dẫn dữ liệu cột dọc nằm ở cạnh dưới (hoặc cạnh trên) màn hình. Do cấu tạo này, hướng của đường sọc tiết lộ khá rõ vùng hư hỏng:
      </p>
      <ul>
        <li><strong>Sọc ngang thưa, nháy giật chồng hai bóng hình lên nhau sau 10–15 phút bật máy:</strong> Thường do chạm chập một bên đường xung quét dọc <span class="mono">CKV1/CKV2</span> hoặc lỗi bo T-con. Nhóm lỗi này có tỷ lệ tách chập cứu giữ lại màn hình gốc rất khả quan.</li>
        <li><strong>Sọc dọc thành dải băng rộng 5–10 cm hoặc nhiễu hạt màu toàn màn:</strong> Hay gặp do oxy hóa chân cáp bẹ LVDS nối từ bo chính sang bo T-con hoặc chập tụ lọc SMD trên thanh mạch gỗ.</li>
        <li><strong>1–3 đường chỉ sọc dọc sắc nét cố định một màu (đỏ, xanh lá, trắng) từ đỉnh xuống đáy:</strong> Thường do đứt ngầm mạch bên trong tab COF hoặc bong mạch tiếp xúc trên kính do nước ngấm.</li>
      </ul>

      <h2 id="bang-kha-nang-cuu-man">2. Bảng đánh giá tỷ lệ cứu màn hình gốc theo từng biểu hiện</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hiện tượng trên màn hình</th>
              <th>Nguyên nhân phổ biến</th>
              <th>Phương án xử lý tại nhà</th>
              <th>Chi phí tham khảo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nhảy chồng hai hình, rung giật hình theo chu kỳ vài giây</td>
              <td>Chạm xung quét <span class="mono">CKV</span> một vế kính hoặc lỗi T-con</td>
              <td>Xử lý tách đường chập mạch / thay T-con tại nhà</td>
              <td class="price-val">600.000đ – 1.400.000đ</td>
            </tr>
            <tr>
              <td>Trắng xóa màn hình, âm bản (lem màu như phim chụp X-quang)</td>
              <td>Hỏng IC Gamma hoặc mất áp <span class="mono">VCOM</span> trên bo T-con</td>
              <td>Thay bo T-con đúng mã panel tận nhà 45 phút</td>
              <td class="price-val">500.000đ – 1.200.000đ</td>
            </tr>
            <tr>
              <td>Kẻ sọc dọc mảnh cố định xuất hiện sau khi lau màn bằng khăn ướt</td>
              <td>Nước đọng gờ dưới ăn mòn cháy chân đồng tab COF</td>
              <td>Kiểm tra mức độ cháy tab; nặng cần đóng tab máy ép hoặc thay màn</td>
              <td class="price-val">Kiểm tra báo trước</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sai-lam-lau-man-hinh">3. Sai lầm số 1 tại các gia đình Hà Nội gây hỏng tab màn hình</h2>
      <p>
        Ở phần lớn tivi viền mỏng hiện nay, toàn bộ thanh mạch gỗ và các tab COF mỏng như tờ giấy đều đặt nằm ngửa ngay dưới khe viền nhựa đáy màn hình.
        Khi gia đình dùng bình xịt kính xịt thẳng lên mặt tivi, các giọt dung dịch chảy tuột xuống khe dưới chỉ trong 2 giây và ngấm trực tiếp vào chân tab đang mang điện áp 15V–28V,
        gây điện phân sủi xanh và cháy đứt mạch đồng.
      </p>
      <p>
        <strong>Cách vệ sinh đúng chuẩn:</strong> Rút điện tivi cho màn nguội, xịt một lượng sương rất nhẹ vào khăn sợi nhỏ (microfiber) cho khăn hơi ẩm rồi mới lau nhẹ bề mặt,
        tuyệt đối không để giọt nước chảy dọc xuống mép dưới.
      </p>
    `,
    faqs: [
      {
        q: 'Xử lý tách chập đường xung để cứu màn hình bị chồng hình có bền không?',
        a: 'Nếu một vế đường quét bên còn lại của tấm nền còn khỏe và chưa bị ẩm ăn mòn, sau khi xử lý cân bằng áp tại nhà tivi có thể xem ổn định thêm từ 1–3 năm với chi phí chỉ bằng 1/5 so với thay màn hình mới. Kỹ thuật viên Minh Nhật luôn báo rõ tình trạng thực tế và bảo hành 3–6 tháng.'
      },
      {
        q: 'Có nên vỗ hoặc bóp vào viền tivi khi thấy sọc dọc chập chờn không?',
        a: 'Tuyệt đối không. Khi tab cáp đang tiếp xúc kém, việc ấn mạnh vào viền dễ làm hai chân áp cao VGH (+27V) chạm sang chân tín hiệu bên cạnh gây cháy khét tab ngay lập tức.'
      }
    ]
  },
  {
    slug: 'tivi-sony-treo-logo-khong-vao-duoc-youtube-wifi',
    title: 'Tivi Sony Android/Google TV treo logo, tự khởi động lại hoặc mất Wi-Fi: Cách xử lý',
    metaDesc:
      'Hướng dẫn cách Hard Reset bằng phím cứng khi tivi Sony Bravia bị treo logo SONY / 4 vòng tròn Android, tự khởi động lại liên tục hoặc mục Wi-Fi bị mờ không bắt được mạng.',
    category: 'Bo chính & Phần mềm',
    readTime: '6 phút đọc',
    datePublished: '2026-12-19',
    dateModified: '2026-12-22',
    image: 'hero-technician.webp',
    imageW: 1200,
    imageH: 800,
    imageAlt: 'Kỹ thuật viên sử dụng mỏ hàn nhiệt chuẩn và kính hiển vi kiểm tra bo mạch chính tivi',
    imageCaption: 'Kiểm tra khối vi xử lý và chip nhớ eMMC lưu hệ điều hành trên bo mạch chính (Mainboard).',
    aeoSummary:
      'Khi tivi Sony Android TV hoặc Google TV đứng mãi ở chữ SONY, xoay 4 vòng tròn màu liên tục hoặc tự tắt bật, nguyên nhân thường do đầy/lỗi phân vùng hệ điều hành hoặc chip nhớ Flash eMMC trên bo chính đã hết tuổi thọ chu kỳ ghi xóa. Bạn có thể thử Hard Reset bằng nút nguồn cứng một lần; nếu máy vẫn treo hoặc kèm nháy đỏ 8 nhịp thì cần nạp lại eMMC hoặc thay bo chính tận nhà (chi phí 650.000đ – 1.800.000đ, bảo hành 6 tháng).',
    toc: [
      ['dau-hieu-loi-emmc', 'Phân biệt lỗi kẹt phần mềm nhẹ với lỗi hỏng chip nhớ eMMC'],
      ['cach-hard-reset', 'Quy trình Hard Reset phím cứng chuẩn cho tivi Sony không cần điều khiển'],
      ['loi-mat-wifi', 'Vì sao tivi Sony đột nhiên không bật được nút Wi-Fi hoặc mất điều khiển giọng nói?'],
      ['bang-chi-phi-bo-chinh', 'Bảng chi phí xử lý phần mềm, eMMC và card Wi-Fi tại nhà Hà Nội']
    ],
    bodyHtml: `
      <h2 id="dau-hieu-loi-emmc">1. Phân biệt lỗi kẹt phần mềm nhẹ với lỗi hỏng chip nhớ eMMC</h2>
      <p>
        Các dòng Smart TV chạy Android TV / Google TV hoạt động giống như một chiếc máy tính bảng gắn màn hình lớn: toàn bộ hệ điều hành, ứng dụng YouTube,
        Netflix và bộ nhớ đệm đều ghi đọc liên tục lên một con <strong>chip nhớ eMMC</strong> hàn chân BGA trên bo chính. Sau 4–6 năm hoạt động, các ô nhớ Flash bắt đầu phát sinh bad block dẫn đến:
      </p>
      <ul>
        <li>Bật máy hiện chữ <strong>SONY</strong> rồi đứng yên hoặc xoay 4 chấm màu Android quá 10 phút không vào được giao diện Home.</li>
        <li>Đang xem YouTube khoảng 15–20 phút máy tự sập tắt rồi tự khởi động lại từ đầu.</li>
        <li>Cài đặt lại khôi phục gốc xong nhưng tắt nguồn rút điện cắm lại thì mọi dữ liệu quay về trạng thái cũ trước khi xóa (chip nhớ đã chuyển sang chế độ khóa ghi Read-Only).</li>
      </ul>

      <h2 id="cach-hard-reset">2. Quy trình Hard Reset phím cứng chuẩn cho tivi Sony không cần điều khiển</h2>
      <p>
        Nếu tivi mới bị treo lần đầu do xung đột ứng dụng hoặc mất điện đột ngột khi đang tự cập nhật, bạn có thể thử khôi phục xuất xưởng bằng phím cứng theo đúng hướng dẫn kỹ thuật sau:
      </p>
      <ol>
        <li>Rút hẳn phích cắm nguồn của tivi ra khỏi ổ điện.</li>
        <li>Tìm cụm phím vật lý sau lưng hoặc cạnh dưới tivi: với máy chỉ có <strong>1 nút Nguồn duy nhất</strong>, nhấn và giữ chặt nút Nguồn; với máy có <strong>3 nút</strong>, nhấn giữ đồng thời nút <strong>Nguồn + Giảm âm lượng (-)</strong>.</li>
        <li>Vừa giữ tay ở phím cứng, vừa nhờ người nhà cắm lại phích điện nguồn. Tiếp tục giữ nguyên tay khoảng 15–30 giây cho đến khi đèn LED dưới đáy tivi chuyển sang <strong>màu xanh lá cây</strong> (hoặc trắng đứng yên) thì mới thả tay.</li>
        <li>Tivi sẽ tự khởi động lại hai lần để xóa bộ nhớ đệm và hiện màn hình thiết lập ngôn ngữ ban đầu.</li>
      </ol>
      <div class="callout-warn">
        <strong>Khi nào cần dừng ngay:</strong> Nếu sau 1 lần Hard Reset mà tivi vẫn đứng ở vòng tròn xoay hoặc chớp đèn vàng/đỏ 8 nhịp, bạn không nên làm đi làm lại nhiều lần vì chip nhớ eMMC đã lỗi phần cứng.
      </div>

      <h2 id="loi-mat-wifi">3. Vì sao tivi Sony đột nhiên không bật được nút Wi-Fi hoặc mất điều khiển giọng nói?</h2>
      <p>
        Trên hầu hết các model Sony Bravia, mạch thu phát Wi-Fi băng tần kép và Bluetooth (dùng kết nối micro tìm kiếm giọng nói trên remote) được tích hợp chung trên một <strong>module card rời nhỏ</strong> nối với bo chính qua cáp dẹt.
        Khi thanh gạt Wi-Fi trong Cài đặt tự bật rồi nhảy về Tắt ngay lập tức và đồng thời điều khiển không nhận lệnh giọng nói, 90% lỗi nằm ở card Wi-Fi/Bluetooth này hoặc oxy hóa chân cáp nối — thay thế tại nhà chỉ mất khoảng 35–45 phút.
      </p>

      <h2 id="bang-chi-phi-bo-chinh">4. Bảng chi phí xử lý phần mềm, eMMC và card Wi-Fi tại nhà Hà Nội</h2>
      <div class="table-wrap" style="margin: 18px 0 10px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hạng mục xử lý</th>
              <th>Thời gian thực hiện</th>
              <th>Giá tham khảo</th>
              <th>Bảo hành</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vệ sinh cáp &amp; thay module card Wi-Fi / Bluetooth chuẩn mã</td>
              <td>35 – 45 phút tại nhà</td>
              <td class="price-val">350.000đ – 750.000đ</td>
              <td>6 tháng</td>
            </tr>
            <tr>
              <td>Nạp lại phần mềm gốc &amp; thay chip nhớ eMMC mới trên bo chính</td>
              <td>60 – 90 phút</td>
              <td class="price-val">650.000đ – 1.100.000đ</td>
              <td>6 tháng</td>
            </tr>
            <tr>
              <td>Thay nguyên cụm bo chính (Mainboard) đúng model</td>
              <td>45 – 60 phút tại nhà</td>
              <td class="price-val">950.000đ – 1.800.000đ</td>
              <td>6 tháng</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    faqs: [
      {
        q: 'Tivi Sony đời cũ (dòng W600B, W700C không phải Android TV) không vào được YouTube có phải hỏng mạng không?',
        a: 'Với các dòng Internet TV Linux đời 2013–2015, ứng dụng YouTube mặc định cũ đôi khi ngừng hỗ trợ giao thức mới dù trình duyệt mạng vẫn thông. Trường hợp này gắn thêm một đầu Google TV Box qua cổng HDMI sẽ mượt và kinh tế hơn sửa bo.'
      },
      {
        q: 'Thay bo chính tivi Sony xong có cần đăng nhập lại tài khoản Google không?',
        a: 'Có. Bo chính mới tương đương một bộ nhớ hệ điều hành sạch hoàn toàn, kỹ thuật viên sẽ hỗ trợ kết nối lại Wi-Fi, cài sẵn YouTube, VTVgo và kiểm tra tìm kiếm giọng nói trước khi bàn giao.'
      }
    ]
  },
  {
    slug: 'tivi-khong-len-nguon-mua-nom-am-ha-noi',
    title: 'Tivi bật không lên nguồn sau đợt trời nồm ẩm Hà Nội: Nguyên nhân & 4 cách phòng tránh',
    metaDesc:
      'Vì sao vào tháng 2–4 âm lịch tại Hà Nội rất nhiều tivi bật không lên đèn nguồn, có tiếng lách tách khét nhẹ hoặc nháy đèn đỏ 2 nhịp? Kinh nghiệm bảo quản tivi mùa nồm từ thợ điện tử.',
    category: 'Bảo quản mùa nồm Hà Nội',
    readTime: '5 phút đọc',
    datePublished: '2026-12-20',
    dateModified: '2026-12-22',
    image: 'capacitor-moisture.webp',
    imageW: 1000,
    imageH: 750,
    imageAlt: 'Ảnh chụp thực tế các tụ hóa lọc nguồn bị phồng đỉnh và oxy hóa chân linh kiện trên bo mạch',
    imageCaption: 'Bụi bẩn hút ẩm trên bo mạch lâu ngày gây rò điện áp cao và làm phồng nắp tụ hóa lọc nguồn.',
    aeoSummary:
      'Vào mùa nồm ẩm Hà Nội (độ ẩm không khí đạt 85–98%), lớp bụi mịn tích tụ trên bo nguồn xung phía sau tivi hút hơi nước tạo thành màng dẫn điện, gây phóng điện cao áp 310V DC làm nổ cầu chì, chết IC nguồn cấp trước hoặc phồng tụ lọc thứ cấp. Khi bật máy nghe tiếng tách nhỏ hoặc mất hẳn đèn báo nguồn, hãy rút điện ngay thay vì sấy nóng mặt ngoài rồi gọi kỹ thuật kiểm tra bo nguồn tại nhà (chi phí 450.000đ – 1.200.000đ).',
    toc: [
      ['co-che-chap-am', 'Cơ chế hơi ẩm mùa nồm Hà Nội làm chập bo nguồn tivi'],
      ['co-nen-dung-may-say', 'Có nên lấy máy sấy tóc thổi vào khe sau tivi khi bật không lên?'],
      ['bang-kiem-tra-nguon', 'Bảng phân loại hiện tượng mất nguồn tivi tại nhà'],
      ['bon-cach-phong-tranh', '4 thói quen giữ tivi bền qua mùa nồm cho nhà đất & chung cư Hà Nội']
    ],
    bodyHtml: `
      <h2 id="co-che-chap-am">1. Cơ chế hơi ẩm mùa nồm Hà Nội làm chập bo nguồn tivi</h2>
      <p>
        Tại các quận nội thành Hà Nội, đặc biệt là tầng 1–2 nhà phố trong ngõ hoặc căn hộ mở cửa ban công đón gió Đông Nam ẩm vào tháng 2–4,
        tường gạch phía sau tivi thường đổ mồ hôi lạnh. Khi tivi tắt hẳn qua đêm, nhiệt độ bo mạch hạ xuống thấp hơn điểm sương khiến hơi nước ngưng tụ ngay trên bề mặt mạch in.
      </p>
      <p>
        Một bo mạch hoàn toàn sạch bụi vẫn có lớp sơn phủ cách điện, nhưng sau 2–3 năm sử dụng, lớp bụi mịn bám dày quanh chân <strong>tụ lọc nguồn chính 400V</strong>
        và chân IC dao động sơ cấp sẽ ngậm nước như miếng bọt biển. Ngay khoảnh khắc bạn bấm bật tivi buổi sáng, dòng cao áp phóng qua lớp bụi ẩm làm đứt cầu chì bảo vệ,
        chập MOSFET công suất hoặc làm rò áp khiến máy báo nháy đèn đỏ 2 nhịp.
      </p>

      <h2 id="co-nen-dung-may-say">2. Có nên lấy máy sấy tóc thổi vào khe sau tivi khi bật không lên?</h2>
      <div class="callout-warn">
        <strong>Cảnh báo kỹ thuật:</strong> Khi tivi đã bật không lên đèn báo hoặc vừa nghe tiếng "tạch" nhỏ phía sau lưng máy, cầu chì hoặc IC nguồn sơ cấp đã đứt/chập.
        Việc cầm máy sấy tóc thổi nóng trực tiếp vào khe nhựa sau lưng vừa không làm linh kiện đã đứt sống lại, vừa dễ làm biến dạng tấm phim phân cực mỏng bên trong màn hình nếu thổi quá nóng một chỗ.
      </div>

      <h2 id="bang-kiem-tra-nguon">3. Bảng phân loại hiện tượng mất nguồn tivi tại nhà</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hiện tượng quan sát</th>
              <th>Bước tự thử nhanh</th>
              <th>Khả năng hư hỏng thực tế</th>
              <th>Chi phí sửa tham khảo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mất hoàn toàn đèn báo chờ, bấm cả nút cứng trên thân máy cũng im lặng</td>
              <td>Cắm thử đèn bàn/quạt vào đúng ổ điện đó để loại trừ lỏng ổ cắm</td>
              <td>Đứt cầu chì, chập sơ cấp bo nguồn xung hoặc hỏng adapter 19.5V ngoài</td>
              <td class="price-val">450.000đ – 950.000đ</td>
            </tr>
            <tr>
              <td>Có đèn trắng/đỏ chờ nhưng bấm bật đèn tắt phụt rồi im hoặc chớp đỏ 2 nhịp</td>
              <td>Rút điện nghỉ 10 phút rồi bật thử 1 lần bằng nút trên thân tivi</td>
              <td>Phồng tụ lọc nguồn 12V thứ cấp hoặc chạm tải trên bo nguồn</td>
              <td class="price-val">500.000đ – 1.200.000đ</td>
            </tr>
            <tr>
              <td>Phải rút ra cắm lại 4–5 lần hoặc chờ trưa nắng ấm mới bật lên được</td>
              <td>Báo kỹ thuật vệ sinh sấy mạch &amp; thay tụ khô sớm</td>
              <td>Tụ hóa suy giảm trị số điện dung (khô tụ ESR cao) + rò ẩm keo mạch</td>
              <td class="price-val">450.000đ – 850.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="bon-cach-phong-tranh">4. Bốn thói quen giữ tivi bền qua mùa nồm cho nhà đất &amp; chung cư Hà Nội</h2>
      <ol>
        <li><strong>Giữ khoảng hở tối thiểu 7–10 cm với tường ẩm:</strong> Nếu bức tường treo tivi giáp nhà tắm hoặc tường hướng Đông Nam hay đổ mồ hôi, nên dùng giá treo có tay đòn cách tường thay vì ép sát lưng tivi vào mặt tường ướt.</li>
        <li><strong>Bật tivi hoạt động 20–30 phút mỗi ngày:</strong> Vào tuần nồm đỉnh điểm, hơi ấm tự nhiên tỏa ra từ bo nguồn và đèn nền khi xem buổi tối chính là cách sấy khô nội bộ an toàn và đều nhiệt nhất.</li>
        <li><strong>Để chế độ chờ (Standby) thay vì rút phích điện hằng đêm trong đợt nồm nặng:</strong> Khi còn nguồn chờ 3.3V, khối sơ cấp luôn duy trì mức nhiệt nhẹ cao hơn nhiệt độ phòng 2–3°C, hạn chế đọng sương trên bo nguồn (chỉ rút hẳn phích điện khi có mưa giông sấm sét hoặc đi vắng dài ngày).</li>
        <li><strong>Đóng kín cửa kính &amp; bật chế độ Dry điều hòa / máy hút ẩm:</strong> Giúp hạ độ ẩm phòng khách xuống dưới 65%, bảo vệ đồng thời cả bo nguồn lẫn cáp tab đáy màn hình.</li>
      </ol>
    `,
    faqs: [
      {
        q: 'Tivi bị sét đánh lan truyền mất nguồn có sửa lại bo nguồn cũ được không?',
        a: 'Nếu xung sét nhẹ chỉ làm nổ linh kiện chống sét (Varistor) và cầu chì đầu vào thì phục hồi bo nguồn zin rất nhanh. Trường hợp sét lan qua cổng HDMI hoặc dây mạng làm cháy cả vi xử lý bo chính, kỹ thuật sẽ kiểm tra tổng thể cả hai bo và báo tổng chi phí trước để gia đình cân nhắc.'
      },
      {
        q: 'Sửa bo nguồn tivi tại nhà xong có được vệ sinh bụi bên trong máy luôn không?',
        a: 'Có. Trong mọi ca mở nắp lưng kiểm tra tại nhà, kỹ thuật viên Minh Nhật luôn quét sạch bụi khe tản nhiệt và phủ vệ sinh sạch vùng mạch ẩm trước khi lắp lại máy.'
      }
    ]
  },
  {
    slug: 'co-nen-thay-man-hinh-tivi-bi-vo-khong',
    title: 'Tivi bị vỡ màn hình có sửa được không? Bảng so sánh chi phí thay màn 43–75 inch với mua mới',
    metaDesc:
      'Tivi bị va đập nứt kính trong, chảy mực đen có hàn hay ép lại được không? Bảng so sánh thực tế khi nào nên thay panel màn hình tivi mới tại Hà Nội và khi nào mua máy mới lợi hơn.',
    category: 'Màn hình & Đèn LED',
    readTime: '6 phút đọc',
    datePublished: '2026-12-20',
    dateModified: '2026-12-22',
    image: 'living-room-4k.webp',
    imageW: 1200,
    imageH: 800,
    imageAlt: 'Tivi màn hình phẳng cỡ lớn treo tường trên kệ gỗ trong phòng khách hiện đại',
    imageCaption: 'Tấm nền hiển thị (Panel) chiếm khoảng 55–70% giá trị cấu thành một chiếc Smart TV hiện đại.',
    aeoSummary:
      'Tivi bị nứt vỡ lớp kính tinh thể lỏng bên trong hoặc loang vệt mực đen hình mạng nhện do va đập vật lý không thể hàn hay ép kính như điện thoại mà bắt buộc phải thay nguyên tấm nền (Panel) mới. Việc thay màn hình kinh tế nhất khi máy thuộc dòng 4K tầm trung – cao cấp mới dùng dưới 3–4 năm (tiết kiệm khoảng 35–50% so với mua tivi mới tương đương); ngược lại với tivi đời quá cũ trên 6 năm, mua máy mới thường có lợi hơn.',
    toc: [
      ['vi-sao-khong-ep-kinh', 'Vì sao màn hình tivi vỡ không ép kính ngoài được như điện thoại?'],
      ['bang-so-sanh-kinh-te', 'Bảng cân nhắc thực tế: Khi nào nên thay màn, khi nào nên mua tivi mới?'],
      ['cach-chup-tem-model', 'Cách đọc tem model sau lưng tivi để tra đúng giá màn hình trong 3 phút']
    ],
    bodyHtml: `
      <h2 id="vi-sao-khong-ep-kinh">1. Vì sao màn hình tivi vỡ không ép kính ngoài được như điện thoại?</h2>
      <p>
        Khác với điện thoại có một lớp kính cường lực bảo vệ tách rời nằm ngoài màn cảm ứng, mặt trước của tivi LCD/LED/QLED/OLED thực chất chính là
        <strong>hai lớp thủy tinh siêu mỏng kẹp trực tiếp lớp tinh thể lỏng và lưới transistor TFT</strong> bên trong (nhiều trường hợp sờ móng tay lên mặt ngoài vẫn phẳng nhẵn không thấy vết nứt,
        nhưng khi bật nguồn lên mới hiện tâm vỡ chân chim và các dải sọc màu, mảng đen chảy mực).
      </p>
      <p>
        Khi cấu trúc tinh thể lỏng này đã nứt vỡ, không có bất kỳ công nghệ hàn hay ép nào khôi phục lại được mà giải pháp duy nhất là thay đúng tấm Panel tương thích với bo chính và khung sườn của máy.
      </p>

      <h2 id="bang-so-sanh-kinh-te">2. Bảng cân nhắc thực tế: Khi nào nên thay màn, khi nào nên mua tivi mới?</h2>
      <p>
        Tại <strong>Công ty Minh Nhật</strong>, chúng tôi luôn tư vấn thẳng thắn dựa trên bài toán chi phí thực tế của gia đình thay vì khuyên thay màn bằng mọi giá:
      </p>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Nhóm tivi đang sử dụng</th>
              <th>Tỷ lệ giá thay màn / giá mua máy mới cùng phân khúc</th>
              <th>Khuyến nghị trung thực từ kỹ thuật</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tivi 4K / Google TV mới mua 1–3 năm</strong> (Sony dòng <span class="mono">X80K/L, X85K, X90K/L</span> 55–75 inch)</td>
              <td class="price-val">Khoảng 45% – 60% giá máy mới</td>
              <td><strong>Nên thay màn hình mới:</strong> Bo chính, hệ thống loa, nguồn và điều khiển giọng nói còn rất mới; tiết kiệm được nhiều triệu đồng.</td>
            </tr>
            <tr>
              <td><strong>Tivi Full HD / 4K tầm phổ thông 3–5 năm</strong> (43 – 50 inch)</td>
              <td class="price-val">Khoảng 55% – 65% giá máy mới</td>
              <td><strong>Cân nhắc theo nhu cầu:</strong> Tra mã panel cụ thể trước; nếu sẵn mã panel giá tốt và bảo hành 6–12 tháng thì nên thay.</td>
            </tr>
            <tr>
              <td><strong>Tivi đời cũ trên 6–7 năm</strong> (32 – 40 inch HD/Full HD đời cũ, đèn nền cũng đã già)</td>
              <td class="price-val">Có thể tới 70% – 80% tivi mới</td>
              <td><strong>Nên mua tivi mới:</strong> Khoản chênh lệch không nhiều nhưng bạn có chiếc Smart TV đời mới bảo hành hãng 2 năm.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="cach-chup-tem-model">3. Cách đọc tem model sau lưng tivi để tra đúng giá màn hình trong 3 phút</h2>
      <p>
        Cùng là tivi Sony 55 inch nhưng hai đời máy cách nhau 1 năm có thể dùng hai chuẩn cáp T-con và độ phân giải quét hoàn toàn khác nhau.
        Để nhận báo giá chính xác đến từng trăm nghìn mà không cần thợ phải chạy qua xem trước, bạn chỉ cần:
      </p>
      <ol>
        <li>Dùng điện thoại chụp rõ <strong>nhãn tem màu bạc hoặc trắng</strong> dán ở mặt lưng sau tivi (ghi dòng chữ <span class="mono">MODEL NO: KD-55X80K</span> hoặc <span class="mono">XR-65X90J</span>).</li>
        <li>Chụp thêm 1 tấm ảnh tổng thể mặt trước lúc đang bật nguồn thấy vết nứt để xác nhận đúng lỗi vỡ panel.</li>
        <li>Gửi 2 tấm ảnh qua Messenger cho Minh Nhật để kỹ thuật tra tồn kho mã panel và báo giá trọn gói công lắp đặt tận nhà + thời hạn bảo hành 6–12 tháng.</li>
      </ol>
    `,
    faqs: [
      {
        q: 'Thay màn hình tivi mới có làm ngay tại nhà được không?',
        a: 'Với kích thước 43–65 inch thông dụng khi đã xác nhận đúng mã model và phiên bản cáp từ trước, kỹ thuật viên có thể vận chuyển tấm nền mới được đóng hộp xốp bảo vệ đến lắp đặt và cho gia đình kiểm tra điểm chết ngay tại nhà ở Hà Nội.'
      },
      {
        q: 'Màn hình tivi sau khi thay được bảo hành bao lâu?',
        a: 'Màn hình thay mới tại Minh Nhật được bảo hành từ 6 đến 12 tháng đối với mọi lỗi kỹ thuật hiển thị tự nhiên của tấm nền (không bao gồm trường hợp bị tác động ngoại lực làm vỡ lại hoặc đổ nước vào khe màn).'
      }
    ]
  },
  {
    slug: 'kinh-nghiem-goi-tho-sua-tivi-tai-nha-ha-noi',
    title: '5 kinh nghiệm gọi thợ sửa tivi tại nhà Hà Nội tránh bị báo sai lỗi hoặc tráo linh kiện',
    metaDesc:
      'Chia sẻ thẳng thắn 5 lưu ý thực tế giúp các gia đình tại Hà Nội gọi thợ sửa tivi tại nhà an tâm: cách tự kiểm tra sơ bộ trước, yêu cầu đo kiểm công khai và kiểm tra phiếu bảo hành.',
    category: 'Kinh nghiệm gọi thợ',
    readTime: '6 phút đọc',
    datePublished: '2026-12-21',
    dateModified: '2026-12-22',
    image: 'multimeter-station.webp',
    imageW: 1000,
    imageH: 750,
    imageAlt: 'Đồng hồ vạn năng số, kính hiển vi và bộ tua vít kỹ thuật trên bàn kiểm tra điện tử',
    imageCaption: 'Thiết bị đo kiểm rõ ràng và thao tác công khai ngay trước mặt chủ nhà là nền tảng tạo dựng uy tín lâu dài.',
    aeoSummary:
      'Để tránh rủi ro bị báo khống lỗi (ví dụ hỏng LED nền nhưng báo hỏng màn hình) hoặc bị giữ máy mập mờ chi phí khi gọi thợ sửa tivi tại nhà Hà Nội, gia đình nên áp dụng 5 nguyên tắc: chụp sẵn tem model máy, tự thử đèn pin nếu máy mất hình còn tiếng, yêu cầu thợ đo kiểm tại phòng khách, chốt tổng giá trọn gói kèm thời hạn bảo hành trước khi sửa và ưu tiên xử lý dứt điểm tại chỗ thay vì cho mang tivi đi khi chưa rõ lý do.',
    toc: [
      ['nam-kinh-nghiem', '5 nguyên tắc thực tế giúp gia đình luôn nắm thế chủ động'],
      ['bang-doi-chieu-minh-bach', 'Bảng nhận diện đơn vị sửa tivi minh bạch và dịch vụ thiếu uy tín'],
      ['khi-nao-can-nhan-bo', 'Trường hợp hiếm hoi nào mới thực sự cần mang bo mạch về phòng máy?']
    ],
    bodyHtml: `
      <h2 id="nam-kinh-nghiem">1. Năm nguyên tắc thực tế giúp gia đình luôn nắm thế chủ động</h2>
      <p>
        Phần lớn khách hàng gọi dịch vụ sửa tivi tại nhà đều không chuyên về điện tử, nên tâm lý chung là lo bị báo bệnh nhẹ thành nặng hoặc sửa xong vài hôm hỏng lại không gọi được bảo hành.
        Dưới đây là 5 bước rất đơn giản giúp bạn kiểm soát hoàn toàn buổi kiểm tra:
      </p>
      <ol>
        <li><strong>Chụp lại tem model và số Serial phía sau máy trước khi gọi:</strong> Vừa giúp đơn vị sửa chữa báo trước khoảng giá tham khảo qua tin nhắn, vừa là căn cứ đối chiếu thông tin máy của gia đình.</li>
        <li><strong>Tự thử 30 giây bằng đèn pin hoặc đếm nhịp đèn đỏ:</strong> Khi bạn nói rõ với thợ qua điện thoại <em>"Tivi Sony 55X80J nhà anh nháy đèn đỏ 6 nhịp, soi đèn pin vẫn thấy menu mờ bên trong"</em>, bất kỳ người thợ nào cũng hiểu bạn nắm rõ tình trạng máy và sẽ báo thẳng vào phương án thay bộ LED nền.</li>
        <li><strong>Yêu cầu mở nắp kiểm tra trực tiếp trước mặt người nhà:</strong> Toàn bộ cấu tạo bên trong một chiếc tivi hiện đại rất gọn, chỉ gồm 2 đến 3 tấm bo mạch (bo nguồn, bo chính, bo T-con) và khay đèn nền. Thợ chuyên nghiệp luôn đo áp và chỉ rõ cho bạn thấy vị trí lỗi ngay tại chỗ.</li>
        <li><strong>Hỏi rõ tổng chi phí trọn gói và thời hạn bảo hành trước khi đồng ý làm:</strong> Hãy chốt rõ con số cuối cùng đã bao gồm cả linh kiện lẫn công lắp đặt, và nếu thay đèn LED là thay mới đồng bộ cả dàn thanh hay chỉ sửa lẻ.</li>
        <li><strong>Kiểm tra tem dán ngày sửa và phiếu bảo hành rõ thông tin liên hệ:</strong> Trước khi thanh toán, bật thử tivi liên tục 10–15 phút trên nền sáng trắng và mở YouTube kiểm tra Wi-Fi, âm thanh, đồng thời lưu lại phiếu bảo hành cùng kênh Fanpage/Zalo chính thức của đơn vị.</li>
      </ol>

      <h2 id="bang-doi-chieu-minh-bach">2. Bảng nhận diện đơn vị sửa tivi minh bạch và dịch vụ thiếu uy tín</h2>
      <div class="table-wrap" style="margin: 18px 0 24px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tiêu chí đánh giá</th>
              <th>Đơn vị kỹ thuật minh bạch</th>
              <th>Dấu hiệu cần cảnh giác</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tư vấn ban đầu</strong></td>
              <td>Báo rõ khoảng giá tham khảo theo triệu chứng và model trước khi qua</td>
              <td>Nói giá cực rẻ vài chục nghìn để vào nhà rồi mới phát sinh hàng triệu đồng</td>
            </tr>
            <tr>
              <td><strong>Nhận diện thương hiệu</strong></td>
              <td>Nêu rõ tên công ty sửa chữa độc lập, website, Fanpage và quy trình bảo hành</td>
              <td>Mạo danh "tổng đài hãng ủy quyền" nhưng không xuất trình được giấy tờ hãng</td>
            </tr>
            <tr>
              <td><strong>Thao tác kỹ thuật</strong></td>
              <td>Ưu tiên sửa hoàn tất tại chỗ trong 60–90 phút trước sự chứng kiến của chủ nhà</td>
              <td>Vừa mở máy đã vội yêu cầu bê cả chiếc tivi đi ngay dù chỉ là lỗi nguồn / LED đơn giản</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="khi-nao-can-nhan-bo">3. Trường hợp hiếm hoi nào mới thực sự cần mang bo mạch về phòng máy?</h2>
      <p>
        Khoảng 85–90% lỗi tivi phổ biến (thay dàn LED nền, sửa/thay bo nguồn, thay bo T-con, thay card Wi-Fi, thay bo chính) đều làm xong ngay tại nhà.
        Chỉ có 2 trường hợp đặc thù cần máy móc cố định tại phòng kỹ thuật là: <strong>đóng ép lại tab COF màn hình bằng máy ép xung nhiệt</strong> (máy nặng hàng trăm kg)
        hoặc <strong>lập trình đóng lại chip BGA phức tạp trên dòng máy hiếm chưa sẵn bo thay ngay</strong>.
      </p>
      <p>
        Ngay cả khi gặp trường hợp cần nhận riêng tấm bo mạch về xử lý trên bàn máy chuyên dụng, kỹ thuật viên <strong>Công ty Minh Nhật</strong> cũng sẽ cho khách hàng
        <strong>ký tên trực tiếp lên bo mạch/linh kiện</strong> và ghi biên nhận hẹn rõ giờ lắp trả.
      </p>
    `,
    faqs: [
      {
        q: 'Tivi còn trong thời hạn bảo hành chính hãng 2 năm mới mua thì nên gọi ai?',
        a: 'Nếu tivi nhà bạn vẫn còn hạn bảo hành điện tử chính hãng và không bị nứt vỡ/vào nước, bạn nên liên hệ trực tiếp tổng đài hãng ghi trên sổ bảo hành để được hưởng quyền lợi miễn phí từ nhà sản xuất. Minh Nhật chuyên phục vụ các máy đã hết hạn bảo hành hãng hoặc trường hợp gia đình cần sửa dịch vụ tận nơi nhanh trong ngày.'
      },
      {
        q: 'Buổi tối sau giờ đi làm về (18h30 – 20h30) Minh Nhật có nhận qua kiểm tra tại nhà không?',
        a: 'Có. Đội kỹ thuật trực từ 07:30 đến 21:30 cả Thứ 7 và Chủ nhật tại 12 quận nội thành Hà Nội để phù hợp với các gia đình đi làm hành chính ban ngày.'
      }
    ]
  }
];

function escapeJson(str) {
  return JSON.stringify(str);
}

function buildArticleHtml(art) {
  const canonical = `https://trambaohanhsony.com/blog/${art.slug}`;
  const related = ARTICLES.filter((a) => a.slug !== art.slug).slice(0, 4);

  const faqSchemaEntities = art.faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }));

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: art.title,
        description: art.metaDesc,
        image: `https://trambaohanhsony.com/assets/images/${art.image}`,
        datePublished: art.datePublished,
        dateModified: art.dateModified,
        inLanguage: 'vi-VN',
        author: {
          '@type': 'Organization',
          name: 'Đội ngũ Kỹ thuật Công ty Minh Nhật',
          url: 'https://trambaohanhsony.com/ve-chung-toi'
        },
        publisher: {
          '@type': 'Organization',
          name: 'Sửa Tivi Tại Nhà Minh Nhật',
          logo: {
            '@type': 'ImageObject',
            url: 'https://trambaohanhsony.com/assets/images/logo.svg'
          }
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://trambaohanhsony.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog kỹ thuật', item: 'https://trambaohanhsony.com/blog' },
          { '@type': 'ListItem', position: 3, name: art.title, item: canonical }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: faqSchemaEntities
      }
    ]
  };

  const tocHtml = art.toc
    .map(([id, label]) => `              <li><a href="#${id}">${label}</a></li>`)
    .join('\n');

  const faqHtml = art.faqs
    .map(
      (f, idx) => `            <details class="faq-item"${idx === 0 ? ' open' : ''}>
              <summary>${f.q}</summary>
              <p>${f.a}</p>
            </details>`
    )
    .join('\n');

  const relatedHtml = related
    .map((r) => `              <li><a href="./${r.slug}.html">${r.title}</a></li>`)
    .join('\n');

  return `<!doctype html>
<html lang="vi" data-root="..">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${art.title} | Minh Nhật</title>
  <meta name="description" content=${escapeJson(art.metaDesc)} />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="vi_VN" />
  <meta property="og:site_name" content="Sửa Tivi Tại Nhà Minh Nhật" />
  <meta property="og:title" content=${escapeJson(art.title)} />
  <meta property="og:description" content=${escapeJson(art.metaDesc)} />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="https://trambaohanhsony.com/assets/images/${art.image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/svg+xml" href="../assets/images/logo.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="../assets/css/main.css" />
  <script type="application/ld+json">
${JSON.stringify(schemaObj, null, 2)}
  </script>
</head>
<body>
  <div class="topbar">
    <div class="container topbar-inner">
      <div class="topbar-status">
        <span class="status-dot" aria-hidden="true"></span>
        <span>Trực kỹ thuật 12 quận Hà Nội: 07:30 – 21:30 (Cả Thứ 7 &amp; Chủ nhật)</span>
      </div>
      <div class="topbar-links">
        <a href="../index.html#ma-nhay-den-do">Bảng mã nháy đèn đỏ Sony</a>
        <a href="../index.html#bang-gia">Bảng giá 2026</a>
        <a href="../blog.html">Tất cả bài viết kỹ thuật</a>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html">
        <img class="brand-logo" src="../assets/images/logo.svg" alt="Logo Sửa Tivi Tại Nhà Minh Nhật" width="38" height="38" />
        <span class="brand-text">
          <span class="brand-name">Sửa Tivi Minh Nhật</span>
          <span class="brand-sub">Kỹ thuật Tivi tận nơi Hà Nội</span>
        </span>
      </a>

      <nav class="site-nav" aria-label="Điều hướng chính">
        <a href="../index.html">Trang chủ</a>
        <a href="../cac-loi-thuong-gap.html">Các lỗi thường gặp</a>
        <a href="../quy-trinh-bao-hanh.html">Quy trình &amp; Bảo hành</a>
        <a href="../blog.html" aria-current="page">Blog kỹ thuật</a>
        <a href="../ve-chung-toi.html">Về chúng tôi</a>
        <a href="../lien-he.html">Liên hệ</a>
      </nav>

      <div class="header-actions">
        <a class="btn btn-sm btn-secondary hidden" data-hotline-link href="#">Gọi <span data-hotline-text></span></a>
        <a class="btn btn-sm btn-primary" href="../lien-he.html">Đặt lịch kiểm tra</a>
        <button type="button" class="menu-toggle" data-menu-toggle aria-expanded="false" aria-label="Mở danh mục trang">☰</button>
      </div>
    </div>

    <nav class="quick-nav-strip" aria-label="Liên kết nhanh các trang">
      <div class="quick-nav-inner">
        <a href="../index.html">Trang chủ</a>
        <a href="../cac-loi-thuong-gap.html">Lỗi thường gặp</a>
        <a href="../quy-trinh-bao-hanh.html">Quy trình &amp; BH</a>
        <a href="../blog.html" aria-current="page">Blog kỹ thuật</a>
        <a href="../ve-chung-toi.html">Về chúng tôi</a>
        <a href="../lien-he.html">Liên hệ</a>
      </div>
    </nav>

    <nav class="mobile-nav" data-mobile-nav aria-label="Điều hướng di động">
      <a href="../index.html">Trang chủ</a>
      <a href="../cac-loi-thuong-gap.html">Các lỗi thường gặp</a>
      <a href="../quy-trinh-bao-hanh.html">Quy trình &amp; Bảo hành</a>
      <a href="../blog.html" aria-current="page">Blog &amp; Kinh nghiệm kỹ thuật</a>
      <a href="../ve-chung-toi.html">Về chúng tôi</a>
      <a href="../lien-he.html">Liên hệ &amp; Đặt lịch</a>
    </nav>
  </header>

  <main>
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="../index.html">Trang chủ</a>
          <span>/</span>
          <a href="../blog.html">Blog kỹ thuật</a>
          <span>/</span>
          <span>${art.category}</span>
        </div>
        <h1>${art.title}</h1>
        <p>Chuyên mục: <strong>${art.category}</strong> · Thời gian đọc: ${art.readTime} · Cập nhật: ${art.dateModified} bởi Đội kỹ thuật Công ty Minh Nhật</p>
      </div>
    </section>

    <section class="section">
      <div class="container article-layout">
        <article class="article-prose">
          <div class="aeo-summary" style="margin-top: 0; margin-bottom: 24px;" role="region" aria-label="Tóm tắt nhanh">
            <strong>Tóm tắt kỹ thuật:</strong> ${art.aeoSummary}
          </div>

          <img
            class="article-hero-img"
            src="../assets/images/${art.image}"
            alt=${escapeJson(art.imageAlt)}
            width="${art.imageW}"
            height="${art.imageH}"
            fetchpriority="high"
          />
          <p class="photo-caption" style="margin-bottom: 22px;">${art.imageCaption}</p>

          <nav class="article-toc" aria-label="Mục lục bài viết">
            <strong>Nội dung chính trong bài:</strong>
            <ol>
${tocHtml}
              <li><a href="#cau-hoi-thuong-gap">Câu hỏi thường gặp</a></li>
            </ol>
          </nav>

${art.bodyHtml}

          <h2 id="cau-hoi-thuong-gap">Câu hỏi thường gặp về chuyên đề này</h2>
          <div class="faq-list">
${faqHtml}
          </div>
        </article>

        <aside class="article-sidebar">
          <div class="sidebar-box">
            <h3>Cần thợ kiểm tra tận nhà tại Hà Nội?</h3>
            <p>Kỹ thuật viên Công ty Minh Nhật trực tại 12 quận nội thành từ 07:30 – 21:30. Đo đúng bệnh, báo giá trước khi sửa, bảo hành 3–12 tháng.</p>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <a class="btn btn-primary" href="../lien-he.html">Đặt lịch kiểm tra tại nhà</a>
              <a class="btn btn-secondary" data-messenger-link href="https://m.me/61597737516080" target="_blank" rel="noopener noreferrer">Gửi video lỗi qua Messenger</a>
              <a class="btn btn-dark hidden" data-hotline-link href="#">Gọi <span data-hotline-text></span></a>
            </div>
          </div>

          <div class="sidebar-box">
            <h3>Bài viết kỹ thuật liên quan</h3>
            <ul class="related-links">
${relatedHtml}
            </ul>
          </div>

          <div class="sidebar-box">
            <h3>Tra cứu nhanh</h3>
            <ul class="related-links">
              <li><a href="../index.html#bang-gia">Bảng giá sửa tivi tại nhà 2026</a></li>
              <li><a href="../cac-loi-thuong-gap.html">Danh mục 8 nhóm lỗi thường gặp</a></li>
              <li><a href="../quy-trinh-bao-hanh.html">Quy trình 6 bước &amp; điều kiện bảo hành</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img class="brand-logo" src="../assets/images/logo.svg" alt="Logo Sửa Tivi Tại Nhà Minh Nhật" width="34" height="34" />
            <span>Sửa Tivi Tại Nhà Minh Nhật</span>
          </div>
          <p>
            Đơn vị sửa chữa điện tử độc lập thuộc Công ty Minh Nhật. Chuyên kiểm tra, sửa chữa tivi Sony Bravia và Smart TV
            tận nơi tại 12 quận Hà Nội.
          </p>
        </div>
        <div>
          <h4>Danh mục trang</h4>
          <ul>
            <li><a href="../index.html">Trang chủ</a></li>
            <li><a href="../cac-loi-thuong-gap.html">Các lỗi thường gặp</a></li>
            <li><a href="../quy-trinh-bao-hanh.html">Quy trình &amp; Bảo hành</a></li>
            <li><a href="../blog.html">Blog &amp; Kinh nghiệm kỹ thuật</a></li>
            <li><a href="../ve-chung-toi.html">Về chúng tôi</a></li>
            <li><a href="../lien-he.html">Liên hệ &amp; Đặt lịch</a></li>
          </ul>
        </div>
        <div>
          <h4>Bài viết tra cứu nhiều</h4>
          <ul>
            <li><a href="./tivi-sony-nhay-den-do-6-nhip.html">Lỗi Sony nháy đèn đỏ 6 nhịp</a></li>
            <li><a href="./bang-ma-loi-nhay-den-do-tivi-sony.html">Bảng mã nháy đèn đỏ 2–8 nhịp</a></li>
            <li><a href="./tivi-co-tieng-nhung-mat-hinh.html">Tivi có tiếng nhưng mất hình</a></li>
            <li><a href="./man-hinh-tivi-bi-soc-ngang-soc-doc.html">Màn hình tivi bị kẻ sọc</a></li>
            <li><a href="./co-nen-thay-man-hinh-tivi-bi-vo-khong.html">Có nên thay màn tivi bị vỡ?</a></li>
          </ul>
        </div>
        <div>
          <h4>Thông tin hỗ trợ</h4>
          <ul>
            <li>Khu vực: <span data-address-text>Phục vụ tận nơi 12 quận nội thành &amp; khu vực lân cận Hà Nội</span></li>
            <li>Giờ làm việc: 07:30 – 21:30 (T2 – CN)</li>
            <li class="hidden" data-hotline-row>Hotline: <a data-hotline-link href="#"><span data-hotline-text></span></a></li>
            <li class="hidden" data-zalo-link><a data-zalo-link href="#" target="_blank" rel="noopener noreferrer">Nhắn tin Zalo kỹ thuật</a></li>
            <li><a data-messenger-link href="https://m.me/61597737516080" target="_blank" rel="noopener noreferrer">Nhắn tin qua Messenger</a></li>
            <li><a data-fanpage-link href="https://www.facebook.com/profile.php?id=61597737516080" target="_blank" rel="noopener noreferrer">Fanpage Sửa Tivi Minh Nhật</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Công ty Minh Nhật. Dịch vụ sửa chữa tivi độc lập tại Hà Nội (không phải trung tâm bảo hành ủy quyền của hãng).</span>
        <span>trambaohanhsony.com</span>
      </div>
    </div>
  </footer>

  <script src="../assets/js/config.js"></script>
  <script src="../assets/js/main.js"></script>
</body>
</html>
`;
}

for (const art of ARTICLES) {
  const outPath = path.join(BLOG_DIR, `${art.slug}.html`);
  fs.writeFileSync(outPath, buildArticleHtml(art), 'utf8');
  console.log('Generated:', `blog/${art.slug}.html`);
}
