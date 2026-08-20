const { test } = require("node:test");
const assert = require("node:assert/strict");

const {
  isPhoneVN,
  isVNId,
  isEmail,
  isValidPassword,
  isValidUsername,
} = require("../dist/index.js");

test("isPhoneVN: số điện thoại hợp lệ", () => {
  assert.equal(isPhoneVN("0912345678"), true);
  assert.equal(isPhoneVN("0987654321"), true);
  assert.equal(isPhoneVN("0241234567"), true);
  assert.equal(isPhoneVN("+84912345678"), true);
  assert.equal(isPhoneVN("84912345678"), true);
  assert.equal(isPhoneVN("0084912345678"), true);
  assert.equal(isPhoneVN("0912 345 678"), true);
  assert.equal(isPhoneVN("0912-345-678"), true);
  assert.equal(isPhoneVN("0912.345.678"), true);
});

test("isPhoneVN: số điện thoại không hợp lệ", () => {
  assert.equal(isPhoneVN("123456789"), false);
  assert.equal(isPhoneVN("01912345678"), false);
  assert.equal(isPhoneVN("091234567"), false);
  assert.equal(isPhoneVN("09123456789"), false);
  assert.equal(isPhoneVN("abc12345678"), false);
  assert.equal(isPhoneVN(""), false);
  assert.equal(isPhoneVN(" "), false);
  assert.equal(isPhoneVN(null), false);
  assert.equal(isPhoneVN(undefined), false);
  assert.equal(isPhoneVN(912345678), false);
  assert.equal(isPhoneVN({}), false);
});

test("isVNId: CMND/CCCD hợp lệ", () => {
  assert.equal(isVNId("123456789"), true);
  assert.equal(isVNId("001202001234"), true);
  assert.equal(isVNId("123456789012"), true);
  assert.equal(isVNId(" 123456789 "), true);
});

test("isVNId: CMND/CCCD không hợp lệ", () => {
  assert.equal(isVNId("12345"), false);
  assert.equal(isVNId("1234567890"), false);
  assert.equal(isVNId("1234567890123"), false);
  assert.equal(isVNId("abcdefghi"), false);
  assert.equal(isVNId("12345678a"), false);
  assert.equal(isVNId(""), false);
  assert.equal(isVNId(null), false);
  assert.equal(isVNId(123456789), false);
});

test("isEmail: email hợp lệ", () => {
  assert.equal(isEmail("user@example.com"), true);
  assert.equal(isEmail("user.name+tag@domain.co"), true);
  assert.equal(isEmail("UPPER@EXAMPLE.COM"), true);
  assert.equal(isEmail(" user@example.com "), true);
});

test("isEmail: email không hợp lệ", () => {
  assert.equal(isEmail("invalid"), false);
  assert.equal(isEmail("a@b"), false);
  assert.equal(isEmail("@gmail.com"), false);
  assert.equal(isEmail("user@"), false);
  assert.equal(isEmail("user @example.com"), false);
  assert.equal(isEmail(""), false);
  assert.equal(isEmail(null), false);
  assert.equal(isEmail("a".repeat(255) + "@example.com"), false);
});

test("isValidPassword: mật khẩu hợp lệ", () => {
  assert.equal(isValidPassword("password1"), true);
  assert.equal(isValidPassword("abcDEF123!"), true);
  assert.equal(isValidPassword("matkhau123"), true);
});

test("isValidPassword: mật khẩu không hợp lệ", () => {
  assert.equal(isValidPassword("pass"), false);
  assert.equal(isValidPassword("password"), false);
  assert.equal(isValidPassword("12345678"), false);
  assert.equal(isValidPassword(""), false);
  assert.equal(isValidPassword(null), false);
  assert.equal(isValidPassword(12345678), false);
});

test("isValidUsername: tên đăng nhập hợp lệ", () => {
  assert.equal(isValidUsername("abc"), true);
  assert.equal(isValidUsername("user_123"), true);
  assert.equal(isValidUsername("nguyen.van.a"), true);
  assert.equal(isValidUsername("user-test"), true);
  assert.equal(isValidUsername("a".repeat(20)), true);
});

test("isValidUsername: tên đăng nhập không hợp lệ", () => {
  assert.equal(isValidUsername("1abc"), false);
  assert.equal(isValidUsername("ab"), false);
  assert.equal(isValidUsername("a b"), false);
  assert.equal(isValidUsername("hello@world"), false);
  assert.equal(isValidUsername(""), false);
  assert.equal(isValidUsername(null), false);
  assert.equal(isValidUsername("a".repeat(21)), false);
});