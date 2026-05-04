import React, { useState } from "react";
import eventBus from "shared/eventBus";
import "./HackerTerminal.css";

export default function Terminal() {
  const [history, setHistory] = useState([]);
  const [command, setCommand] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    const newHistory = [...history, `root@neocity:~$ ${cmd}`];

    let payload = null;
    if (cmd === "storm") {
      payload = { command: "storm", level: 2 };
    } else if (cmd === "storm max") {
      payload = { command: "storm", level: 3 };
    } else if (cmd === "blackout") {
      payload = { command: "blackout", level: 2 };
    } else if (cmd === "riot") {
      payload = { command: "riot", level: 2 };
    } else if (cmd === "drones") {
      payload = { command: "drones", level: 1 };
    } else if (cmd === "love") {
      payload = { command: "love", level: 1 };
    } else if (cmd === "reset") {
      payload = { command: "reset", level: 0 };
    } else if (cmd === "help") {
      newHistory.push(
        "Commands: storm | storm max | blackout | riot | drones | love | reset",
      );
      setHistory(newHistory);
      setCommand("");
      return;
    } else {
      newHistory.push(`Unknown command: ${cmd}`);
      setHistory(newHistory);
      setCommand("");
      return;
    }

    // Emit the event
    console.log("Emitting hacker:command", payload);
    eventBus.emit("hacker:command", payload);
    newHistory.push(`Command '${cmd}' executed`);

    setHistory(newHistory);
    setCommand("");
  };

  const handleStorm = () => {
    console.log("Emitting hacker:command", { command: "storm", level: 2 });
    eventBus.emit("hacker:command", { command: "storm", level: 2 });
    setHistory([
      ...history,
      `root@neocity:~$ storm`,
      `Command 'storm' executed`,
    ]);
  };

  const handleBlackout = () => {
    console.log("Emitting hacker:command", { command: "blackout", level: 2 });
    eventBus.emit("hacker:command", { command: "blackout", level: 2 });
    setHistory([
      ...history,
      `root@neocity:~$ blackout`,
      `Command 'blackout' executed`,
    ]);
  };

  const handleReset = () => {
    console.log("Emitting hacker:command", { command: "reset", level: 2 });
    eventBus.emit("hacker:command", { command: "reset", level: 0 });
    setHistory([
      ...history,
      `root@neocity:~$ reset`,
      `Command 'reset' executed`,
    ]);
  };

  return (
    <div className="terminal">
      <div className="header">
        <div>[ NEOCITY BREACH v2.7 ]</div>
        <div>- CONNECTED</div>
      </div>

      <div className="history">
        {history.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="input-line">
        <span>root@neocity:~$ </span>
        <input
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          autoFocus
          autoComplete="off"
        />
      </form>

      <div className="shortcut-buttons">
        <button type="button" onClick={handleStorm}>
          storm
        </button>
        <button type="button" onClick={handleBlackout}>
          blackout
        </button>
        <button type="button" onClick={handleReset}>
          reset
        </button>
      </div>
    </div>
  );
}
