# Abre um servidor local para visualizar o site: http://localhost:8080
# Uso: clique com o botão direito > "Executar com o PowerShell"  (Ctrl+C para parar)
param([int]$Porta = 8080, [switch]$SemAbrir)
$raiz = $PSScriptRoot
$tipos = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="application/javascript; charset=utf-8";
  ".png"="image/png"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".webp"="image/webp"; ".svg"="image/svg+xml";
  ".gif"="image/gif"; ".mp4"="video/mp4"; ".ico"="image/x-icon"; ".json"="application/json" }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Porta/")
$l.Start()
Write-Host "Site em http://localhost:$Porta  (Ctrl+C para parar)"
if (-not $SemAbrir) { try { Start-Process "http://localhost:$Porta" } catch {} }
while ($l.IsListening) {
  $c = $l.GetContext()
  $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath.TrimStart('/'))
  if ($p -eq "") { $p = "index.html" }
  $arq = Join-Path $raiz $p
  if ((Test-Path $arq -PathType Leaf) -and ([IO.Path]::GetFullPath($arq).StartsWith($raiz))) {
    $b = [IO.File]::ReadAllBytes($arq)
    $ext = [IO.Path]::GetExtension($arq).ToLower()
    $c.Response.ContentType = if ($tipos[$ext]) { $tipos[$ext] } else { "application/octet-stream" }
    $c.Response.OutputStream.Write($b, 0, $b.Length)
  } else { $c.Response.StatusCode = 404 }
  $c.Response.Close()
}
