# Dựng bản iOS từ commit đã chọn

## Windows

Dùng PowerShell để sửa mã, xem diff, rà tài liệu và tạo PR. Chạy từ gốc repo.

```powershell
git status --short --branch
git diff --check
git diff --cached --check
git rev-parse HEAD
git ls-files '*.xcodeproj/project.pbxproj' '*.xcworkspace/contents.xcworkspacedata'
```

Không có project hoặc workspace ứng dụng thì dừng trước build. Windows không chạy Xcode hoặc ký bản native trong quy trình này.

## Mac có Xcode

Lệnh mẫu Bash cho dự án tương lai. iOS cung cấp URL Git không chứa token, SHA đầy đủ, đường dẫn project, shared scheme có XCTest hoặc Swift Testing và UDID simulator đã cài qua các biến bên dưới. Chọn đúng Xcode qua DEVELOPER_DIR. Nếu dùng workspace, thay -project bằng -workspace và đường dẫn tương ứng. Giữ Package.resolved đã duyệt nếu dùng SwiftPM.

```bash
set -euo pipefail
: "${REPO_URL:?}" "${SHA:?}" "${PROJECT:?}" "${SCHEME:?}" "${SIM_ID:?}"
work=$(mktemp -d)
git clone "$REPO_URL" "$work/src"
cd "$work/src"
git checkout --detach "$SHA"
test "$(git rev-parse HEAD)" = "$SHA"
test -z "$(git status --porcelain)"
sw_vers
xcodebuild -version
xcodebuild -showsdks
xcrun simctl list devices available
args=(-project "$PROJECT" -scheme "$SCHEME" -disableAutomaticPackageResolution)
xcodebuild -list -project "$PROJECT"
xcodebuild "${args[@]}" -configuration Debug \
  -destination "platform=iOS Simulator,id=$SIM_ID" \
  -resultBundlePath "$work/tests.xcresult" CODE_SIGNING_ALLOWED=NO build test
```

Đọc báo cáo trong Xcode. Phải có test thực thi, không có lỗi và không bỏ qua ca bắt buộc. Khi hiện thực CI, kiểm tra số test từ xcresult theo phiên bản Xcode đã ghim. Dùng tín hiệu tổng hợp và bài tự soạn. Simulator không chứng minh độ trễ, mic hoặc ký.

## Ký và đóng gói trên Mac được ủy quyền

1. Xác minh Team và Bundle ID trong Signing & Capabilities, quyền và entitlements theo từng target. Dùng tài khoản cá nhân được cấp quyền của đúng tổ chức, ký tự động trong Xcode nếu được phép. Chỉ giữ khóa riêng trong Keychain được bảo vệ. Không đưa chứng chỉ kèm khóa, profile, token, mật khẩu hoặc tệp .p8 vào Git, log hay artifact CI.
2. Bước 01 dùng Development trên iPhone đã đăng ký, chọn thiết bị và Run. Ngắt cáp, bật chế độ máy bay, mở từ màn hình chính, nghe, phát lại ba lần, dừng và tiếp tục, kiểm tra không xin mic. Ghi cách cài lại từ SHA và hạn ký.
3. Khi chuẩn bị phân phối, kiểm tra profile và danh tính ký còn hiệu lực, đúng Team và dịch vụ. Sau khi các kiểm tra đạt, trong cùng phiên Bash trên Mac phát hành chạy lệnh dưới đây với đích thiết bị chung.

```bash
test -z "$(git status --porcelain)"
archive="$work/SingFlow.xcarchive"
xcodebuild "${args[@]}" -configuration Release \
  -destination 'generic/platform=iOS' -archivePath "$archive" archive
apps=("$archive"/Products/Applications/*.app)
test "${#apps[@]}" -eq 1
app="${apps[0]}"
codesign --verify --strict "$app"
for key in CFBundleIdentifier CFBundleShortVersionString CFBundleVersion; do
  /usr/libexec/PlistBuddy -c "Print :$key" "$app/Info.plist"
done
```

Đối chiếu ba giá trị với sổ, rà tài nguyên, entitlements và cấu hình ký phân phối trong Organizer. Sao lưu archive và dSYM trước khi dọn thư mục tạm. Sai ký thì dừng, kiểm tra Team, hạn, profile và quyền, không tắt ký Release. Chỉ thực hiện bước có liên hệ Apple theo [kế hoạch được duyệt](RELEASE_PLAN.md).
