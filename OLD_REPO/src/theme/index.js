import { createMuiTheme } from '@material-ui/core/styles';

const Theme = createMuiTheme({
	// palette: {
	// 	primary: {
	// 		main: '#4DA1FF',
	// 	},
	// 	secondary: {
	// 		main: '#4DA1FF',
	// 	},
	// },
	typography: {
		useNextVariants: true
	},
	overrides: {

		MuiFormControl:{
			root:{
				width:"100%",
			},
		},
		MuiFormGroup:{
			root: {
				display:"flex",
				flexDirection:"row",
				width:"200px",
				justifyContent:"space-between",
			},
		},
		MuiFormLabel: {
			root: {
				fontSize:"0.9rem",
				color: '#333',
				fontFamily: "'Poppins', sans-serif",
				'&$focused': {
					color:"#4DA1FF",
				},
			},
		},
		MuiInput:{
			root:{
				fontSize:"1rem",
				fontFamily: "'Poppins', sans-serif",
			},
			underline:{
				'&:before': {
					borderBottomColor: "#d8d8d8",
				},
				'&:after': {
					borderBottomColor: "#4DA1FF",
				},
			}
		},
	}
});

export default Theme;