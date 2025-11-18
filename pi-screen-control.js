// screen-control.js
const express = require('express');
const { exec } = require('child_process');

const app = express();
const PORT = 3005;

// User running the X session
const XUSER = 'workingpi';
const DISPLAY_VAR = ':0';

// Your monitor settings
const OUTPUT = 'HDMI-1';
const MODE = '1920x1080';
const ROTATION = 'inverted';

// Helper function to run xrandr commands
function runXrandr(command, res) {
  const fullCmd = `sudo -u ${XUSER} DISPLAY=${DISPLAY_VAR} ${command}`;
  console.log("Running:", fullCmd);

  exec(fullCmd, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error executing ${fullCmd}:`, stderr || error);
      return res.status(500).json({ ok: false, error: stderr || error.toString() });
    }
    return res.json({ ok: true, stdout: stdout.trim() });
  });
}

// POST /screen/on
app.post('/screen/on', (req, res) => {
  const cmd = `xrandr --output ${OUTPUT} --mode ${MODE} --rotate ${ROTATION} --auto`;
  runXrandr(cmd, res);
});

// POST /screen/off
app.post('/screen/off', (req, res) => {
  const cmd = `xrandr --output ${OUTPUT} --off`;
  runXrandr(cmd, res);
});

// Start server
app.listen(PORT, () => {
  console.log(`Screen control server running on port ${PORT}`);
});

