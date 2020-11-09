import styled from 'styled-components';
import React from 'react';

const Heading = styled.h3`
`;

const H3 = ({children, className}) => (
	<Heading className={className}>{children}</Heading>
);

export default H3;