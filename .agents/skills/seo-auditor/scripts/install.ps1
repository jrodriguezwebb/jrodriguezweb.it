[CmdletBinding()]
param(
    [ValidateSet("project", "user")]
    [string]$Scope = "project",
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$skillDir = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
if ((Split-Path $skillDir -Leaf) -ne "seo-auditor") {
    throw "Run this installer from the canonical seo-auditor skill directory."
}

if ($Scope -eq "project") {
    $gitRoot = (& git -C $skillDir rev-parse --show-toplevel 2>$null)
    if ($LASTEXITCODE -ne 0 -or -not $gitRoot) {
        throw "Project scope requires a Git checkout."
    }
    $canonical = Join-Path $gitRoot ".agents/skills/seo-auditor"
    if ((Resolve-Path $canonical -ErrorAction SilentlyContinue).Path -ne $skillDir) {
        throw "Canonical skill directory not found at $canonical."
    }
    $targets = @((Join-Path $gitRoot ".claude/skills/seo-auditor"))
} else {
    $targets = @(
        (Join-Path $HOME ".agents/skills/seo-auditor"),
        (Join-Path $HOME ".claude/skills/seo-auditor")
    )
}

foreach ($target in $targets) {
    $parent = Split-Path $target -Parent
    if (Test-Path $target) {
        $resolved = (Resolve-Path $target).Path
        if ($resolved -eq $skillDir) {
            Write-Output "Already linked: $target"
            continue
        }
        throw "Refusing to overwrite existing destination: $target"
    }
    if ($DryRun) {
        Write-Output "Would link $target -> $skillDir"
        continue
    }
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
    New-Item -ItemType Junction -Path $target -Target $skillDir | Out-Null
    Write-Output "Linked $target -> $skillDir"
}

Write-Output "Codex and OpenCode use the canonical .agents/skills path directly."
