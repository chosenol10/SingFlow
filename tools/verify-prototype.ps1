#requires -Version 7.0
# Run with pwsh -NoProfile -File tools/verify-prototype.ps1
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
$root = Split-Path -Parent $PSScriptRoot
$id = (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '-' + [guid]::NewGuid().ToString('N').Substring(0,8)
$run = Join-Path $root "test-results/swarm02/08/$id"
$shots = Join-Path $run 'test-results/screenshots'
$oldPath = $env:NODE_PATH
$oldShot = $env:SINGFLOW_SCREENSHOT
$oldPrivacy = $env:SINGFLOW_PRIVACY_DIR
$status = 0
$before = $null
New-Item -ItemType Directory -Path $run | Out-Null
Write-Host "Results: $run"
Push-Location -LiteralPath $root
try {
    $log = Join-Path $run 'preflight.log'
    "PowerShell $($PSVersionTable.PSVersion)" | Set-Content $log
    foreach ($tool in 'node','git') {
        if (!(Get-Command $tool -CommandType Application -ErrorAction SilentlyContinue)) {
            throw "Missing dependency: $tool on PATH"
        }
        & $tool --version >> $log 2>&1
        if ($LASTEXITCODE) { $status = $LASTEXITCODE; throw "$tool --version failed" }
    }
    if (!$env:NODE_PATH) {
        $env:NODE_PATH = Join-Path $HOME '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules'
    }
    node -e "console.log('Playwright',require('playwright/package.json').version)" >> $log 2>&1
    if ($LASTEXITCODE) {
        $status = $LASTEXITCODE
        throw 'Cannot load Playwright. Check NODE_PATH and preflight.log'
    }
    $suites = [ordered]@{
        '01-playback' = 'PROTOTYPE/playback.test.cjs'
        '02-simulation' = 'PROTOTYPE/check.cjs'
        '03-ui' = 'docs/qa/ui.cjs'
        '04-references' = 'docs/qa/check.cjs'
        '05-pitch' = 'PROTOTYPE/lab/pitch.test.cjs'
        '06-vectors' = 'docs/qa/two-takes.test.cjs'
        '07-integration' = 'PROTOTYPE/lab/integration.test.cjs'
        '08-privacy' = 'docs/qa/privacy-local.cjs'
        '09-preflight-tests' = 'tools/ios-preflight.test.cjs'
        '10-interruption' = 'PROTOTYPE/interruption.test.cjs'
        '11-replay-pcm' = 'PROTOTYPE/replay-pcm.test.cjs'
        '12-stall' = 'docs/qa/stall.test.cjs'
        '13-privacy-interrupt' = 'docs/qa/privacy-interrupt.cjs'
        '14-review-lab' = 'docs/qa/review-lab.test.cjs'
        '15-mic' = 'PROTOTYPE/mic.test.cjs'
        '16-contract' = 'PROTOTYPE/lab/take-contract.test.cjs'
        '17-mic-edge' = 'PROTOTYPE/mic-edge.test.cjs'
        '18-mic-privacy' = 'docs/qa/mic-privacy.cjs'
        '19-server' = 'tools/serve-mic.test.cjs'
        '20-phrase' = 'PROTOTYPE/phrase.test.cjs'
        '21-voice-benchmark' = 'PROTOTYPE/lab/voice-benchmark.cjs'
        '22-pair-scenarios' = 'PROTOTYPE/pair-scenarios.test.cjs'
        '23-worklet-stall' = 'PROTOTYPE/pair-scenarios.test.cjs'
        '24-sample-follow' = 'PROTOTYPE/sample-follow.test.cjs'
    }
    # Explicit dependencies only. Never sweep unrelated tests or credentials.
    $files = @($suites.Values | Select-Object -Unique) + @(
        'tools/verify-prototype.ps1','PROTOTYPE/index.html',
        'PROTOTYPE/mic.html','PROTOTYPE/mic.js','test-results/swarm02/06/vectors.json',
        'PROTOTYPE/phrase.html','PROTOTYPE/phrase.js','PROTOTYPE/compare.js','PROTOTYPE/capture-worklet.js',
        'PROTOTYPE/lab/take-contract.cjs','tools/serve-mic.cjs',
        'PROTOTYPE/lab/pitch.cjs','PROTOTYPE/lab/evaluate.cjs','tools/ios-preflight.cjs',
        'docs/qa/TEST_CASES.md','docs/PRD.md','docs/ARCHITECTURE.md','docs/AUDIO.md',
        'docs/TESTING.md','docs/UX.md','docs/GOAL.md','docs/READINESS.md','docs/ROADMAP.md'
    )
    function Get-InputHashes {
        foreach ($file in $files) {
            $entry = [ordered]@{ path=$file }
            foreach ($base in 'source','snapshot') {
                $dir = if ($base -eq 'source') { $root } else { $run }
                try {
                    $entry[$base] = (Get-FileHash -LiteralPath (Join-Path $dir $file) -Algorithm SHA256).Hash
                } catch { $entry[$base] = 'UNREADABLE' }
            }
            [pscustomobject]$entry
        }
    }
    New-Item -ItemType Directory -Path $shots | Out-Null
    foreach ($file in $files) {
        $dest = Join-Path $run $file
        [void][IO.Directory]::CreateDirectory((Split-Path $dest))
        Copy-Item -LiteralPath (Join-Path $root $file) -Destination $dest
    }
    $before = Get-InputHashes
    $before | Export-Csv "$run/before.csv" -NoTypeInformation
    foreach ($row in $before) {
        if ($row.source -eq 'UNREADABLE' -or $row.source -ne $row.snapshot) {
            throw "Input changed or unreadable during copy: $($row.path)"
        }
    }
    $env:SINGFLOW_SCREENSHOT = Join-Path $shots 'simulation.png'
    $env:SINGFLOW_PRIVACY_DIR = $run
    ($before | Where-Object path -eq 'PROTOTYPE/index.html').source | Set-Content "$run/html.sha256"
    # The reference suite needs git ls-files at the actual repository root.
    foreach ($suite in $suites.Keys) {
        $log = Join-Path $run ($suite + '.log')
        $cwd = if ($suite -eq '04-references') { $root } else { $run }
        Push-Location -LiteralPath $cwd
        try {
            $testArgs = if ($suite -eq '23-worklet-stall') { @('--http') } else { @() }
            node (Join-Path $run $suites[$suite]) @testArgs > $log 2>&1
            $code = $LASTEXITCODE
        } finally { Pop-Location }
        "$suite exit=$code" | Tee-Object -FilePath "$run/summary.log" -Append
        if ($code) {
            if (!$status) { $status = $code }
            Get-Content $log -Tail 15 | Out-Host
        }
    }
    if (!$status) {
        foreach ($image in 'playback.png','simulation.png') {
            if (!(Get-Item -LiteralPath "$shots/$image").Length) { throw "Empty screenshot: $image" }
        }
    }
} catch {
    if (!$status) { $status = 1 }
    $_.Exception.Message | Tee-Object -FilePath "$run/error.log"
} finally {
    if ($before) {
        $after = Get-InputHashes
        $after | Export-Csv "$run/after.csv" -NoTypeInformation
        $changes = foreach ($i in 0..($before.Count - 1)) {
            foreach ($side in 'source','snapshot') {
                if ($before[$i].$side -ne $after[$i].$side) {
                    "HASH_CHANGED $side $($before[$i].path) $($before[$i].$side) -> $($after[$i].$side)"
                }
            }
        }
        if ($changes) {
            if (!$status) { $status = 1 }
            $changes | Tee-Object -FilePath "$run/summary.log" -Append
        }
    }
    $env:NODE_PATH = $oldPath
    $env:SINGFLOW_SCREENSHOT = $oldShot
    $env:SINGFLOW_PRIVACY_DIR = $oldPrivacy
    Pop-Location
    "overall exit=$status" | Tee-Object -FilePath "$run/summary.log" -Append
}
exit $status
