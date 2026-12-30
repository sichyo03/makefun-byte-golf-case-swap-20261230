const fs = require("fs");
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0], data = fs.readFileSync(input + "/" + name);
for (let i = 0; i < data.length; i++) {
  if ((data[i] | 32) - 97 >>> 0 < 26) data[i] ^= 32;
}
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", data);
