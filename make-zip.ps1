Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = "D:\artworld"
$out = "D:\artworld-site.zip"

if (Test-Path $out) { Remove-Item $out -Force }

$zip = [System.IO.Compression.ZipFile]::Open($out, 'Create')
$files = Get-ChildItem -Path $src -Recurse -File -Force | Where-Object { $_.FullName -notlike "*\.git\*" }
foreach ($f in $files) {
    $rel = $f.FullName.Substring($src.Length + 1).Replace('\', '/')
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal)
}
$zip.Dispose()

$z = [System.IO.Compression.ZipFile]::OpenRead($out)
"entries: " + $z.Entries.Count
"sample: " + (($z.Entries | Select-Object -First 3 | ForEach-Object { $_.FullName }) -join ", ")
$z.Dispose()
"{0}  {1:N1} MB" -f $out, ((Get-Item $out).Length / 1MB)
