<#
.SYNOPSIS
Publish the authorized fish-matching worksheet as Word and print-ready PDF.
.DESCRIPTION
Requires Microsoft Word on Windows. The source document is opened read-only,
without adding it to recent files. Only the document opened here is closed.
The exported assets and manifest can be served directly from a clean checkout.
#>
param(
  [Parameter(Mandatory=$true)][string]$SourceDocument
)
$ErrorActionPreference = 'Stop'
$taskRepository = Split-Path -Parent $PSScriptRoot
$taskDestination = Join-Path $taskRepository 'gui\teaching-materials'
[void](New-Item -ItemType Directory -Path $taskDestination -Force)
$taskInput = (Resolve-Path -LiteralPath $SourceDocument).Path
$taskDocx = Join-Path $taskDestination 'match-juvenile-to-adult-worksheet.docx'
$taskPdf = Join-Path $taskDestination 'match-juvenile-to-adult-worksheet.pdf'
if (-not [String]::Equals($taskInput, $taskDocx, [StringComparison]::OrdinalIgnoreCase)) {
  Copy-Item -LiteralPath $taskInput -Destination $taskDocx -Force
}
$taskWord = $null
$taskDocument = $null
try {
  $taskWord = New-Object -ComObject Word.Application
  $taskWord.Visible = $false
  $taskWord.DisplayAlerts = 0
  $taskWord.AutomationSecurity = 3
  $taskDocument = $taskWord.Documents.Open($taskDocx, $false, $true, $false)
  $taskDocument.Repaginate()
  $taskPages = $taskDocument.ComputeStatistics(2)
  # PDF, print quality, whole document, document content, no personal properties.
  $taskDocument.ExportAsFixedFormat($taskPdf, 17, $false, 0, 0, 1, 1, 0, $false)
} finally {
  if ($null -ne $taskDocument) {
    $taskDocument.Close(0)
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($taskDocument)
  }
  if ($null -ne $taskWord) {
    if ($taskWord.Documents.Count -eq 0) { $taskWord.Quit() }
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($taskWord)
  }
}
$taskManifest = [ordered]@{
  title = 'Match the Young Fish to the Adult'
  source_filename = [IO.Path]::GetFileName($taskInput)
  source_sha256 = (Get-FileHash -LiteralPath $taskInput -Algorithm SHA256).Hash.ToLowerInvariant()
  pages = $taskPages
  docx = [ordered]@{
    path = 'teaching-materials/match-juvenile-to-adult-worksheet.docx'
    sha256 = (Get-FileHash -LiteralPath $taskDocx -Algorithm SHA256).Hash.ToLowerInvariant()
    bytes = (Get-Item -LiteralPath $taskDocx).Length
  }
  pdf = [ordered]@{
    path = 'teaching-materials/match-juvenile-to-adult-worksheet.pdf'
    sha256 = (Get-FileHash -LiteralPath $taskPdf -Algorithm SHA256).Hash.ToLowerInvariant()
    bytes = (Get-Item -LiteralPath $taskPdf).Length
  }
  export = 'Microsoft Word PDF export; source layout retained'
}
$taskJson = ConvertTo-Json -InputObject $taskManifest -Depth 4
[IO.File]::WriteAllText((Join-Path $taskDestination 'matching-worksheet.json'), $taskJson + "`n", (New-Object Text.UTF8Encoding($false)))
Write-Output "Exported the supplied matching worksheet: $taskPages page(s)."
