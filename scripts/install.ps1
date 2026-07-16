param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('codex', 'claude', 'cursor', 'qoder')]
  [string]$Agent,

  [ValidateSet('user', 'project')]
  [string]$Scope = 'user',

  [string]$ProjectPath = (Get-Location).Path
)

$ErrorActionPreference = 'Stop'
$skillName = 'create-infographic-svg'
$skillDir = Split-Path -Parent $PSScriptRoot

if ($Scope -eq 'user') {
  $base = switch ($Agent) {
    'codex' { Join-Path $HOME '.codex\skills' }
    'claude' { Join-Path $HOME '.claude\skills' }
    'cursor' { Join-Path $HOME '.cursor\skills' }
    'qoder' { Join-Path $HOME '.qoder\skills' }
  }
} else {
  $resolvedProject = [System.IO.Path]::GetFullPath($ProjectPath)
  $base = switch ($Agent) {
    'codex' { Join-Path $resolvedProject '.agents\skills' }
    'claude' { Join-Path $resolvedProject '.claude\skills' }
    'cursor' { Join-Path $resolvedProject '.cursor\skills' }
    'qoder' { Join-Path $resolvedProject '.qoder\skills' }
  }
}

$destination = Join-Path $base $skillName
New-Item -ItemType Directory -Force -Path $destination | Out-Null
Copy-Item -Path (Join-Path $skillDir '*') -Destination $destination -Recurse -Force
Write-Output $destination
