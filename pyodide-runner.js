import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const PYODIDE_VERSION = "v314.0.8";
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
const MAX_OUTPUT_LENGTH = 100000;

let pyodidePromise = null;

function appendOutput(current, text) {
  const chunk = `${text}\n`;
  if (current.length >= MAX_OUTPUT_LENGTH) {
    return { value: current, truncated: true };
  }
  if (current.length + chunk.length > MAX_OUTPUT_LENGTH) {
    return {
      value: current + chunk.slice(0, MAX_OUTPUT_LENGTH - current.length),
      truncated: true
    };
  }
  return { value: current + chunk, truncated: false };
}

async function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodide({ indexURL: PYODIDE_INDEX_URL });
  }
  try {
    return await pyodidePromise;
  } catch (error) {
    pyodidePromise = null;
    throw error;
  }
}

self.addEventListener("message", async (event) => {
  const { type, requestId, code, inputLines } = event.data;
  if (type !== "run") return;

  let output = "";
  let stderr = "";
  let outputTruncated = false;
  let stderrTruncated = false;

  try {
    const pyodide = await getPyodide();
    pyodide.setStdout({
      batched: (line) => {
        const captured = appendOutput(output, line);
        output = captured.value;
        if (captured.truncated) outputTruncated = true;
      }
    });
    pyodide.setStderr({
      batched: (line) => {
        const captured = appendOutput(stderr, line);
        stderr = captured.value;
        if (captured.truncated) stderrTruncated = true;
      }
    });
    pyodide.globals.set("_tracker_source", code);
    pyodide.globals.set("_tracker_input_json", JSON.stringify(inputLines));

    await pyodide.runPythonAsync(`
import builtins as __tracker_builtins
import json as __tracker_json

__tracker_original_input = __tracker_builtins.input
__tracker_input_values = iter(__tracker_json.loads(_tracker_input_json))

def __tracker_input(prompt=""):
    if prompt:
        print(prompt, end="", flush=True)
    try:
        return next(__tracker_input_values)
    except StopIteration:
        raise EOFError("No input value was provided. Add one value per line in the input box.")

__tracker_builtins.input = __tracker_input
try:
    exec(compile(_tracker_source, "<python-task>", "exec"), {"__name__": "__main__"})
finally:
    __tracker_builtins.input = __tracker_original_input
    for __tracker_name in (
        "_tracker_source",
        "_tracker_input_json",
        "__tracker_builtins",
        "__tracker_json",
        "__tracker_original_input",
        "__tracker_input_values",
        "__tracker_input",
        "__tracker_name",
    ):
        globals().pop(__tracker_name, None)
`);

    if (outputTruncated) output += "\n[Output truncated at 100,000 characters.]";
    if (stderrTruncated) stderr += "\n[Error output truncated at 100,000 characters.]";
    self.postMessage({ type: "result", requestId, output, stderr, error: "" });
  } catch (error) {
    if (outputTruncated) output += "\n[Output truncated at 100,000 characters.]";
    if (stderrTruncated) stderr += "\n[Error output truncated at 100,000 characters.]";
    self.postMessage({
      type: "result",
      requestId,
      output,
      stderr,
      error: error?.stack || error?.message || String(error)
    });
  }
});
