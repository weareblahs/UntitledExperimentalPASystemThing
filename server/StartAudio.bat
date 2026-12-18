@echo off
echo UntitledExperimentalPASystemThing Audio Streamer
echo .
echo Please do not close this window while the web application
echo is in operation as this transmits the microphone sound
echo (streamed through device connected to the client) to
echo Voicemeeter's virtual cable. As Voicemeeter does not
echo have a feature to stream HTTP audio, one of the methods
echo is to stream audio to the virtual cable via mpv. This
echo window does this. 
echo .
echo .
echo .
REM Change audio device name to the appropriate one
REM Following works by default while using regular 3+1ch / Banana
REM
REM TODO: audio latency-related changes (server/StartAudio etc.)
mpv ^
    --audio-device="wasapi/Voicemeeter Input (VB-Audio Voicemeeter VAIO)" ^
    --demuxer-readahead-secs=0 --cache=no ^
    --demuxer-lavf-format=u16le ^
    --demuxer-lavf-o=sample_rate=44100,channels=2 ^
    "http://localhost:5000/audio" ^
REM "localhost:5000/audio" endpoint is defined in the server