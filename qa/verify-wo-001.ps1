# Compare the WO-001 catalog with a saved recursive GitHub Trees API response.
# This check operates on metadata already on disk and makes no network requests.
param(
    [Parameter(Mandatory)][string]$TreeFile,
    [string]$CatalogFile = (Join-Path $PSScriptRoot '../project-management/SESSION_CATALOG_DRAFT.json')
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

function Require([bool]$Condition, [string]$Message) {
    if (!$Condition) { throw $Message }
}

$catalog = Get-Content -LiteralPath $CatalogFile -Raw | ConvertFrom-Json
$tree = Get-Content -LiteralPath $TreeFile -Raw | ConvertFrom-Json
$revision = 'feb9ca208236f06ef9da52329f71e04a2b3d1610'
$repository = 'https://github.com/talosivmg/CSCS1240-F26-Study-Guides'
Require ($catalog.source.commit -ceq $revision -and $catalog.source.repository -ceq $repository) 'Source mismatch'
Require (!$tree.truncated -and $tree.tree.Count -eq 83) 'Incomplete tree'
$expected = [Collections.Generic.Dictionary[string,object]]::new([StringComparer]::Ordinal)
$seen = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
$dirs = @($tree.tree | Where-Object type -eq tree | ForEach-Object path)
Require ($dirs.Count -eq 5 -and !(Compare-Object $dirs $catalog.source.directories -CaseSensitive)) 'Directory mismatch'
foreach ($item in $tree.tree) {
    if ($item.type -eq 'blob') { $expected.Add($item.path, $item) }
}

function Test-Resource($File) {
    $path = $File.path
    Require ($expected.ContainsKey($path) -and $seen.Add($path)) "Missing or repeated path: $path"
    $item = $expected[$path]
    Require ($File.git_blob_sha -ceq $item.sha -and $File.size_bytes -eq $item.size) "Metadata mismatch: $path"
    $extension = [IO.Path]::GetExtension($path)
    $formats = @{'.md'='Markdown'; '.pdf'='PDF'; '.png'='PNG'; '.jpg'='JPEG'; '.gitignore'='Git ignore rules'}
    Require ($formats[$extension] -ceq $File.format) "Format mismatch: $path"
    $encoded = (($path -split '/' | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/')
    Require ($File.source_url -ceq "$repository/blob/$revision/$encoded") "URL mismatch: $path"
}

$numbers = @($catalog.sessions | ForEach-Object session_number)
Require (($numbers -join ',') -ceq ((12..35) -join ',')) 'Session range, uniqueness or ordering mismatch'
$supplementalNumbers = @()
$pairs = 0
foreach ($session in $catalog.sessions) {
    $number = $session.session_number
    Require ($session.id -ceq ('session-{0:d3}' -f [int]$number)) "Incorrect ID for session $number"
    foreach ($field in 'confirmed_title','date','lecture_url','selected_edition') {
        Require ($null -eq $session.$field) "Premature selection: $number $field"
    }
    $unified = @($session.editions | Where-Object edition -ceq Unified_v2)
    Require ($unified.Count -eq 1) "Missing or repeated Unified_v2 edition: $number"
    $label = $unified[0].filename_stem -creplace "^Session_${number}_", '' -creplace '_Unified_v2$', '' -replace '_', ' '
    Require ($label -ceq $session.filename_label) "Provisional label mismatch: $number"
    foreach ($edition in $session.editions) {
        $pairs++
        $folder = switch -CaseSensitive ($edition.edition) {
            'Unified_v2' { 'sessions' }
            'Supplemental' { $supplementalNumbers += $number; 'supplemental' }
            default { throw "Unexpected edition for session $number" }
        }
        Require ($edition.filename_stem.StartsWith("Session_${number}_") -and $edition.filename_stem.EndsWith("_$($edition.edition)")) "Incorrect edition stem: $number"
        $extensions = @()
        foreach ($file in $edition.files) {
            Test-Resource $file
            $ext = [IO.Path]::GetExtension($file.path).TrimStart('.')
            $extensions += $ext
            Require ($file.path -ceq "$folder $ext/$($edition.filename_stem).$ext") "Incorrect pairing: $($file.path)"
        }
        Require ((($extensions | Sort-Object) -join ',') -ceq 'md,pdf') "Incomplete or duplicate pair: $number"
    }
}
Require ($pairs -eq 32 -and ($supplementalNumbers -join ',') -ceq '13,14,15,16,17,18,22,25') 'Edition coverage mismatch'
Require ($seen.Count -eq 64) 'Guide count mismatch'
foreach ($file in $catalog.unassigned_documentation) {
    Require ($file.path.StartsWith('documentation/')) "Incorrect documentation assignment: $($file.path)"
    Test-Resource $file
}
Require ($catalog.unassigned_documentation.Count -eq 12) 'Documentation count mismatch'
$imageCount = @($catalog.unassigned_documentation | Where-Object { $_.format -in 'PNG','JPEG' }).Count
Require ($imageCount -eq 5) 'Image count mismatch'
foreach ($file in $catalog.repository_files) {
    Require ($file.path -cin '.gitignore','README.md') 'Unexpected root file'
    Test-Resource $file
}
Require ($seen.Count -eq 78 -and $seen.Count -eq $expected.Count) 'Tree coverage mismatch'
$counts = $catalog.coverage
Require ($counts.source_directories -eq $dirs.Count -and $counts.source_files -eq $seen.Count -and $counts.session_count -eq $numbers.Count) 'Catalog source totals differ'
Require ($counts.guide_pairs -eq $pairs -and $counts.guide_files -eq 2*$pairs -and $counts.documentation_files -eq 12 -and $counts.documentation_images -eq $imageCount) 'Catalog resource totals differ'
Require ($counts.identified_verification_images -eq 0 -and ($counts.unobserved_session_numbers_within_1_to_35 -join ',') -ceq ((1..11) -join ',')) 'Gap summary differs'
'PASS: 83 tree entries, 78 unique files, 24 ordered session IDs, 32 exact edition pairs, 64 guide files, 12 unassigned documents/images and 2 root files.'
'PASS: All paths, byte sizes, blob IDs, format labels and 78 revision-pinned file-view URLs match metadata. All owner selection and mapping fields are null.'
