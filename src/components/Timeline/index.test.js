import React from "react";
import ReactDOM from "react-dom";
import Timeline from ".";

it("renders the history without React warnings", () => {
  const spy = jest.spyOn(console, "error").mockImplementation(() => {});
  const history = [
    { me: "R", machine: "S" },
    { me: "P", machine: "P" },
  ];
  const div = document.createElement("div");
  ReactDOM.render(<Timeline history={history} />, div);
  expect(div.firstChild.children).toHaveLength(2);
  expect(spy).not.toHaveBeenCalled();
  ReactDOM.unmountComponentAtNode(div);
  spy.mockRestore();
});

it("keeps existing entries when a new one is added to the front", () => {
  const first = { me: "R", machine: "S" };
  const div = document.createElement("div");
  ReactDOM.render(<Timeline history={[first]} />, div);
  const firstNode = div.firstChild.children[0];
  ReactDOM.render(
    <Timeline history={[{ me: "S", machine: "P" }, first]} />,
    div
  );
  expect(div.firstChild.children).toHaveLength(2);
  expect(div.firstChild.children[1]).toBe(firstNode);
  ReactDOM.unmountComponentAtNode(div);
});
