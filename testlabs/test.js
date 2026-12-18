import voicemeeter from "voicemeeter-remote";

voicemeeter.init().then(() => {
  voicemeeter.login();
  voicemeeter.updateDeviceList();
  // output devices JSON object array (id, name)
  console.log(voicemeeter.outputDevices);
  // array type input
  // example: 0: A0, 1: A1, etc.
  // -60 = Infinity = -inf db
  voicemeeter.setStripGain(1, 0);

  //   console.log(voicemeeter.voicemeeterConfig.strips);
  console.log(voicemeeter.voicemeeterConfig);
});
