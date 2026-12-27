param(
  [Parameter(Mandatory=$true)][string]$InputFile,
  [Parameter(Mandatory=$true)][string]$OutputFile,
  [double]$Pitch = 1.36,
  [double]$Speed = 1.25
)
$Tempo = [math]::Round($Speed / $Pitch, 4)
ffmpeg -y -i "$InputFile" -af "aresample=44100,asetrate=44100*$Pitch,aresample=44100,atempo=$Tempo,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 "$OutputFile"
Write-Host "Saved $OutputFile (pitch x$Pitch, speed x$Speed)"
