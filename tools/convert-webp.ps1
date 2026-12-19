param(
    [string]$Directory = (Join-Path $PSScriptRoot '..\images\kmeansascii'),
    [ValidateRange(0, 100)][int]$Quality = (Read-Host 'Enter quality level (0-100)')
)

foreach ($file in Get-ChildItem -LiteralPath $Directory -File -Filter '*.jpg') {
    $outputFile = [IO.Path]::ChangeExtension($file.FullName, '.webp')
    cwebp -q $Quality $file.FullName -o $outputFile
    if ($LASTEXITCODE -ne 0) { throw "Conversion failed for $($file.Name)" }
}
