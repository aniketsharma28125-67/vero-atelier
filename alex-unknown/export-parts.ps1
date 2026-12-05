$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $root 'renders\story-30s.mp4'
$out = Join-Path $root 'renders'
if (!(Test-Path $src)) { throw "Missing rendered story: $src" }
$parts = @(
  @{ Name = 'part-1-parents.mp4'; Start = 0 },
  @{ Name = 'part-2-friend-photo.mp4'; Start = 10 },
  @{ Name = 'part-3-mirror.mp4'; Start = 20 }
)
foreach ($part in $parts) {
  $target = Join-Path $out $part.Name
  & ffmpeg -hide_banner -loglevel error -y -ss $part.Start -i $src -t 10 -map 0:v:0 -map 0:a:0 `
    -frames:v 240 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 24 `
    -c:a aac -b:a 128k -movflags +faststart $target
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed creating $target" }
}
& ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration `
  -of default=noprint_wrappers=1 (Join-Path $out 'part-1-parents.mp4')
& ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration `
  -of default=noprint_wrappers=1 (Join-Path $out 'part-2-friend-photo.mp4')
& ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration `
  -of default=noprint_wrappers=1 (Join-Path $out 'part-3-mirror.mp4')
