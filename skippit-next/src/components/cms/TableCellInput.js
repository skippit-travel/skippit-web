import React, { PureComponent } from 'react';
import isEmpty from 'lodash/isEmpty';
import cloneDeep from 'lodash/cloneDeep';

class TableCellInput extends PureComponent {

	state = {
		editing: false,
		cellValue: ''
	};

	componentDidMount() {
		this.setState({cellValue: this.props.cellInfo.value});
	}

	static getDerivedStateFromProps(props, state) {
		if ( !props.cellInfo.value ) {
			return ({ cellValue: '' });
		}
		if ( !isEmpty(state.cellValue) && !isEmpty(props.cellInfo.value) && state.cellValue !== props.cellInfo.value ) {
			return ({ cellValue: props.cellInfo.value });
		}
		return null;
	}

	onFocus() {
		this.setState({ editing: true }, () => {
			this.input.focus();
		});
	}

	onChange(e) {
		this.setState({cellValue: e.target.value});
	}

	onBlurLocal(e) {
		this.setState({ editing: false });
		const { cellInfo, onBlur } = this.props;
		onBlur(data => {
			const newData = cloneDeep(data);
			newData[cellInfo.index][cellInfo.column.id] = e.target.value;
			return newData
		});
	}

	render() {
		const value = !this.state.cellValue || this.state.cellValue === '' ? <>&nbsp;</> : this.state.cellValue;
		return this.state.editing
			? <input
				ref={input => this.input = input}
				// value={this.state.cellValue}
				defaultValue={this.state.cellValue}
				onChange={e => this.onChange(e)}
				onBlur={e => this.onBlurLocal(e)}
				style={{width:'100%', height:'100%', border:'1px solid rgba(0,0,0,0.1)'}} />
			: <div onClick={() => this.onFocus()} style={{width:'100%', height:'100%'}}>{value}</div>
	}
}

export default TableCellInput;
