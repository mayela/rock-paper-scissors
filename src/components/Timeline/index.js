import React from "react";
import "./styles.css";

import MiniButton from "../MiniButton";

export default function Timeline(props) {
  return (
    <div>
      {props.history.map(function(historyEntry, index) {
        // New entries are added to the front of the history, so counting from
        // the end gives each entry a key that does not change between renders.
        return (
          <div className="timeline-entry" key={props.history.length - index}>
            <MiniButton type={historyEntry["me"]} />
            <div className="line"></div>
            <MiniButton type={historyEntry["machine"]} />
          </div>
        );
      })}
    </div>
  );
}
