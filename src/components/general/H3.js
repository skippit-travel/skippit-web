import styled from 'styled-components';
import React from 'react';

const Heading = styled.h3`
`;

const H3 = ({children, ...other}) => (
	<Heading {...other}>{children}</Heading>
);

export default H3;