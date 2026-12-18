import e from "express";
import cors from "cors";
import voicemeeter from "voicemeeter-remote";
import { EventEmitter } from "node:events";
const app = e();
const vm = voicemeeter;
app.use(cors());

let msg = ""; // temporary message space

app.get("/", (req, res) => {
  try {
    voicemeeter.init().then((i) => {
      try {
        voicemeeter.login();
        voicemeeter.updateDeviceList();
        res.json({ msg: "", vmStatus: "Login successful" });
      } catch (e) {
        console.log(e);
        res.status(503).json({ msg: "", vmStatus: e });
      }
    });
  } catch {
    res.json({ msg: "", vmStatus: "Failed" });
  }
});

app.get("/strips", (req, res) => {
  try {
    voicemeeter.init().then((i) => {
      try {
        voicemeeter.login();
        voicemeeter.updateDeviceList();
        res.json(voicemeeter.voicemeeterConfig.strips);
      } catch (e) {
        console.log(e);
        res.status(503).json({ msg: `Voicemeeter returned with error: ${e}` });
      }
    });
  } catch {
    res.status(503).json({ msg: "Failed" });
  }
});

// audio transmission via
const b = new EventEmitter();

// ingest - only one audio in is used (microphone)
app.post("/audioEndpoint", (req, res) => {
  req.on("data", (chunk) => {
    b.emit("pcm", chunk);
  });

  req.on("end", () => {
    res.status(200).type("text/plain").send("Audio transmission end");
  });
  req.on("error", () => {
    res.status(500).type("text/plain").send("Audio transmission error");
  });
});

// receive audio from event (pcm)
// signed PCM audio is passed if node-microphone config is correct
//
// StartAudio.bat is expected to receive signed PCM audio
// as it only directly play audio without specifying specs

app.get("/audio", (req, res) => {
  res.writeHead(200, {
    "content-type": "application/octet-stream",
    "cache-control": "no-store, no-transform",
    "x-accel-buffering": "no",
    "transfer-encoding": "chunked",
  });

  const onChunk = (chunk) => {
    if (res.writableNeedDrain) return;
    res.write(chunk);
  };

  b.on("pcm", onChunk);
  req.on("close", () => b.off("pcm", onChunk));
});

app.listen(5000);
console.log("Server running at port 5000");
