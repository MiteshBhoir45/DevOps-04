import React, { Component } from "react";

class ClassCounter extends Component {
  constructor(props) {
    super(props);
    // State in Class Component
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ marginTop: "15px" }}>
        <p style={{ fontSize: "1.1rem" }}>
          🔢 Class Counter Value: <strong>{this.state.count}</strong>
        </p>
        <button
          onClick={this.increment}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#16a085",
            color: "white",
            cursor: "pointer",
          }}
        >
          ➕ Increment
        </button>
      </div>
    );
  }
}

export default ClassCounter;
