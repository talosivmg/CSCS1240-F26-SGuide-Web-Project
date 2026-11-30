# Populate the ignored build cache from the approved catalog and pinned renderer.
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$root = Split-Path $PSScriptRoot
$cache = Join-Path $root '.build-cache'
New-Item -Type Directory -Force "$cache/guides" | Out-Null
$catalog = Get-Content -Raw (Join-Path $root 'project-management/SESSION_CATALOG_DRAFT.json') | ConvertFrom-Json
foreach ($session in $catalog.sessions) {
    foreach ($edition in $session.editions) {
        $file = $edition.files | Where-Object format -eq Markdown
        $out = Join-Path "$cache/guides" ($file.git_blob_sha + '.md')
        if (!(Test-Path -LiteralPath $out)) {
            $encoded = (($file.path -split '/' | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/')
            $url = "https://raw.githubusercontent.com/talosivmg/CSCS1240-F26-Study-Guides/$($catalog.source.commit)/$encoded"
            Invoke-WebRequest $url -OutFile $out
        }
        $actual = git hash-object --no-filters -- $out
        if ($actual -cne $file.git_blob_sha) { throw "Source blob mismatch: $($file.path)" }
    }
}
$archive = Join-Path $cache 'marked-15.0.12.tgz'
if (!(Test-Path -LiteralPath $archive)) {
    Invoke-WebRequest 'https://registry.npmjs.org/marked/-/marked-15.0.12.tgz' -OutFile $archive
}
$digest = [Convert]::ToBase64String([Security.Cryptography.SHA512]::HashData([IO.File]::ReadAllBytes($archive)))
if ($digest -cne '8dD6FusOQSrpv9Z1rdNMdlSgQOIP880DHqnohobOmYLElGEqAL/JvxvuxZO16r4HtjTlfPRDC1hbvxC9dPN2nA==') { throw 'Renderer package checksum mismatch' }
tar -xf $archive -C $cache package/lib/marked.esm.js package/LICENSE.md package/package.json
'Verified 32 source blobs and Marked 15.0.12.'
