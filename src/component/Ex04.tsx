import { Component } from "react";

interface State {
  toggle: boolean;
}

export default class Ex04 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      toggle: true,
    };
  }

  handToggle = () => {
    this.setState({
      toggle: this.state.toggle ? false : true,
    });
  };
  render() {
    return (
      <div>
        <button onClick={this.handToggle}>
          {this.state.toggle ? "ẩn" : "hiện"}
        </button>
        {this.state.toggle && <p>Tiêu đề văn bản</p>}
      </div>
    );
  }
}
