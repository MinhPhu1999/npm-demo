# viet-validators

Bộ validator dữ liệu dành riêng cho Việt Nam: email, số điện thoại, CMND/CCCD, mật khẩu, tên đăng nhập.

Viết bằng TypeScript, không dependency, luôn trả về `boolean` và an toàn với mọi kiểu input.

## Cài đặt

```bash
npm install viet-validators
```

## Cách dùng

```js
const { isEmail, isPhoneVN, isVNId, isValidPassword, isValidUsername } = require("viet-validators");

isEmail("user@example.com");      // true
isPhoneVN("0912 345 678");        // true
isPhoneVN("+84912345678");        // true
isVNId("001202001234");           // true (CCCD 12 số)
isValidPassword("matkhau123");    // true
isValidUsername("nguyen.van.a");  // true
```

Với TypeScript, đầy đủ kiểu dữ liệu có sẵn (`import { isEmail } from "viet-validators"`).

## API

| Hàm | Mô tả |
| --- | --- |
| `isPhoneVN(value)` | Kiểm tra số điện thoại Việt Nam. Hỗ trợ định dạng `0xx`, `+84`, `84`, `0084` và có dấu cách / gạch ngang / chấm. |
| `isVNId(value)` | Kiểm tra CMND 9 số hoặc CMND/CCCD 12 số. |
| `isEmail(value)` | Kiểm tra email hợp lệ (tối đa 254 ký tự). |
| `isValidPassword(value)` | Tối thiểu 8 ký tự, có ít nhất 1 chữ và 1 số. |
| `isValidUsername(value)` | 3-20 ký tự, bắt đầu bằng chữ cái, chỉ chứa chữ/số/`._-`. |

Tất cả các hàm đều trả về `boolean`. Input không phải chuỗi (null, undefined, số, object...) sẽ trả về `false`, không throw lỗi.

## License

MIT