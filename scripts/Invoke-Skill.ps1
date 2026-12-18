<#
.SYNOPSIS
PowerShell runner for standalone skill repository hpe-health-supplement-registration.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hpe-health-supplement-registration'
)

$ErrorActionPreference = 'Stop'
$SkillId = '353'
$SkillSlug = 'hpe-health-supplement-registration'
$RepoUrl = 'https://github.com/vbc-official/hpe-health-supplement-registration.git'

$RequiredInputs = @(
    @{ Field = 'Công thức & Tiêu chuẩn sản phẩm'; Detail = 'Bảng thành phần hoạt chất, phụ liệu, hàm lượng mỗi đơn vị liều dùng, chỉ tiêu chất lượng và hạn sử dụng.' },
    @{ Field = 'Chứng nhận GMP của nhà sản xuất'; Detail = 'Giấy chứng nhận cơ sở đủ điều kiện ATTP đạt yêu cầu GMP (trong nước) hoặc GMP/tương đương được hợp pháp hóa lãnh sự (nhập khẩu).' },
    @{ Field = 'Giấy chứng nhận lưu hành tự do (CFS)'; Detail = 'CFS hoặc Certificate of Exportation/Health Certificate do cơ quan có thẩm quyền nước xuất khẩu cấp (đối với hàng nhập khẩu).' },
    @{ Field = 'Tài liệu chứng minh công dụng'; Detail = 'Báo cáo thử nghiệm hiệu quả hoặc tài liệu khoa học (dược điển, nghiên cứu lâm sàng, tài liệu y học chính thống) chứng minh công dụng từng thành phần.' },
    @{ Field = 'Phiếu kết quả kiểm nghiệm an toàn'; Detail = 'Phiếu kiểm nghiệm chỉ tiêu an toàn và chỉ tiêu chất lượng chính theo quy định tại phòng kiểm nghiệm được chỉ định/ISO 17025.' }
)
$Checklist = @(
    'Bản công bố sản phẩm (Mẫu số 02) và Bản thông tin chi tiết sản phẩm hoàn chỉnh.',
    'Bộ tài liệu bằng chứng khoa học chứng minh công dụng theo từng thành phần hoạt chất.',
    'Phiếu kết quả kiểm nghiệm chỉ tiêu an toàn và định lượng hoạt chất chính (còn hạn 12 tháng).',
    'Hồ sơ pháp lý GMP, CFS đã hợp pháp hóa lãnh sự và mẫu nhãn dự kiến chuẩn quy định.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)'
            Category = 'Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
