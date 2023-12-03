import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const LinkSC = styled(Link)`
  text-decoration: none;
  color: ${props => props.theme.palette.primary.main};
  &:hover {
    text-decoration: underline;
  }
`;

function Crumb({ label: defaultLabel, href, isLast, textGenerator }) {

	const [label, setLabel] = useState(defaultLabel);

	useEffect(() => {
		if (textGenerator) {
			textGenerator()
				.then(finalText => setLabel(finalText));
		}
	}, [textGenerator]);

	if (isLast) {
		return <Typography color="text.primary">{label}</Typography>
	}
	return (
		<LinkSC href={href}>
			{label}
		</LinkSC>
	);
}

Crumb.propTypes = {
	label: PropTypes.string.isRequired,
	href: PropTypes.string,
  isLast: PropTypes.bool,
	textGenerator: PropTypes.func,
};

export default Crumb;